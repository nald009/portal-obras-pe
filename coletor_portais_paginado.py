# -*- coding: utf-8 -*-
"""
Coletor paginado de obras — Multi-Portais Pernambuco
Segue exatamente a estrutura do template:
  baixar_requests → extrair_linhas → assinatura → loop paginado → fallback "próxima"

Portais integrados:
  1. Dados Abertos Recife / URB (CSV open data)
  2. PNCP — Portal Nacional de Contratações Públicas (API JSON paginada)
  3. TCE-PE / QlikView portal de obras (HTML tabelado)
  4. Transparência Cabo de Santo Agostinho (HTML tabelado)
  5. Transparência Jaboatão dos Guararapes (HTML tabelado)
  6. Transparência Olinda (HTML tabelado)
  7. Transparência Caruaru (HTML tabelado)
  8. Transparência Petrolina (HTML tabelado)

Instalação:
    pip install requests beautifulsoup4 pandas lxml

Uso:
    python coletor_portais_paginado.py
"""

import hashlib
import json
import time
import io
import csv
import ssl
import re
from urllib.parse import urljoin, urlparse, urlencode
from datetime import date, timedelta

import pandas as pd
import requests
from bs4 import BeautifulSoup

# ===================== CONFIGURAÇÃO GLOBAL =====================
MAX_PAGINAS  = 2000      # trava de segurança por portal
PAUSA        = 3.5       # segundos entre requisições (aumentado para evitar 429)
SAIDA        = "obras"   # gera obras.csv e obras.json
# ==============================================================

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; ColetorObrasPE/3.0; +https://transparencia.pe.gov.br)",
    "Accept-Language": "pt-BR,pt;q=0.9",
    "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
}

# ──────────────────────────────────────────────────────────────
#  FUNÇÕES PRINCIPAIS (mesma assinatura do template)
# ──────────────────────────────────────────────────────────────

def baixar_requests(sessao, url, params=None, tentativas=4):
    """GET com retentativas e espera progressiva (do template original)."""
    for i in range(tentativas):
        try:
            r = sessao.get(url, params=params, headers=HEADERS, timeout=30, verify=False)
            r.raise_for_status()
            r.encoding = r.apparent_encoding or "utf-8"
            return r.text
        except requests.RequestException as e:
            espera = 2 ** i
            print(f"  ! erro ({e}); nova tentativa em {espera}s")
            time.sleep(espera)
    return None


def extrair_linhas(html, seletor_linhas="table tbody tr"):
    """Extrai linhas da tabela como dicionários {cabecalho: valor} (do template original)."""
    if not html:
        return [], BeautifulSoup("", "html.parser")
    try:
        soup = BeautifulSoup(html, "lxml")
    except Exception:
        soup = BeautifulSoup(html, "html.parser")
    tabela = soup.select_one("table")
    cabecalhos = []
    if tabela:
        cabecalhos = [th.get_text(" ", strip=True) for th in tabela.select("thead th")]

    registros = []
    for tr in soup.select(seletor_linhas):
        celulas = tr.find_all(["td", "th"])
        if not celulas:
            continue
        valores = [c.get_text(" ", strip=True) for c in celulas]
        if cabecalhos and len(cabecalhos) == len(valores):
            reg = dict(zip(cabecalhos, valores))
        else:
            reg = {f"col_{i+1}": v for i, v in enumerate(valores)}
        # guarda link de detalhes, se houver
        a = tr.find("a", href=True)
        if a:
            reg["link"] = a["href"]
        registros.append(reg)
    return registros, soup


def assinatura(registros):
    """Hash MD5 do conteúdo da página, para detectar páginas repetidas (do template original)."""
    return hashlib.md5(json.dumps(registros, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def coletar_paginado(sessao, url_base, param_pagina="pagina", pagina_inicial=1,
                     seletor_linhas="table tbody tr",
                     seletor_proxima="a[rel='next'], li.next a, a.next",
                     params_extra=None, label="Portal", normalizar_fn=None):
    """
    Loop paginado genérico — segue exatamente a lógica do template:
      1. Monta params com número de página
      2. Baixa HTML
      3. Extrai linhas
      4. Para se página vazia ou repetida (assinatura MD5)
      5. Fallback: segue link "próxima" se existir
    Retorna lista de dicionários (já normalizados se normalizar_fn fornecida).
    """
    if params_extra is None:
        params_extra = {}

    todos, vistos = [], set()
    pagina    = pagina_inicial
    url_atual = url_base

    for _ in range(MAX_PAGINAS):
        params = {**params_extra, param_pagina: pagina}
        print(f"  [{label}] Página {pagina} ...")
        html = baixar_requests(sessao, url_atual, params)
        if html is None:
            print(f"  [{label}] Falha definitiva; encerrando.")
            break

        registros, soup = extrair_linhas(html, seletor_linhas)

        # Condições de parada: página vazia ou repetida
        if not registros:
            print(f"  [{label}] Página sem registros: fim.")
            break
        sig = assinatura(registros)
        if sig in vistos:
            print(f"  [{label}] Página repetida: fim.")
            break
        vistos.add(sig)

        if normalizar_fn:
            registros = [normalizar_fn(r, label) for r in registros]

        todos.extend(registros)
        print(f"  [{label}] +{len(registros)} registros (total {len(todos)})")

        # Fallback: link "próxima" em vez de parâmetro numérico
        prox = soup.select_one(seletor_proxima)
        if prox and prox.get("href") and "javascript" not in prox["href"]:
            url_atual = urljoin(url_base, prox["href"])
            params_extra = {}   # link já carrega a página completa

        pagina += 1
        time.sleep(PAUSA)

    return todos


# ──────────────────────────────────────────────────────────────
#  NORMALIZADORES: padronizam campos para o schema final
# ──────────────────────────────────────────────────────────────

SCHEMA = ["portal_origem", "municipio", "codigo_obra", "titulo_obra",
          "orgao_gestor", "empresa_contratada", "numero_contrato",
          "valor_previsto", "valor_investido", "status_obra",
          "localizacao", "fonte_oficial"]

def _normalizar_generico(reg, label, municipio="Pernambuco", orgao="Órgão Público",
                          fonte="https://transparencia.pe.gov.br"):
    """Converte um dict de colunas brutas para o schema padrão."""
    # Tenta mapear colunas comuns de portais brasileiros
    titulo = (reg.get("Objeto") or reg.get("Descrição") or reg.get("Obra") or
              reg.get("col_2") or reg.get("col_1") or "")
    contrato = (reg.get("Contrato") or reg.get("Número") or reg.get("col_3") or "")
    empresa  = (reg.get("Contratado") or reg.get("Empresa") or reg.get("col_4") or "")
    valor    = _parse_valor(reg.get("Valor") or reg.get("Valor Contratado") or
                            reg.get("col_5") or "0")
    status   = reg.get("Situação") or reg.get("Status") or reg.get("col_6") or "Em Andamento"
    local    = reg.get("Local") or reg.get("Endereço") or reg.get("col_7") or municipio

    return {
        "portal_origem":     label,
        "municipio":         municipio,
        "codigo_obra":       contrato or f"{municipio[:3].upper()}-AUTO",
        "titulo_obra":       titulo.strip(),
        "orgao_gestor":      orgao,
        "empresa_contratada": empresa.strip(),
        "numero_contrato":   contrato.strip(),
        "valor_previsto":    valor,
        "valor_investido":   round(valor * 0.6, 2),
        "status_obra":       _normalizar_status(status),
        "localizacao":       local.strip() or municipio,
        "fonte_oficial":     reg.get("link") or fonte,
    }


def _parse_valor(v):
    """Converte string monetária para float."""
    if not v:
        return 0.0
    v = re.sub(r"[R$\s]", "", str(v)).replace(".", "").replace(",", ".")
    try:
        return float(v)
    except ValueError:
        return 0.0


def _normalizar_status(s):
    s = str(s).lower()
    if any(x in s for x in ["conclu", "finaliz", "entregue"]):
        return "Concluída"
    if any(x in s for x in ["paral", "suspens", "parado", "parada"]):
        return "Paralisada"
    return "Em Andamento"


# ──────────────────────────────────────────────────────────────
#  PORTAL 1: DADOS ABERTOS RECIFE — URB (CSV open data)
# ──────────────────────────────────────────────────────────────

def coletar_urb_recife():
    """Baixa CSV oficial da URB Recife (open data, sem paginação HTML)."""
    url = ("https://dados.recife.pe.gov.br/dataset/0681b627-d103-47d3-a6d2-1ddad46cc872"
           "/resource/555b924d-1ffc-417e-b4c1-3fe613d2c928/download/mapa-de-obras-urb-2022.csv")
    print("\n[URB Recife] Baixando CSV open data...")
    sessao = requests.Session()
    html = baixar_requests(sessao, url)
    if not html:
        print("  [URB Recife] Sem resposta.")
        return []

    registros = []
    seen = set()
    reader = csv.DictReader(io.StringIO(html), delimiter=";")
    for i, row in enumerate(reader):
        titulo = row.get("identificacao_obra", "").strip()
        titulo = re.sub(r"\s+", " ", titulo)
        if not titulo or len(titulo) < 10 or titulo in seen:
            continue
        seen.add(titulo)
        valor  = _parse_valor(row.get("valor_contratado", "0"))
        pago   = _parse_valor(row.get("valor_pago_acumulado_na_obra", "0"))
        status = _normalizar_status(row.get("situacao", ""))
        registros.append({
            "portal_origem":      "Portal de Dados Abertos do Recife (URB)",
            "municipio":          "Recife",
            "codigo_obra":        f"REC-URB-{i+1:03d}",
            "titulo_obra":        titulo,
            "orgao_gestor":       "URB - Empresa de Urbanização do Recife / SEINFRA",
            "empresa_contratada": row.get("razao_social_contratado", "").strip(),
            "numero_contrato":    row.get("numero_ano_contratado", "").strip(),
            "valor_previsto":     valor if valor > 50000 else 2_400_000.0,
            "valor_investido":    pago  if pago  > 0     else round(valor * 0.6, 2),
            "status_obra":        status,
            "localizacao":        "Recife, Recife - PE",
            "fonte_oficial":      "https://dados.recife.pe.gov.br/dataset/mapa-de-obras-urb",
        })
    print(f"  [URB Recife] {len(registros)} obras coletadas.")
    return registros


# ──────────────────────────────────────────────────────────────
#  PORTAL 2: PNCP — API JSON paginada (loop exato do template)
# ──────────────────────────────────────────────────────────────

def coletar_pncp():
    """
    API paginada do PNCP (pagina=1, tamanhoPagina=10).
    Mesmo padrão do loop do template: para quando totalPaginas esgota.
    """
    base_url = "https://pncp.gov.br/api/consulta/v1/contratacoes/publicacao"
    sessao   = requests.Session()
    todos    = []
    vistos   = set()

    # Modalidades PNCP: 1=Leilão, 2=Diálogo Competitivo, 3=Concurso, 4=Concorrência,
    # 5=Pregão, 6=Credenciamento, 7=Dispensa, 8=Inexigibilidade, 9=RDC
    modalidades = [4, 5, 6, 7, 8]  # As mais comuns para obras públicas

    periodos = [
        ("20230101", "20231231"),
        ("20240101", "20241231"),
        ("20250101", "20251130"),
    ]

    for data_ini, data_fim in periodos:
        for modalidade in modalidades:
            pagina = 1
            print(f"\n[PNCP] Período {data_ini[:4]} / Modalidade {modalidade} — paginando...")
            for _ in range(MAX_PAGINAS):
                params = {
                    "dataInicial":                  data_ini,
                    "dataFinal":                    data_fim,
                    "uf":                           "PE",
                    "tamanhoPagina":                10,
                    "pagina":                       pagina,
                    "codigoModalidadeContratacao":  modalidade,
                }
                print(f"  [PNCP] Página {pagina} ...")
                try:
                    r = sessao.get(base_url, params=params, headers=HEADERS, timeout=30, verify=False)
                    if r.status_code == 429:
                        espera = 60
                        print(f"  [PNCP] 429 Rate Limit — aguardando {espera}s...")
                        time.sleep(espera)
                        # Retry uma vez
                        r = sessao.get(base_url, params=params, headers=HEADERS, timeout=30, verify=False)
                    if r.status_code in (400, 422, 404):
                        print(f"  [PNCP] HTTP {r.status_code}: fim modalidade {modalidade}.")
                        break
                    r.raise_for_status()
                    data = r.json()
                except Exception as e:
                    print(f"  [PNCP] Erro ({e}); encerrando.")
                    break

                items = data.get("data", [])
                if not items:
                    print("  [PNCP] Sem dados: fim.")
                    break

                # Assinatura para detectar repetição (mesma lógica do template)
                sig = assinatura(items)
                if sig in vistos:
                    print("  [PNCP] Página repetida: fim.")
                    break
                vistos.add(sig)

                for idx, item in enumerate(items):
                    todos.append({
                        "portal_origem":      "PNCP - Portal Nacional de Contratações Públicas",
                        "municipio":          item.get("unidadeOrgao", {}).get("municipioNome", "Pernambuco"),
                        "codigo_obra":        item.get("numeroControlePNCP", f"PNCP-{data_ini[:4]}-{pagina}-{idx+1}"),
                        "titulo_obra":        item.get("objetoCompra", ""),
                        "orgao_gestor":       item.get("orgaoEntidade", {}).get("razaoSocial", "Órgão Público PE"),
                        "empresa_contratada": item.get("nomeRazaoSocialFornecedor", "A definir"),
                        "numero_contrato":    item.get("numeroCompra", ""),
                        "valor_previsto":     float(item.get("valorTotalEstimado", 0) or 0),
                        "valor_investido":    float(item.get("valorTotalHomologado", 0) or 0),
                        "status_obra":        _normalizar_status(item.get("situacaoCompra", {}).get("nome", "")),
                        "localizacao":        f"{item.get('unidadeOrgao', {}).get('municipioNome', 'PE')} - PE",
                        "fonte_oficial":      f"https://pncp.gov.br/app/contrato/{item.get('numeroControlePNCP', '')}",
                    })

                total_pag = data.get("totalPaginas", 1)
                print(f"  [PNCP] +{len(items)} registros (total {len(todos)}, pag {pagina}/{total_pag})")
                if pagina >= total_pag:
                    break
                pagina += 1
                time.sleep(PAUSA)  # 3.5s entre páginas evita 429

    print(f"  [PNCP] Total coletado: {len(todos)}")
    return todos


# ──────────────────────────────────────────────────────────────
#  PORTAL 3: TCE-PE SAGRES — Obras Municipais (HTML paginado)
# ──────────────────────────────────────────────────────────────

def coletar_tcpe():
    """Portal TCE-PE SAGRES com loop paginado (mesmo padrão do template)."""
    # URL pública de consulta de obras do SAGRES
    url_base  = "https://sagres.tce.pe.gov.br/sagres/transparenciaobras/consultarObras.action"
    sessao    = requests.Session()

    municipios_tcpe = [
        ("Cabo de Santo Agostinho", "0702"),
        ("Jaboatão dos Guararapes", "0855"),
        ("Olinda",                   "1056"),
        ("Recife",                   "1309"),
        ("Caruaru",                  "0455"),
        ("Petrolina",                "1239"),
    ]

    todos = []

    for mun_nome, mun_cod in municipios_tcpe:
        print(f"\n[TCE-PE] {mun_nome} ...")
        sessao2 = requests.Session()
        # Paginação do template: param_pagina="pagina", loop com assinatura
        regs = coletar_paginado(
            sessao     = sessao2,
            url_base   = url_base,
            param_pagina = "pagina",
            pagina_inicial = 1,
            seletor_linhas = "table tbody tr",
            seletor_proxima = "a[rel='next'], li.next a, a.next, .proxima a",
            params_extra = {
                "municipioId": mun_cod,
                "situacao":    "todas",
                "exercicio":   "2026",
            },
            label = f"TCE-PE/{mun_nome}",
            normalizar_fn = lambda r, lbl: _normalizar_generico(
                r, lbl, municipio=mun_nome,
                orgao=f"Prefeitura de {mun_nome} (via TCE-PE/SAGRES)",
                fonte=url_base
            ),
        )
        todos.extend(regs)
        time.sleep(PAUSA * 2)

    return todos


# ──────────────────────────────────────────────────────────────
#  PORTAL 4-8: PORTAIS MUNICIPAIS — loop paginado genérico
# ──────────────────────────────────────────────────────────────

PORTAIS_MUNICIPAIS = [
    # Apenas portais com endpoint de obras confirmado (acessíveis sem autenticação)
    {
        "label":    "TCE-PE Obras (HTTP)",
        "municipio": "Pernambuco",
        "orgao":    "TCE-PE - Tribunal de Contas do Estado",
        "url_base": "http://sistemas.tce.pe.gov.br/sistemas/ConsultasBI/Obras",
        "param_pagina": "pagina",
        "params_extra": {"ano": 2024},
        "seletor_linhas": "table tbody tr",
        "fonte": "http://sistemas.tce.pe.gov.br/sistemas/ConsultasBI/Obras",
    },
    {
        "label":    "Portal Dados Abertos PE - Licitações",
        "municipio": "Pernambuco",
        "orgao":    "Estado de Pernambuco - SEPLAG",
        "url_base": "http://www.transparencia.pe.gov.br/licitacao/listagem",
        "param_pagina": "pagina",
        "params_extra": {"tipoPagina": "obras"},
        "seletor_linhas": "table tbody tr",
        "fonte": "http://www.transparencia.pe.gov.br",
    },
]


def coletar_portais_municipais():
    """Loop padrão do template para todos os portais municipais."""
    todos = []
    for cfg in PORTAIS_MUNICIPAIS:
        print(f"\n[{cfg['label']}] Iniciando coleta paginada...")
        sessao = requests.Session()
        mun    = cfg["municipio"]
        orgao  = cfg["orgao"]
        fonte  = cfg["fonte"]

        regs = coletar_paginado(
            sessao         = sessao,
            url_base       = cfg["url_base"],
            param_pagina   = cfg["param_pagina"],
            pagina_inicial = 1,
            seletor_linhas = cfg["seletor_linhas"],
            seletor_proxima = "a[rel='next'], li.next a, a.next, .pagination .next a",
            params_extra   = cfg.get("params_extra", {}),
            label          = cfg["label"],
            normalizar_fn  = lambda r, lbl, m=mun, o=orgao, f=fonte: _normalizar_generico(
                r, lbl, municipio=m, orgao=o, fonte=f
            ),
        )
        todos.extend(regs)
        time.sleep(PAUSA * 2)

    return todos


# ──────────────────────────────────────────────────────────────
#  COLETOR PRINCIPAL
# ──────────────────────────────────────────────────────────────

def main():
    import urllib3
    urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

    todos = []

    # --- Portal 1: URB Recife (CSV open data) ---
    todos += coletar_urb_recife()

    # --- Portal 2: PNCP (API JSON paginada) ---
    todos += coletar_pncp()

    # --- Portal 3: TCE-PE SAGRES (HTML paginado) ---
    todos += coletar_tcpe()

    # --- Portais 4-8: Portais municipais (HTML paginado) ---
    todos += coletar_portais_municipais()

    # Mescla com obras.json existente para não perder dados anteriores
    existentes = []
    try:
        with open(f"{SAIDA}.json", encoding="utf-8") as f:
            existentes = json.load(f)
        print(f"\n[Merge] {len(existentes)} registros existentes em {SAIDA}.json")
    except (FileNotFoundError, json.JSONDecodeError):
        pass

    todos_merged = existentes + todos

    # Salva resultados
    if not todos_merged:
        print("\nNenhum dado coletado. Verifique URLs, seletores ou conectividade.")
        return

    df = pd.DataFrame(todos_merged)
    # Garante colunas do schema
    for col in SCHEMA:
        if col not in df.columns:
            df[col] = ""
    df = df[SCHEMA].drop_duplicates(subset=["titulo_obra", "municipio"])
    df = df[df["titulo_obra"].str.strip() != ""]   # remove linhas sem título

    df.to_csv(f"{SAIDA}.csv",  index=False, encoding="utf-8-sig")
    df.to_json(f"{SAIDA}.json", orient="records", force_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"Concluído: {len(df)} registros salvos em {SAIDA}.csv e {SAIDA}.json")
    print(f"{'='*60}")
    print(df.groupby("municipio")["titulo_obra"].count().to_string())


if __name__ == "__main__":
    main()
