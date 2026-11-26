/**
 * Obras PE - Lógica Principal da Aplicação
 * Gerenciamento de Ciclo de Vida de Obras, Mapa Leaflet, Filtros, CMS e Ouvidoria
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==================== ESTADO DA APLICAÇÃO ====================
  const STATE = {
    obras: [],
    ouvidoria: [],
    isCmsMode: false,
    isGestorAuth: false,
    gestorUser: null,
    activeView: "cards", // 'cards' | 'table'
    activeTab: "tabGeral",
    selectedCity: "cabo",
    filters: {
      city: "cabo",
      search: "",
      status: "todos",
      category: "todas",
      type: "todos",
      sort: "budget-desc"
    },
    map: null,
    markersGroup: null,
    selectedObraId: null,
    userLocationMarker: null,
    userLocationCircle: null
  };

  // ==================== INICIALIZAÇÃO DE DADOS ====================
  const DATA_VERSION = "2026-v21-compaz-6unidades";

  function initData() {
    const savedCity = localStorage.getItem("geoobras_selected_city") || "todos";
    STATE.selectedCity = savedCity;
    STATE.filters.city = savedCity;

    const defaultList = (typeof DEFAULT_OBRAS !== "undefined" && Array.isArray(DEFAULT_OBRAS)) ? DEFAULT_OBRAS : [];
    const savedObras = localStorage.getItem("geoobras_data");
    const savedVersion = localStorage.getItem("geoobras_version");
    let needsRefresh = false;

    if (savedVersion !== DATA_VERSION) {
      needsRefresh = true;
    } else if (savedObras) {
      try {
        STATE.obras = JSON.parse(savedObras);
        if (!Array.isArray(STATE.obras) || STATE.obras.length < defaultList.length) {
          needsRefresh = true;
        }
      } catch (e) {
        needsRefresh = true;
      }
    } else {
      needsRefresh = true;
    }

    if (needsRefresh) {
      STATE.obras = defaultList.length > 0 ? [...defaultList] : [];
      saveObrasToStorage();
      localStorage.setItem("geoobras_version", DATA_VERSION);
      // Iniciar com visão integrada de todas as obras
      STATE.selectedCity = "todos";
      STATE.filters.city = "todos";
      localStorage.setItem("geoobras_selected_city", "todos");
    }

    if (!STATE.obras || STATE.obras.length === 0) {
      STATE.obras = defaultList.length > 0 ? [...defaultList] : [];
    }

    const savedOuvidoria = localStorage.getItem("geoobras_ouvidoria");
    let needsOuvRefresh = (savedVersion !== DATA_VERSION);
    if (savedOuvidoria) {
      try {
        STATE.ouvidoria = JSON.parse(savedOuvidoria);
        if (!Array.isArray(STATE.ouvidoria) || STATE.ouvidoria.length === 0 || !STATE.ouvidoria[0].protocol.includes("CABO")) {
          needsOuvRefresh = true;
        }
      } catch (e) {
        needsOuvRefresh = true;
      }
    } else {
      needsOuvRefresh = true;
    }

    if (needsOuvRefresh) {
      STATE.ouvidoria = [...DEFAULT_OUVIDORIA];
      saveOuvidoriaToStorage();
    }

    // Inicializar Tema
    const savedTheme = localStorage.getItem("geoobras_theme") || "theme-light";
    document.body.className = savedTheme;
    updateThemeIcon(savedTheme);
  }

  function saveObrasToStorage() {
    localStorage.setItem("geoobras_data", JSON.stringify(STATE.obras));
  }

  function saveOuvidoriaToStorage() {
    localStorage.setItem("geoobras_ouvidoria", JSON.stringify(STATE.ouvidoria));
  }

  // ==================== FORMATAÇÃO E UTILITÁRIOS ====================
  function formatMoney(value) {
    if (value === null || value === undefined || isNaN(value)) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    }).format(value);
  }

  function formatDateBR(dateStr) {
    if (!dateStr) return "A definir";
    if (dateStr.includes("/")) return dateStr;
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "fa-circle-info";
    if (type === "success") icon = "fa-circle-check";
    if (type === "warning") icon = "fa-triangle-exclamation";

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // ==================== TEMA CLARO / ESCURO ====================
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === "theme-dark") {
      themeIcon.className = "fa-solid fa-sun";
      themeToggleBtn.title = "Alternar para tema claro";
    } else {
      themeIcon.className = "fa-solid fa-moon";
      themeToggleBtn.title = "Alternar para tema escuro";
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.body.classList.contains("theme-dark");
      const newTheme = isDark ? "theme-light" : "theme-dark";
      document.body.className = newTheme;
      localStorage.setItem("geoobras_theme", newTheme);
      updateThemeIcon(newTheme);
      showToast(newTheme === "theme-dark" ? "Modo escuro ativado" : "Modo claro ativado", "info");
    });
  }

  // ==================== MAPA INTERATIVO LEAFLET & GOOGLE MAPS ====================
  function initMap() {
    const mapElement = document.getElementById("interactiveMap");
    if (!mapElement) return;

    // Centro inicial de acordo com o município selecionado
    const initialConfig = (typeof MUNICIPIOS_CONFIG !== 'undefined' && MUNICIPIOS_CONFIG[STATE.selectedCity || "cabo"]) || { center: [-8.2833, -35.0333], zoom: 12 };
    STATE.map = L.map("interactiveMap", {
      center: initialConfig.center,
      zoom: initialConfig.zoom,
      scrollWheelZoom: false
    });

    // 1. Google Maps - Ruas e Bairros Oficiais (Livre de marcas d'água, dados em tempo real)
    const googleRoads = L.tileLayer("https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      maxZoom: 20,
      subdomains: ["mt0", "mt1", "mt2", "mt3"],
      attribution: "Dados de trânsito e ruas &copy; Google Maps"
    });

    // 2. Google Maps - Satélite Real Híbrido (Imagens de satélite com nomes de ruas e avenidas)
    const googleHybrid = L.tileLayer("https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
      maxZoom: 20,
      subdomains: ["mt0", "mt1", "mt2", "mt3"],
      attribution: "Imagens de satélite &copy; Google Maps & Maxar"
    });

    // 3. Google Maps - Relevo & Topografia
    const googleTerrain = L.tileLayer("https://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}", {
      maxZoom: 20,
      subdomains: ["mt0", "mt1", "mt2", "mt3"],
      attribution: "Relevo &copy; Google Maps"
    });

    // 4. Esri World Street Map (Backup cartográfico de alta fidelidade)
    const esriStreets = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19,
      attribution: "Cartografia &copy; Esri & Partners"
    });

    // Adiciona Google Maps Ruas como padrão inicial (perfeito para localização de ruas)
    googleRoads.addTo(STATE.map);

    // Controle de camadas no topo direito para alternância fluida
    const baseLayers = {
      "🗺️ Google Maps (Ruas & Trânsito)": googleRoads,
      "🛰️ Google Maps (Satélite Híbrido)": googleHybrid,
      "⛰️ Google Maps (Relevo)": googleTerrain,
      "🏢 Mapa Esri Streets": esriStreets
    };
    L.control.layers(baseLayers, null, { position: "topright" }).addTo(STATE.map);

    STATE.markersGroup = L.layerGroup().addTo(STATE.map);
    renderMapMarkers();
    populateFocarObraSelect();

    // Centralizar mapa no Município Selecionado
    const btnResetMap = document.getElementById("btnResetMapView");
    if (btnResetMap) {
      btnResetMap.addEventListener("click", () => {
        const config = (typeof MUNICIPIOS_CONFIG !== 'undefined' && MUNICIPIOS_CONFIG[STATE.selectedCity || "cabo"]) || { name: "Cabo de Santo Agostinho", center: [-8.2833, -35.0333], zoom: 12 };
        const currentObras = getFilteredObras();
        const validCoords = currentObras.filter(o => o.location && o.location.lat && o.location.lng).map(o => [o.location.lat, o.location.lng]);
        if (validCoords.length > 0) {
          STATE.map.fitBounds(validCoords, { padding: [50, 50], maxZoom: 13 });
        } else {
          STATE.map.setView(config.center, config.zoom);
        }
        showToast(`Mapa centralizado em ${config.name}`, "info");
      });
    }

    // Alternador de Visualização: Leaflet com Pinos vs Google Maps Oficial Embutido
    const btnModePinos = document.getElementById("btnModePinos");
    const btnModeGmapsEmbed = document.getElementById("btnModeGmapsEmbed");
    const interactiveMap = document.getElementById("interactiveMap");
    const googleMapsEmbedContainer = document.getElementById("googleMapsEmbedContainer");

    if (btnModePinos && btnModeGmapsEmbed) {
      btnModePinos.addEventListener("click", () => {
        btnModePinos.classList.add("active");
        btnModeGmapsEmbed.classList.remove("active");
        interactiveMap.classList.remove("hidden");
        if (googleMapsEmbedContainer) googleMapsEmbedContainer.classList.add("hidden");
        STATE.map.invalidateSize();
        showToast("Exibindo mapa interativo com marcadores de obras", "info");
      });

      btnModeGmapsEmbed.addEventListener("click", () => {
        btnModeGmapsEmbed.classList.add("active");
        btnModePinos.classList.remove("active");
        interactiveMap.classList.add("hidden");
        if (googleMapsEmbedContainer) googleMapsEmbedContainer.classList.remove("hidden");
        showToast("Exibindo Google Maps oficial ao vivo", "info");
      });
    }

    // Botões de navegação rápida por bairro no Google Maps Ao Vivo (Delegação Dinâmica)
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-gmaps-loc");
      if (btn) {
        const query = btn.getAttribute("data-query");
        const iframe = document.getElementById("googleMapsIframe");
        if (iframe && query) {
          iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;
          showToast(`Centralizando Google Maps em: ${btn.textContent.trim()}`, "info");
        }
      }
    });

    // Geolocalização Precisa em Tempo Real via GPS do Navegador
    const btnMinhaLocalizacaoGPS = document.getElementById("btnMinhaLocalizacaoGPS");
    if (btnMinhaLocalizacaoGPS) {
      btnMinhaLocalizacaoGPS.addEventListener("click", () => {
        if (!navigator.geolocation) {
          showToast("Geolocalização não é suportada pelo seu navegador.", "warning");
          return;
        }

        showToast("Obtendo sua localização precisa via satélite/GPS...", "info");

        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const userLat = pos.coords.latitude;
            const userLng = pos.coords.longitude;
            const accuracy = Math.round(pos.coords.accuracy);

            // Remover marcador de GPS anterior se houver
            if (STATE.userLocationMarker) STATE.map.removeLayer(STATE.userLocationMarker);
            if (STATE.userLocationCircle) STATE.map.removeLayer(STATE.userLocationCircle);

            // Ícone pulsante em tempo real
            const gpsIcon = L.divIcon({
              className: "user-gps-pulse-pin",
              html: '<div class="user-gps-dot"><div class="user-gps-pulse"></div></div>',
              iconSize: [24, 24],
              iconAnchor: [12, 12]
            });

            // Adiciona círculo de precisão
            STATE.userLocationCircle = L.circle([userLat, userLng], {
              radius: accuracy,
              color: "#2563eb",
              fillColor: "#3b82f6",
              fillOpacity: 0.15,
              weight: 1.5
            }).addTo(STATE.map);

            // Calcular obra mais próxima no município
            let nearest = null;
            let minDistance = Infinity;

            STATE.obras.forEach(o => {
              if (o.location.lat && o.location.lng) {
                const d = calcDistanceKm(userLat, userLng, o.location.lat, o.location.lng);
                if (d < minDistance) {
                  minDistance = d;
                  nearest = o;
                }
              }
            });

            const nearestMsg = nearest 
              ? `<br><span style="color: #059669; font-weight: 700;">Obra mais próxima:</span> ${nearest.title} (a <strong>${minDistance.toFixed(1)} km</strong> de você)`
              : "";

            STATE.userLocationMarker = L.marker([userLat, userLng], { icon: gpsIcon })
              .addTo(STATE.map)
              .bindPopup(`
                <div style="font-family: inherit; font-size: 0.85rem;">
                  <strong>📍 Você está aqui (GPS Tempo Real)</strong><br>
                  Precisão: <strong>${accuracy} metros</strong>
                  ${nearestMsg}
                </div>
              `)
              .openPopup();

            STATE.map.setView([userLat, userLng], 14);

            if (nearest) {
              showToast(`Localizado! Obra mais próxima: "${nearest.title}" a ${minDistance.toFixed(1)} km.`, "success");
            } else {
              showToast(`Localização obtida com precisão de ${accuracy} metros.`, "success");
            }
          },
          (err) => {
            showToast("Não foi possível acessar seu GPS. Permita o acesso à localização no navegador.", "warning");
          },
          { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
        );
      });
    }

    // Seletor de Foco em Obra
    const selectFocarObraNoMapa = document.getElementById("selectFocarObraNoMapa");
    if (selectFocarObraNoMapa) {
      selectFocarObraNoMapa.addEventListener("change", (e) => {
        const obraId = e.target.value;
        if (!obraId) return;

        const obra = STATE.obras.find(o => o.id === obraId);
        if (obra && obra.location.lat && obra.location.lng) {
          // Garante que o mapa interativo está visível
          if (interactiveMap.classList.contains("hidden")) {
            btnModePinos.click();
          }

          STATE.map.flyTo([obra.location.lat, obra.location.lng], 16, { duration: 1.5 });

          // Abre o popup do marcador correspondente
          setTimeout(() => {
            STATE.markersGroup.eachLayer(layer => {
              if (layer.getLatLng && layer.getLatLng().lat === obra.location.lat && layer.getLatLng().lng === obra.location.lng) {
                layer.openPopup();
              }
            });
          }, 1600);

          showToast(`Focado em: ${obra.title}`, "info");
        }
      });
    }
  }

  // Preenche o seletor de foco de obra no cabeçalho do mapa
  function populateFocarObraSelect() {
    const select = document.getElementById("selectFocarObraNoMapa");
    if (!select) return;

    const currentObras = getObrasForCurrentCity();
    select.innerHTML = '<option value="">🎯 Focar em uma Obra...</option>' + 
      currentObras.map(o => `
        <option value="${o.id}">${o.title} (${o.location.neighborhood || o.location.city})</option>
      `).join("");
  }

  // Fórmula de Haversine para cálculo de distância em km
  function calcDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function getStatusPinClass(status) {
    switch (status) {
      case "planejamento": return "pin-planejamento";
      case "andamento": return "pin-andamento";
      case "concluida": return "pin-concluida";
      case "parada": return "pin-parada";
      default: return "pin-andamento";
    }
  }

  function getStatusIcon(status) {
    switch (status) {
      case "planejamento": return '<i class="fa-solid fa-compass-drafting"></i>';
      case "andamento": return '<i class="fa-solid fa-person-digging"></i>';
      case "concluida": return '<i class="fa-solid fa-check"></i>';
      case "parada": return '<i class="fa-solid fa-exclamation"></i>';
      default: return '<i class="fa-solid fa-helmet-safety"></i>';
    }
  }

  function renderMapMarkers() {
    if (!STATE.map || !STATE.markersGroup) return;
    STATE.markersGroup.clearLayers();

    const filtered = getFilteredObras();
    const bounds = [];

    filtered.forEach(obra => {
      if (!obra.location || !obra.location.lat || !obra.location.lng) return;

      const pinHtml = `
        <div class="custom-map-pin ${getStatusPinClass(obra.status)}" title="${obra.title}">
          ${getStatusIcon(obra.status)}
        </div>
      `;

      const customIcon = L.divIcon({
        className: "custom-leaflet-icon",
        html: pinHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const coverImg = obra.photos && obra.photos.length > 0
        ? obra.photos[0].url
        : "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=600&q=80";

      const gmapsUrl = obra.location.lat && obra.location.lng
        ? `https://www.google.com/maps?q=${obra.location.lat},${obra.location.lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(obra.title + ' ' + (obra.location.neighborhood || '') + ' Cabo de Santo Agostinho PE')}`;

      const popupContent = `
        <div style="font-family: inherit; min-width: 240px; max-width: 280px; padding: 2px;">
          <img src="${coverImg}" alt="${obra.title}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;">
          <div style="display: flex; gap: 5px; margin-bottom: 5px;">
            <span class="badge-status ${obra.status}" style="font-size: 0.68rem; padding: 2px 7px;">${getStatusLabel(obra.status)}</span>
            <span style="font-size: 0.7rem; font-weight: 700; color: #64748b;">${obra.category}</span>
          </div>
          <h4 style="font-size: 0.95rem; font-weight: 800; line-height: 1.3; margin-bottom: 6px; color: #0f172a;">${obra.title}</h4>
          <p style="font-size: 0.78rem; color: #64748b; margin-bottom: 8px;"><i class="fa-solid fa-location-dot"></i> ${obra.location.city} (${obra.location.neighborhood})</p>
          <div style="background: #f1f5f9; padding: 6px 8px; border-radius: 6px; margin-bottom: 8px; font-size: 0.8rem;">
            <strong>Orçamento:</strong> ${formatMoney(obra.budget.estimated)}<br>
            <strong>Avanço Físico:</strong> ${obra.progress.physicalPercent}%
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <button class="btn btn-primary btn-sm btn-popup-detalhes" data-id="${obra.id}" style="width: 100%; font-size: 0.78rem; padding: 6px;">
              <i class="fa-solid fa-eye"></i> Ver Ficha Completa
            </button>
            <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps" style="width: 100%; justify-content: center; font-size: 0.76rem; padding: 5px;">
              <i class="fa-brands fa-google"></i> Abrir no Google Maps »
            </a>
          </div>
        </div>
      `;

      const marker = L.marker([obra.location.lat, obra.location.lng], { icon: customIcon })
        .bindPopup(popupContent);

      STATE.markersGroup.addLayer(marker);
      bounds.push([obra.location.lat, obra.location.lng]);
    });

    if (bounds.length > 0) {
      STATE.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }
  }

  // Delegação de evento para o botão dentro do popup do Leaflet
  document.addEventListener("click", (e) => {
    const popupBtn = e.target.closest(".btn-popup-detalhes");
    if (popupBtn) {
      const id = popupBtn.getAttribute("data-id");
      openDetalhesModal(id);
    }
  });

  // ==================== FILTRO POR MUNICÍPIO ====================
  function normalizeStr(str) {
    return (str || "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function getObrasForCurrentCity() {
    if (!STATE.filters.city || STATE.filters.city === "todos") {
      return STATE.obras || [];
    }
    const cityKey = (STATE.filters.city || "cabo").toLowerCase();
    const config = (typeof MUNICIPIOS_CONFIG !== 'undefined' && MUNICIPIOS_CONFIG[cityKey]) ? MUNICIPIOS_CONFIG[cityKey] : null;
    const cityNameNorm = normalizeStr(config ? config.name : cityKey);

    return (STATE.obras || []).filter(o => {
      // 1. Match por propriedade explícita de município
      if (o.municipality && normalizeStr(o.municipality) === normalizeStr(cityKey)) return true;

      // 2. Match por prefixo do ID da obra
      if (cityKey === "cabo" && o.id && (o.id.startsWith("SEOBP") || o.id.startsWith("SUAPE"))) return true;
      if (cityKey === "recife" && o.id && o.id.startsWith("REC")) return true;
      if (cityKey === "jaboatao" && o.id && o.id.startsWith("JAB")) return true;
      if (cityKey === "olinda" && o.id && o.id.startsWith("OLI")) return true;
      if (cityKey === "caruaru" && o.id && o.id.startsWith("CAR")) return true;
      if (cityKey === "petrolina" && o.id && o.id.startsWith("PET")) return true;
      if (cityKey === "paulista" && o.id && o.id.startsWith("PAU")) return true;
      if (cityKey === "ipojuca" && o.id && o.id.startsWith("IPO")) return true;
      if (cityKey === "garanhuns" && o.id && o.id.startsWith("GAR")) return true;

      // 3. Match por nome da cidade (normalizado sem acentos)
      const obraCityNorm = normalizeStr(o.location && o.location.city ? o.location.city : "");
      if (obraCityNorm.includes(cityNameNorm) || cityNameNorm.includes(obraCityNorm)) return true;

      return false;
    });
  }

  // ==================== CÁLCULO E RENDERIZAÇÃO DOS KPIS ====================
  function updateKPIs() {
    const currentCityObras = getObrasForCurrentCity();
    const totalBudget = currentCityObras.reduce((acc, curr) => acc + (curr.budget.estimated || 0), 0);
    const totalSpent = currentCityObras.reduce((acc, curr) => acc + (curr.budget.spent || 0), 0);

    const planejadas = currentCityObras.filter(o => o.status === "planejamento");
    const andamento = currentCityObras.filter(o => o.status === "andamento");
    const concluidas = currentCityObras.filter(o => o.status === "concluida");
    const paradas = currentCityObras.filter(o => o.status === "parada");

    // Total Geral
    document.getElementById("kpiTotalBudget").textContent = formatMoney(totalBudget);
    document.getElementById("kpiTotalSpent").textContent = `Executado: ${formatMoney(totalSpent)}`;

    // Planejamento
    document.getElementById("kpiCountPlanejamento").textContent = planejadas.length;
    const budgetPlanejadas = planejadas.reduce((a, b) => a + (b.budget.estimated || 0), 0);
    document.getElementById("kpiBudgetPlanejamento").textContent = `Previsto: ${formatMoney(budgetPlanejadas)}`;

    // Andamento
    document.getElementById("kpiCountAndamento").textContent = andamento.length;
    const avgProgress = andamento.length > 0
      ? Math.round(andamento.reduce((a, b) => a + b.progress.physicalPercent, 0) / andamento.length)
      : 0;
    document.getElementById("kpiProgressAndamento").textContent = `Progresso médio: ${avgProgress}%`;

    // Concluídas
    document.getElementById("kpiCountConcluida").textContent = concluidas.length;
    document.getElementById("kpiBenefitConcluida").textContent = `${concluidas.length} entregas à comunidade`;

    // Paradas
    document.getElementById("kpiCountParada").textContent = paradas.length;
    document.getElementById("kpiCostParada").textContent = `${paradas.length} necessitam plano de retomada`;

    // Atualizar Contadores nas Pills de Filtro
    document.getElementById("countPillTodos").textContent = currentCityObras.length;
    document.getElementById("countPillPlanejamento").textContent = planejadas.length;
    document.getElementById("countPillAndamento").textContent = andamento.length;
    document.getElementById("countPillConcluida").textContent = concluidas.length;
    document.getElementById("countPillParada").textContent = paradas.length;

    // Atualizar Contadores nos Cards do Ciclo de Execução
    const elCountPlanejamento = document.getElementById("statusCountPlanejamento");
    if (elCountPlanejamento) elCountPlanejamento.textContent = planejadas.length;

    const elCountAndamento = document.getElementById("statusCountAndamento");
    if (elCountAndamento) elCountAndamento.textContent = andamento.length;

    const elCountConcluida = document.getElementById("statusCountConcluida");
    if (elCountConcluida) elCountConcluida.textContent = concluidas.length;

    const elCountParada = document.getElementById("statusCountParada");
    if (elCountParada) elCountParada.textContent = paradas.length;
  }

  // ==================== FILTRAGEM E ORDENAÇÃO ====================
  function getFilteredObras() {
    const cityObras = getObrasForCurrentCity();
    return cityObras.filter(obra => {
      // Filtro Status
      if (STATE.filters.status !== "todos" && obra.status !== STATE.filters.status) {
        return false;
      }

      // Filtro Categoria Inteligente (compatível com sinônimos e órgãos de PE)
      if (STATE.filters.category !== "todas") {
        const catFilter = STATE.filters.category.toLowerCase();
        const obraCat = (obra.category || "").toLowerCase();

        let matchesCat = false;
        if (catFilter.includes("mobilidade")) {
          matchesCat = obraCat.includes("mobilidade") || obraCat.includes("viária") || obraCat.includes("asfalto") || obraCat.includes("ponte");
        } else if (catFilter.includes("educa")) {
          matchesCat = obraCat.includes("educa") || obraCat.includes("creche") || obraCat.includes("escola") || obraCat.includes("convive");
        } else if (catFilter.includes("habit") || catFilter.includes("defesa") || catFilter.includes("encosta")) {
          matchesCat = obraCat.includes("habit") || obraCat.includes("defesa") || obraCat.includes("encosta") || obraCat.includes("arrimo") || obraCat.includes("geotécnica");
        } else if (catFilter.includes("saneamento") || catFilter.includes("macro") || catFilter.includes("infra")) {
          matchesCat = obraCat.includes("saneamento") || obraCat.includes("drenagem") || obraCat.includes("infraestrutura") || obraCat.includes("canal") || obraCat.includes("esgoto");
        } else if (catFilter.includes("lazer") || catFilter.includes("urban") || catFilter.includes("turismo")) {
          matchesCat = obraCat.includes("lazer") || obraCat.includes("urban") || obraCat.includes("turismo") || obraCat.includes("meio ambiente") || obraCat.includes("parque") || obraCat.includes("orla");
        } else if (catFilter.includes("saúde") || catFilter.includes("saude")) {
          matchesCat = obraCat.includes("saúde") || obraCat.includes("saude") || obraCat.includes("hospital") || obraCat.includes("policlínica") || obraCat.includes("ubs");
        } else {
          matchesCat = obraCat === catFilter || obraCat.includes(catFilter);
        }

        if (!matchesCat) return false;
      }

      // Filtro Tipo (Pública / Privada)
      if (STATE.filters.type !== "todos" && obra.type !== STATE.filters.type) {
        return false;
      }

      // Filtro Busca Textual
      if (STATE.filters.search.trim() !== "") {
        const query = STATE.filters.search.toLowerCase();
        const matchTitle = obra.title.toLowerCase().includes(query);
        const matchEntity = obra.contract.entity.toLowerCase().includes(query);
        const matchContractor = obra.contract.contractor ? obra.contract.contractor.toLowerCase().includes(query) : false;
        const matchContractNum = obra.contract.contractNumber ? obra.contract.contractNumber.toLowerCase().includes(query) : false;
        const matchCity = obra.location.city.toLowerCase().includes(query);
        const matchNeighborhood = obra.location.neighborhood ? obra.location.neighborhood.toLowerCase().includes(query) : false;
        const matchId = obra.id.toLowerCase().includes(query);

        if (!matchTitle && !matchEntity && !matchContractor && !matchContractNum && !matchCity && !matchNeighborhood && !matchId) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      switch (STATE.filters.sort) {
        case "budget-desc":
          return (b.budget.estimated || 0) - (a.budget.estimated || 0);
        case "budget-asc":
          return (a.budget.estimated || 0) - (b.budget.estimated || 0);
        case "progress-desc":
          return (b.progress.physicalPercent || 0) - (a.progress.physicalPercent || 0);
        case "progress-asc":
          return (a.progress.physicalPercent || 0) - (b.progress.physicalPercent || 0);
        case "title-asc":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }

  function getStatusLabel(status) {
    switch (status) {
      case "planejamento": return "Planejamento";
      case "andamento": return "Em Andamento";
      case "concluida": return "Concluída";
      case "parada": return "Parada";
      default: return status;
    }
  }

  // ==================== RENDERIZAÇÃO DOS CARDS DE OBRAS ====================
  function renderWorks() {
    const filtered = getFilteredObras();
    const container = document.getElementById("worksGridContainer");
    const tableBody = document.getElementById("worksTableBody");
    const emptyState = document.getElementById("emptyState");
    const resultsCountText = document.getElementById("resultsCountText");

    // Feedback de contagem
    resultsCountText.innerHTML = `Exibindo <strong>${filtered.length}</strong> de ${STATE.obras.length} obras cadastradas`;

    if (filtered.length === 0) {
      container.innerHTML = "";
      tableBody.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    } else {
      emptyState.classList.add("hidden");
    }

    // Renderizar Cards
    container.innerHTML = filtered.map(obra => createWorkCardHtml(obra)).join("");

    // Renderizar Tabela
    tableBody.innerHTML = filtered.map(obra => createWorkTableRowHtml(obra)).join("");

    // Atualizar marcadores do mapa de acordo com o filtro ativo
    renderMapMarkers();
  }

  function createWorkCardHtml(obra) {
    const coverPhoto = obra.photos && obra.photos.length > 0
      ? obra.photos[0].url
      : "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=600&q=80";

    const photoCount = obra.photos ? obra.photos.length : 0;

    // Gerar bloco de status específico (A, B, C ou D conforme a especificação do projeto)
    let specificContentHtml = "";

    if (obra.status === "planejamento") {
      // CATEGORIA A: Obras em Planejamento
      specificContentHtml = `
        <div class="planning-card-badge">
          <div class="planning-head">
            <i class="fa-solid fa-compass-drafting"></i> Fase de Projetos & Licitação
          </div>
          <div class="planning-dates">
            <div><strong>Início Planejado:</strong> ${formatDateBR(obra.schedule.plannedStart)}</div>
            <div><strong>Término Estimado:</strong> ${formatDateBR(obra.schedule.plannedEnd)}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 3px;">
              <i class="fa-solid fa-file-lines"></i> ${obra.documents ? obra.documents.length : 0} editais e minutas vinculadas
            </div>
          </div>
        </div>
      `;
    } else if (obra.status === "andamento") {
      // CATEGORIA B: Obras em Andamento
      const saldoRestante = (obra.budget.estimated || 0) - (obra.budget.spent || 0);
      specificContentHtml = `
        <div class="progress-block-card">
          <div class="progress-labels">
            <span>Avanço Físico: <strong>${obra.progress.physicalPercent}%</strong></span>
            <span class="text-muted">Meta: ${obra.progress.plannedPercent}%</span>
          </div>
          <div class="custom-progress-bar">
            <div class="progress-fill fill-physical" style="width: ${obra.progress.physicalPercent}%"></div>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); margin-top: 5px;">
            <span>Gasto: ${formatMoney(obra.budget.spent)}</span>
            <span>Saldo: ${formatMoney(saldoRestante)}</span>
          </div>
        </div>
      `;
    } else if (obra.status === "concluida") {
      // CATEGORIA C: Obras Concluídas
      specificContentHtml = `
        <div class="completed-card-badge">
          <div class="completed-head">
            <i class="fa-solid fa-circle-check"></i> Entregue à População
          </div>
          <div class="completed-impact">
            <strong>Inaugurada em:</strong> ${formatDateBR(obra.schedule.inaugurationDate || obra.schedule.actualEnd)}<br>
            <span>${obra.impact || "Obra concluída com sucesso dentro das especificações técnicas."}</span>
          </div>
        </div>
      `;
    } else if (obra.status === "parada") {
      // CATEGORIA D: Obras Paradas
      const stoppage = obra.stoppageDetails || {
        reason: "Paralisação em avaliação de perícia técnica.",
        stoppedDate: "2025-10-01",
        expectedResumeDate: "2026-12-01"
      };
      specificContentHtml = `
        <div class="stopped-alert-badge">
          <div class="stopped-title">
            <i class="fa-solid fa-triangle-exclamation"></i> Paralisação Identificada
          </div>
          <p title="${stoppage.reason}">${stoppage.reason}</p>
          <div class="stopped-meta-row">
            <span>Parada em: <strong>${formatDateBR(stoppage.stoppedDate)}</strong></span>
            <span>Retomada: <strong>${formatDateBR(stoppage.expectedResumeDate)}</strong></span>
          </div>
        </div>
      `;
    }

    // Botão de Gestão Administrativa caso CMS esteja ativo
    const adminActionButtons = STATE.isCmsMode ? `
      <button class="btn btn-xs btn-outline btn-edit-obra" data-id="${obra.id}" title="Editar Dados Técnicos">
        <i class="fa-solid fa-pen"></i>
      </button>
      <button class="btn btn-xs btn-outline btn-delete-obra" data-id="${obra.id}" title="Excluir Obra" style="color: var(--color-parada);">
        <i class="fa-solid fa-trash"></i>
      </button>
    ` : "";

    const gmapsUrl = obra.location.lat && obra.location.lng
      ? `https://www.google.com/maps?q=${obra.location.lat},${obra.location.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(obra.title + ' ' + (obra.location.neighborhood || '') + ' Cabo de Santo Agostinho PE')}`;

    return `
      <article class="work-card status-${obra.status}" data-id="${obra.id}">
        <div class="work-card-media">
          <img src="${coverPhoto}" alt="${obra.title}" loading="lazy">
          <div class="media-badges">
            <span class="badge-status ${obra.status}">
              ${getStatusIcon(obra.status)} ${getStatusLabel(obra.status)}
            </span>
            <span class="badge-type">${obra.type}</span>
          </div>
          <span class="work-photo-count">
            <i class="fa-solid fa-camera"></i> ${photoCount}
          </span>
        </div>

        <div class="work-card-body">
          <div class="work-category-code-row">
            <span class="badge-city-card"><i class="fa-solid fa-location-dot"></i> ${(obra.location.city || '').replace(' - PE', '')}</span>
            <span class="work-category-pill">${obra.category}</span>
            <span class="work-code">${obra.id}</span>
          </div>

          <h3 class="work-card-title" title="${obra.title}">${obra.title}</h3>

          <div class="work-card-location-row">
            <div class="work-card-location">
              <i class="fa-solid fa-location-dot"></i>
              <span>${obra.location.neighborhood ? `${obra.location.neighborhood}, ` : ""}${obra.location.city}</span>
            </div>
            <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps" title="Ver no Google Maps">
              <i class="fa-brands fa-google"></i> Maps »
            </a>
          </div>

          <!-- BLOCO ESPECÍFICO CONFORME STATUS -->
          ${specificContentHtml}

          <!-- FINANÇAS RESUMIDAS -->
          <div class="work-finances-grid">
            <div class="fin-col">
              <span class="fin-title">Orçamento Previsto</span>
              <span class="fin-amount">${formatMoney(obra.budget.estimated)}</span>
            </div>
            <div class="fin-col">
              <span class="fin-title">${obra.status === "concluida" ? "Custo Final" : "Investido"}</span>
              <span class="fin-amount">${formatMoney(obra.status === "concluida" && obra.budget.finalCost ? obra.budget.finalCost : obra.budget.spent)}</span>
            </div>
          </div>

          <div class="work-card-footer">
            <button class="btn btn-primary btn-sm btn-detalhes" data-id="${obra.id}">
              <i class="fa-solid fa-circle-info"></i> Ficha Completa
            </button>
            <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps btn-sm" title="Abrir localização e rota no Google Maps">
              <i class="fa-solid fa-location-arrow"></i> Google Maps »
            </a>
            ${!STATE.isCmsMode ? `
              <button class="btn btn-outline btn-sm btn-manifestar-obra" data-id="${obra.id}" title="Registrar manifestação cidadã sobre esta obra">
                <i class="fa-solid fa-bullhorn"></i> Manifestar
              </button>
            ` : ""}
            ${adminActionButtons}
          </div>
        </div>
      </article>
    `;
  }

  function createWorkTableRowHtml(obra) {
    const adminActionButtons = STATE.isCmsMode ? `
      <button class="btn btn-xs btn-outline btn-edit-obra" data-id="${obra.id}" title="Editar">
        <i class="fa-solid fa-pen"></i>
      </button>
      <button class="btn btn-xs btn-outline btn-delete-obra" data-id="${obra.id}" title="Excluir" style="color: var(--color-parada);">
        <i class="fa-solid fa-trash"></i>
      </button>
    ` : "";

    const gmapsUrl = obra.location.lat && obra.location.lng
      ? `https://www.google.com/maps?q=${obra.location.lat},${obra.location.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(obra.title + ' ' + (obra.location.neighborhood || '') + ' Cabo de Santo Agostinho PE')}`;

    return `
      <tr>
        <td>
          <span class="badge-status ${obra.status}" style="font-size: 0.72rem; padding: 3px 8px;">
            ${getStatusLabel(obra.status)}
          </span>
        </td>
        <td>
          <div class="table-work-title-wrap">
            <strong>${obra.title}</strong>
            <span>${obra.id}</span>
          </div>
        </td>
        <td><span class="work-category-pill">${obra.location.neighborhood || obra.location.city}</span></td>
        <td>
          <div style="font-size: 0.8rem;">
            <div><strong>${obra.contract.entity}</strong></div>
            <span class="text-muted">${obra.contract.contractor || "Em licitação"}</span>
          </div>
        </td>
        <td>
          <div style="font-size: 0.82rem;">
            <div><strong>${formatMoney(obra.budget.estimated)}</strong></div>
            <span class="text-muted">Gasto: ${formatMoney(obra.budget.spent)}</span>
          </div>
        </td>
        <td>
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="custom-progress-bar" style="width: 70px; height: 6px;">
              <div class="progress-fill fill-physical" style="width: ${obra.progress.physicalPercent}%"></div>
            </div>
            <span style="font-size: 0.78rem; font-weight: 700;">${obra.progress.physicalPercent}%</span>
          </div>
        </td>
        <td>
          <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps btn-xs">
            <i class="fa-brands fa-google"></i> Maps »
          </a>
        </td>
        <td>
          <div style="display: flex; gap: 4px;">
            <button class="btn btn-primary btn-xs btn-detalhes" data-id="${obra.id}">
              <i class="fa-solid fa-eye"></i>
            </button>
            ${adminActionButtons}
          </div>
        </td>
      </tr>
    `;
  }

  // ==================== DELEGAÇÃO DE EVENTOS DE AÇÃO DOS CARDS ====================
  document.addEventListener("click", (e) => {
    // Abrir Ficha Completa
    const btnDetalhes = e.target.closest(".btn-detalhes");
    if (btnDetalhes) {
      const id = btnDetalhes.getAttribute("data-id");
      openDetalhesModal(id);
      return;
    }

    // Manifestar sobre a Obra (Modo Cidadão)
    const btnManifestar = e.target.closest(".btn-manifestar-obra");
    if (btnManifestar) {
      const id = btnManifestar.getAttribute("data-id");
      openOuvidoriaModal(id);
      return;
    }

    // Editar Obra (CMS)
    const btnEdit = e.target.closest(".btn-edit-obra");
    if (btnEdit) {
      const id = btnEdit.getAttribute("data-id");
      openCmsModal(id);
      return;
    }

    // Excluir Obra (CMS)
    const btnDelete = e.target.closest(".btn-delete-obra");
    if (btnDelete) {
      const id = btnDelete.getAttribute("data-id");
      confirmDeleteObra(id);
      return;
    }
  });

  // ==================== MODAL DE DETALHES DA OBRA ====================
  function openDetalhesModal(obraId) {
    const obra = STATE.obras.find(o => o.id === obraId);
    if (!obra) return;

    STATE.selectedObraId = obraId;

    // Badges do Topo
    const modalStatusBadge = document.getElementById("modalStatusBadge");
    modalStatusBadge.className = `badge-status-lg badge-status ${obra.status}`;
    modalStatusBadge.innerHTML = `${getStatusIcon(obra.status)} ${getStatusLabel(obra.status)}`;

    document.getElementById("modalCategoryBadge").textContent = obra.category;
    document.getElementById("modalTypeBadge").textContent = obra.type;
    document.getElementById("modalCodeBadge").textContent = obra.id;

    // Título e Endereço
    document.getElementById("modalObraTitle").textContent = obra.title;
    document.getElementById("modalObraAddress").innerHTML = `
      <i class="fa-solid fa-location-dot"></i> ${obra.location.address || "Localização cadastrada"}, ${obra.location.neighborhood || ""}, ${obra.location.city}
    `;

    // Atualizar Link do Google Maps no Modal
    const btnModalOpenGmaps = document.getElementById("btnModalOpenGmaps");
    if (btnModalOpenGmaps) {
      const gmapsUrl = obra.location.lat && obra.location.lng
        ? `https://www.google.com/maps?q=${obra.location.lat},${obra.location.lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(obra.title + ' ' + (obra.location.neighborhood || '') + ' Cabo de Santo Agostinho PE')}`;
      btnModalOpenGmaps.href = gmapsUrl;
    }
    const modalGmapsAddressText = document.getElementById("modalGmapsAddressText");
    if (modalGmapsAddressText) {
      modalGmapsAddressText.textContent = `${obra.location.address || 'Endereço cadastrado'} - ${obra.location.neighborhood || 'Cabo'}, ${obra.location.city}`;
    }

    // Atualizar Link Oficial do Portal da Transparência no Modal
    const btnModalTransparencia = document.getElementById("btnModalTransparencia");
    if (btnModalTransparencia) {
      const munConfig = (typeof MUNICIPIOS_CONFIG !== "undefined" && (MUNICIPIOS_CONFIG[obra.municipality] || MUNICIPIOS_CONFIG[STATE.selectedCity])) || null;
      const transparencyUrl = (obra.contract && obra.contract.transparencyUrl) || (munConfig && munConfig.transparencyUrl) || "https://transparencia.cabo.pe.gov.br/app/pe/cabo-de-santo-agostinho/1/contratos";
      const munName = munConfig ? munConfig.name : (obra.municipality || "Município");

      btnModalTransparencia.href = transparencyUrl;
      btnModalTransparencia.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> Portal da Transparência (${munName})`;
      btnModalTransparencia.title = `Abrir Portal da Transparência de ${munName}`;
    }

    // ABA 1: GERAL
    // Alerta de Paralisação (D)
    const stoppageAlert = document.getElementById("modalStoppageAlert");
    if (obra.status === "parada" && obra.stoppageDetails) {
      stoppageAlert.classList.remove("hidden");
      document.getElementById("modalStoppageDate").textContent = `Data de Paralisação Oficial: ${formatDateBR(obra.stoppageDetails.stoppedDate)}`;
      document.getElementById("modalStoppageReason").textContent = obra.stoppageDetails.reason;
      document.getElementById("modalStoppageAction").textContent = obra.stoppageDetails.correctiveAction;
      document.getElementById("modalStoppageResume").textContent = formatDateBR(obra.stoppageDetails.expectedResumeDate);
    } else {
      stoppageAlert.classList.add("hidden");
    }

    // Banner de Concluída (C)
    const completedBanner = document.getElementById("modalCompletedBanner");
    if (obra.status === "concluida") {
      completedBanner.classList.remove("hidden");
      document.getElementById("modalInaugurationText").textContent = `Inauguração Oficial Entregue em: ${formatDateBR(obra.schedule.inaugurationDate || obra.schedule.actualEnd)}`;
      document.getElementById("modalFinalCostText").textContent = formatMoney(obra.budget.finalCost || obra.budget.spent);
      
      const dif = (obra.budget.finalCost || obra.budget.spent) - obra.budget.estimated;
      if (dif <= 0) {
        document.getElementById("modalCostVariationText").textContent = `Economia de ${formatMoney(Math.abs(dif))} em relação ao orçamento inicial`;
      } else {
        document.getElementById("modalCostVariationText").textContent = `Acréscimo de ${formatMoney(dif)} com aditivos aprovados`;
      }
    } else {
      completedBanner.classList.add("hidden");
    }

    // Descrição e Impacto
    document.getElementById("modalDescription").textContent = obra.description || "Sem descrição informada.";
    document.getElementById("modalImpactText").textContent = obra.impact || "Melhoria da infraestrutura urbana e qualidade de vida da comunidade atendida.";

    // Dados Administrativos
    document.getElementById("modalEntity").textContent = obra.contract.entity || "Não informado";
    document.getElementById("modalContractor").textContent = obra.contract.contractor || "A definir / Em licitação";
    document.getElementById("modalContractNum").textContent = obra.contract.contractNumber || "Não gerado";
    document.getElementById("modalSupervisor").textContent = obra.contract.supervisor || "Fiscal de Contrato Designado";
    document.getElementById("modalPlannedStart").textContent = formatDateBR(obra.schedule.plannedStart);
    document.getElementById("modalActualStart").textContent = formatDateBR(obra.schedule.actualStart);
    document.getElementById("modalPlannedEnd").textContent = formatDateBR(obra.schedule.plannedEnd);

    // ABA 2: FÍSICO & FINANCEIRO
    const saldoRestante = (obra.budget.estimated || 0) - (obra.budget.spent || 0);
    document.getElementById("modalBudgetEstimated").textContent = formatMoney(obra.budget.estimated);
    document.getElementById("modalBudgetSpent").textContent = formatMoney(obra.budget.spent);
    document.getElementById("modalBudgetRemaining").textContent = formatMoney(Math.max(0, saldoRestante));

    // Percentuais
    document.getElementById("modalPhysicalTag").textContent = `${obra.progress.physicalPercent}%`;
    document.getElementById("modalPhysicalFill").style.width = `${obra.progress.physicalPercent}%`;

    document.getElementById("modalPlannedTag").textContent = `${obra.progress.plannedPercent}%`;
    document.getElementById("modalPlannedFill").style.width = `${obra.progress.plannedPercent}%`;

    const finPercent = obra.budget.estimated > 0 ? Math.round((obra.budget.spent / obra.budget.estimated) * 100) : 0;
    document.getElementById("modalFinancialTag").textContent = `${finPercent}%`;
    document.getElementById("modalFinancialFill").style.width = `${finPercent}%`;

    // Status Badge de Ritmo
    const execBadge = document.getElementById("modalExecutionStatusBadge");
    if (obra.status === "parada") {
      execBadge.className = "comp-badge text-muted alert-text";
      execBadge.innerHTML = '<i class="fa-solid fa-ban"></i> Obra atualmente sem avanço físico devido à paralisação.';
    } else if (obra.progress.physicalPercent >= obra.progress.plannedPercent) {
      execBadge.className = "comp-badge text-green";
      execBadge.innerHTML = '<i class="fa-solid fa-check-double"></i> Cronograma físico alinhado ou adiantado em relação à meta!';
    } else {
      execBadge.className = "comp-badge text-muted";
      execBadge.innerHTML = '<i class="fa-solid fa-clock"></i> Pequena defasagem em relação ao cronograma inicial planejado.';
    }

    // ABA 3: FOTOS
    const galleryGrid = document.getElementById("modalGalleryGrid");
    const photoCountEl = document.getElementById("modalPhotoCount");
    const photos = obra.photos || [];
    photoCountEl.textContent = photos.length;

    if (photos.length > 0) {
      galleryGrid.innerHTML = photos.map(photo => `
        <div class="gallery-item">
          <div class="gallery-img-wrap">
            <img src="${photo.url}" alt="${photo.caption}" loading="lazy">
          </div>
          <div class="gallery-caption">
            <strong>${photo.caption}</strong>
            <span class="gallery-date"><i class="fa-regular fa-calendar"></i> Registro: ${formatDateBR(photo.date)}</span>
          </div>
        </div>
      `).join("");
    } else {
      galleryGrid.innerHTML = `<p class="text-muted" style="grid-column: 1/-1; padding: 2rem 0; text-align: center;">Nenhuma foto cadastrada no boletim desta obra até o momento.</p>`;
    }

    // ABA 4: DOCUMENTOS
    const docsList = document.getElementById("modalDocsList");
    const docs = obra.documents || [];
    if (docs.length > 0) {
      docsList.innerHTML = docs.map(doc => `
        <div class="doc-item">
          <div class="doc-info">
            <i class="fa-solid fa-file-pdf doc-icon"></i>
            <div>
              <span class="doc-name">${doc.name}</span>
              <span class="doc-meta">Tamanho: ${doc.size || "1.2 MB"} • Publicado em: ${formatDateBR(doc.date)}</span>
            </div>
          </div>
          <button class="btn btn-outline btn-xs btn-download-doc" data-doc="${doc.name}">
            <i class="fa-solid fa-download"></i> Baixar Arquivo
          </button>
        </div>
      `).join("");
    } else {
      docsList.innerHTML = `<p class="text-muted" style="padding: 1.5rem 0;">Nenhum edital ou laudo público anexado a esta obra.</p>`;
    }

    // ABA 5: TIMELINE
    const timelineList = document.getElementById("modalTimelineList");
    const timeline = obra.timeline || [];
    if (timeline.length > 0) {
      timelineList.innerHTML = timeline.map(item => `
        <div class="timeline-step">
          <div class="timeline-dot"></div>
          <div class="timeline-step-date">${item.date}</div>
          <h5 class="timeline-step-title">${item.title}</h5>
          <p class="timeline-step-desc">${item.desc}</p>
        </div>
      `).join("");
    } else {
      timelineList.innerHTML = `<p class="text-muted" style="padding: 1.5rem 0;">Nenhum evento registrado no histórico.</p>`;
    }

    // Resetar para primeira aba
    switchModalTab("tabGeral");

    // Exibir Modal
    document.getElementById("modalDetalhes").classList.remove("hidden");
  }

  // Troca de Abas do Modal de Detalhes da Obra (Escopado para #modalDetalhes)
  function switchModalTab(tabId) {
    const modal = document.getElementById("modalDetalhes");
    if (!modal) return;
    modal.querySelectorAll(".modal-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });
    modal.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === tabId);
    });
  }

  const modalDetalhesEl = document.getElementById("modalDetalhes");
  if (modalDetalhesEl) {
    modalDetalhesEl.querySelectorAll(".modal-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        if (tabId) switchModalTab(tabId);
      });
    });
  }

  // Fechar Modal Detalhes
  const btnCloseModalDetalhes = document.getElementById("btnCloseModalDetalhes");
  const btnModalFecharInferior = document.getElementById("btnModalFecharInferior");
  if (btnCloseModalDetalhes) {
    btnCloseModalDetalhes.addEventListener("click", () => {
      document.getElementById("modalDetalhes").classList.add("hidden");
    });
  }
  if (btnModalFecharInferior) {
    btnModalFecharInferior.addEventListener("click", () => {
      document.getElementById("modalDetalhes").classList.add("hidden");
    });
  }

  // Simular Download de Documento
  document.addEventListener("click", (e) => {
    const btnDoc = e.target.closest(".btn-download-doc");
    if (btnDoc) {
      const docName = btnDoc.getAttribute("data-doc");
      showToast(`Iniciando download público: ${docName}`, "success");
    }
  });

  // Botão Ouvidoria a partir do Modal de Detalhes
  const btnModalOuvidoriaDireta = document.getElementById("btnModalOuvidoriaDireta");
  if (btnModalOuvidoriaDireta) {
    btnModalOuvidoriaDireta.addEventListener("click", () => {
      document.getElementById("modalDetalhes").classList.add("hidden");
      openOuvidoriaModal(STATE.selectedObraId);
    });
  }

  // ==================== PAINEL CMS & CADASTRO DE OBRAS ====================
  const cmsToggle = document.getElementById("cmsToggle");
  const modeLabelText = document.getElementById("modeLabelText");
  const adminBar = document.getElementById("adminBar");
  const modeToggleWrapper = document.querySelector(".mode-toggle-wrapper");
  const btnNovaObra = document.getElementById("btnNovaObra");

  if (cmsToggle) {
    cmsToggle.addEventListener("change", () => {
      if (cmsToggle.checked) {
        if (!STATE.isGestorAuth) {
          cmsToggle.checked = false;
          openGestorLoginModal();
          showToast("Acesso restrito: realize o login no Painel Gestor SEOBP.", "warning");
          return;
        }
        STATE.isCmsMode = true;
        updateGestorAuthUI(true);
        showToast("Modo Gestor Administrativo (CMS) ativado!", "success");
      } else {
        STATE.isCmsMode = false;
        updateGestorAuthUI(false);
        showToast("Modo Cidadão (Visualização Pública) ativado.", "info");
      }
      renderWorks();
    });
  }

  if (btnNovaObra) {
    btnNovaObra.addEventListener("click", () => {
      if (!STATE.isGestorAuth) {
        openGestorLoginModal();
        showToast("Faça login como Gestor para cadastrar novas obras.", "warning");
      } else {
        openCmsModal(null);
      }
    });
  }

  const modalCmsObra = document.getElementById("modalCmsObra");
  const btnCloseCmsModal = document.getElementById("btnCloseCmsModal");
  const btnCancelCms = document.getElementById("btnCancelCms");
  const cmsObraForm = document.getElementById("cmsObraForm");
  const formStatus = document.getElementById("formStatus");
  const cmsStoppedFields = document.getElementById("cmsStoppedFields");
  const cmsCompletedFields = document.getElementById("cmsCompletedFields");

  // Alternar campos obrigatórios condicionais para obras paradas ou concluídas
  if (formStatus) {
    formStatus.addEventListener("change", () => {
      updateCmsConditionalFields(formStatus.value);
    });
  }

  function updateCmsConditionalFields(status) {
    if (status === "parada") {
      cmsStoppedFields.classList.remove("hidden");
      cmsCompletedFields.classList.add("hidden");
      document.getElementById("formStoppedReason").required = true;
      document.getElementById("formCorrectiveAction").required = true;
    } else if (status === "concluida") {
      cmsCompletedFields.classList.remove("hidden");
      cmsStoppedFields.classList.add("hidden");
      document.getElementById("formStoppedReason").required = false;
      document.getElementById("formCorrectiveAction").required = false;
    } else {
      cmsStoppedFields.classList.add("hidden");
      cmsCompletedFields.classList.add("hidden");
      document.getElementById("formStoppedReason").required = false;
      document.getElementById("formCorrectiveAction").required = false;
    }
  }

  function openCmsModal(obraId = null) {
    const modalTitle = document.getElementById("cmsModalTitle");
    const formObraId = document.getElementById("formObraId");

    if (obraId) {
      // Modo Edição
      const obra = STATE.obras.find(o => o.id === obraId);
      if (!obra) return;

      modalTitle.textContent = `Editar Obra: ${obra.title}`;
      formObraId.value = obra.id;

      document.getElementById("formTitle").value = obra.title;
      document.getElementById("formType").value = obra.type;
      document.getElementById("formCategory").value = obra.category;
      document.getElementById("formStatus").value = obra.status;
      document.getElementById("formPhysicalPercent").value = obra.progress.physicalPercent;

      document.getElementById("formBudgetEstimated").value = obra.budget.estimated;
      document.getElementById("formBudgetSpent").value = obra.budget.spent || 0;

      document.getElementById("formPlannedStart").value = obra.schedule.plannedStart || "";
      document.getElementById("formPlannedEnd").value = obra.schedule.plannedEnd || "";

      document.getElementById("formEntity").value = obra.contract.entity;
      document.getElementById("formContractor").value = obra.contract.contractor || "";

      document.getElementById("formCity").value = obra.location.city;
      document.getElementById("formNeighborhood").value = obra.location.neighborhood || "";
      document.getElementById("formAddress").value = obra.location.address || "";

      document.getElementById("formDescription").value = obra.description || "";
      document.getElementById("formImpact").value = obra.impact || "";
      document.getElementById("formPhotoUrl").value = obra.photos && obra.photos.length > 0 ? obra.photos[0].url : "";

      // Campos de Parada
      if (obra.stoppageDetails) {
        document.getElementById("formStoppedReason").value = obra.stoppageDetails.reason || "";
        document.getElementById("formStoppedDate").value = obra.stoppageDetails.stoppedDate || "";
        document.getElementById("formExpectedResumeDate").value = obra.stoppageDetails.expectedResumeDate || "";
        document.getElementById("formCorrectiveAction").value = obra.stoppageDetails.correctiveAction || "";
      } else {
        document.getElementById("formStoppedReason").value = "";
        document.getElementById("formStoppedDate").value = "";
        document.getElementById("formExpectedResumeDate").value = "";
        document.getElementById("formCorrectiveAction").value = "";
      }

      // Campos de Concluída
      document.getElementById("formInaugurationDate").value = obra.schedule.inaugurationDate || "";
      document.getElementById("formFinalCost").value = obra.budget.finalCost || "";

      updateCmsConditionalFields(obra.status);
    } else {
      // Modo Novo Cadastro
      modalTitle.textContent = "Cadastrar Nova Obra no Sistema";
      formObraId.value = "";
      cmsObraForm.reset();
      updateCmsConditionalFields("planejamento");
    }

    modalCmsObra.classList.remove("hidden");
  }

  function closeCmsModal() {
    modalCmsObra.classList.add("hidden");
  }

  if (btnCloseCmsModal) btnCloseCmsModal.addEventListener("click", closeCmsModal);
  if (btnCancelCms) btnCancelCms.addEventListener("click", closeCmsModal);

  // Submissão do Formulário CMS
  if (cmsObraForm) {
    cmsObraForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const id = document.getElementById("formObraId").value;
      const status = document.getElementById("formStatus").value;
      const physicalPercent = parseInt(document.getElementById("formPhysicalPercent").value, 10) || 0;
      const estimated = parseFloat(document.getElementById("formBudgetEstimated").value) || 0;
      const spent = parseFloat(document.getElementById("formBudgetSpent").value) || 0;

      // Dados de paralisação
      let stoppageDetails = null;
      if (status === "parada") {
        stoppageDetails = {
          reason: document.getElementById("formStoppedReason").value,
          stoppedDate: document.getElementById("formStoppedDate").value || new Date().toISOString().split("T")[0],
          expectedResumeDate: document.getElementById("formExpectedResumeDate").value || "",
          correctiveAction: document.getElementById("formCorrectiveAction").value
        };
      }

      // Dados de Conclusão
      const inaugurationDate = document.getElementById("formInaugurationDate").value || null;
      const finalCost = parseFloat(document.getElementById("formFinalCost").value) || (status === "concluida" ? spent : null);

      const photoUrl = document.getElementById("formPhotoUrl").value.trim();
      const defaultPhoto = "https://images.unsplash.com/photo-1541888946425-d0fbb18626c9?auto=format&fit=crop&w=1000&q=80";

      if (id) {
        // Atualizar Obra existente
        const index = STATE.obras.findIndex(o => o.id === id);
        if (index !== -1) {
          const current = STATE.obras[index];
          STATE.obras[index] = {
            ...current,
            title: document.getElementById("formTitle").value,
            type: document.getElementById("formType").value,
            category: document.getElementById("formCategory").value,
            status: status,
            description: document.getElementById("formDescription").value,
            location: {
              ...current.location,
              address: document.getElementById("formAddress").value,
              neighborhood: document.getElementById("formNeighborhood").value,
              city: document.getElementById("formCity").value
            },
            budget: {
              ...current.budget,
              estimated: estimated,
              spent: spent,
              finalCost: finalCost
            },
            schedule: {
              ...current.schedule,
              plannedStart: document.getElementById("formPlannedStart").value,
              plannedEnd: document.getElementById("formPlannedEnd").value,
              inaugurationDate: inaugurationDate
            },
            contract: {
              ...current.contract,
              entity: document.getElementById("formEntity").value,
              contractor: document.getElementById("formContractor").value
            },
            progress: {
              ...current.progress,
              physicalPercent: physicalPercent,
              financialPercent: estimated > 0 ? Math.round((spent / estimated) * 100) : 0
            },
            impact: document.getElementById("formImpact").value,
            stoppageDetails: stoppageDetails
          };

          if (photoUrl && (!current.photos || current.photos.length === 0)) {
            STATE.obras[index].photos = [{ url: photoUrl, caption: "Foto da obra", date: new Date().toISOString().split("T")[0] }];
          }

          showToast(`Obra ${id} atualizada com sucesso!`, "success");
        }
      } else {
        // Criar Nova Obra na SEOBP
        const newIdNum = STATE.obras.length + 1;
        const newId = `SEOBP-${String(newIdNum).padStart(3, "0")}/26`;

        // Coordenadas geográficas no município do Cabo de Santo Agostinho - PE
        const randomLat = -8.2833 + (Math.random() - 0.5) * 0.08;
        const randomLng = -35.0333 + (Math.random() - 0.5) * 0.08;

        const newObra = {
          id: newId,
          title: document.getElementById("formTitle").value,
          type: document.getElementById("formType").value,
          category: document.getElementById("formCategory").value,
          status: status,
          description: document.getElementById("formDescription").value,
          location: {
            address: document.getElementById("formAddress").value || "Endereço cadastrado",
            neighborhood: document.getElementById("formNeighborhood").value || "Centro",
            city: document.getElementById("formCity").value,
            lat: randomLat,
            lng: randomLng
          },
          budget: {
            estimated: estimated,
            spent: spent,
            finalCost: finalCost
          },
          schedule: {
            plannedStart: document.getElementById("formPlannedStart").value || "2026-01-01",
            plannedEnd: document.getElementById("formPlannedEnd").value || "2027-12-31",
            actualStart: new Date().toISOString().split("T")[0],
            actualEnd: status === "concluida" ? new Date().toISOString().split("T")[0] : null,
            inaugurationDate: inaugurationDate
          },
          contract: {
            entity: document.getElementById("formEntity").value,
            contractor: document.getElementById("formContractor").value || "A licitar",
            contractNumber: `CT-2026/${Math.floor(1000 + Math.random() * 9000)}`,
            supervisor: "Fiscal de Engenharia Designado"
          },
          progress: {
            physicalPercent: physicalPercent,
            plannedPercent: status === "concluida" ? 100 : Math.min(100, physicalPercent + 5),
            financialPercent: estimated > 0 ? Math.round((spent / estimated) * 100) : 0
          },
          impact: document.getElementById("formImpact").value || "Investimento com retorno direto à população.",
          stoppageDetails: stoppageDetails,
          photos: [
            {
              url: photoUrl || defaultPhoto,
              caption: "Foto inicial cadastrada no sistema",
              date: new Date().toISOString().split("T")[0]
            }
          ],
          documents: [
            { name: "Publicação no Diário Oficial.pdf", size: "2.4 MB", date: new Date().toISOString().split("T")[0] }
          ],
          timeline: [
            { date: formatDateBR(new Date().toISOString().split("T")[0]), title: "Cadastro no Sistema", desc: "Empreendimento inserido no portal de transparência." }
          ]
        };

        STATE.obras.unshift(newObra);
        showToast(`Nova obra ${newId} cadastrada com sucesso!`, "success");
      }

      saveObrasToStorage();
      updateKPIs();
      renderWorks();
      closeCmsModal();
    });
  }

  function confirmDeleteObra(id) {
    const obra = STATE.obras.find(o => o.id === id);
    if (!obra) return;

    if (confirm(`Atenção: Deseja realmente remover a obra "${obra.title}" (${id}) do sistema de monitoramento?`)) {
      STATE.obras = STATE.obras.filter(o => o.id !== id);
      saveObrasToStorage();
      updateKPIs();
      renderWorks();
      showToast(`Obra ${id} removida com sucesso.`, "warning");
    }
  }

  // ==================== CANAL DE OUVIDORIA / LAI ====================
  const modalOuvidoria = document.getElementById("modalOuvidoria");
  const btnCloseOuvidoriaModal = document.getElementById("btnCloseOuvidoriaModal");
  const btnCancelOuvidoria = document.getElementById("btnCancelOuvidoria");
  const ouvidoriaForm = document.getElementById("ouvidoriaForm");
  const btnAbrirModalOuvidoria = document.getElementById("btnAbrirModalOuvidoria");
  const ouvObraSelect = document.getElementById("ouvObraSelect");

  function populateOuvidoriaSelect(selectedId = null) {
    if (!ouvObraSelect) return;
    const generalOption = `<option value="geral" ${!selectedId || selectedId === "geral" ? "selected" : ""}>🏛 Geral / Todas as Obras do Município (Cabo de Santo Agostinho)</option>`;
    const obraOptions = STATE.obras.map(o => `
      <option value="${o.id}" ${o.id === selectedId ? "selected" : ""}>
        ${o.id} - ${o.title} (${getStatusLabel(o.status)})
      </option>
    `).join("");
    ouvObraSelect.innerHTML = generalOption + obraOptions;
  }

  function openOuvidoriaModal(preselectedObraId = null) {
    populateOuvidoriaSelect(preselectedObraId);
    if (modalOuvidoria) modalOuvidoria.classList.remove("hidden");
  }

  if (btnAbrirModalOuvidoria) {
    btnAbrirModalOuvidoria.addEventListener("click", () => openOuvidoriaModal());
  }

  if (btnCloseOuvidoriaModal) {
    btnCloseOuvidoriaModal.addEventListener("click", () => modalOuvidoria.classList.add("hidden"));
  }

  if (btnCancelOuvidoria) {
    btnCancelOuvidoria.addEventListener("click", () => modalOuvidoria.classList.add("hidden"));
  }

  // ==================== BOTÕES DE NOVA MANIFESTAÇÃO CIDADÃ ====================
  const btnNavNovaManifestacao = document.getElementById("btnNavNovaManifestacao");
  if (btnNavNovaManifestacao) {
    btnNavNovaManifestacao.addEventListener("click", () => {
      openOuvidoriaModal();
      showToast("Ouvidoria Cidadã: Preencha sua manifestação sobre as obras municipais.", "info");
    });
  }

  const btnNovaManifestacaoSec = document.getElementById("btnNovaManifestacaoSec");
  if (btnNovaManifestacaoSec) {
    btnNovaManifestacaoSec.addEventListener("click", () => {
      openOuvidoriaModal();
    });
  }

  const btnMenuRegistrarManifestacao = document.getElementById("btnMenuRegistrarManifestacao");
  if (btnMenuRegistrarManifestacao) {
    btnMenuRegistrarManifestacao.addEventListener("click", () => {
      const ouvidoriaSec = document.getElementById("ouvidoriaSection");
      if (ouvidoriaSec) ouvidoriaSec.scrollIntoView({ behavior: "smooth" });
      openOuvidoriaModal();
    });
  }


  if (ouvidoriaForm) {
    ouvidoriaForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const obraId = document.getElementById("ouvObraSelect").value;
      const obra = STATE.obras.find(o => o.id === obraId);
      const name = document.getElementById("ouvName").value;
      const email = document.getElementById("ouvEmail").value;
      const category = document.getElementById("ouvCategory").value;
      const message = document.getElementById("ouvMessage").value;

      const randomProtocolNum = Math.floor(1000 + Math.random() * 9000);
      const protocol = `OUV-CABO-2026-${randomProtocolNum}`;

      const resolvedTitle = obra ? obra.title : (obraId === "geral" ? "Geral - Monitoramento e Obras Municipais" : "Obra em monitoramento");

      const newManifestacao = {
        protocol: protocol,
        obraId: obraId,
        obraTitle: resolvedTitle,
        name: name,
        email: email,
        category: category,
        message: message,
        date: new Date().toISOString(),
        status: "Em Análise",
        response: null
      };

      STATE.ouvidoria.unshift(newManifestacao);
      saveOuvidoriaToStorage();
      renderOuvidoriaCards();

      // Fechar modal de formulário
      modalOuvidoria.classList.add("hidden");
      ouvidoriaForm.reset();

      // Exibir modal de sucesso com protocolo
      document.getElementById("protocolDisplay").textContent = protocol;
      document.getElementById("modalProtocolSuccess").classList.remove("hidden");
    });
  }

  const btnOkProtocolSuccess = document.getElementById("btnOkProtocolSuccess");
  if (btnOkProtocolSuccess) {
    btnOkProtocolSuccess.addEventListener("click", () => {
      document.getElementById("modalProtocolSuccess").classList.add("hidden");
    });
  }

  function renderOuvidoriaCards() {
    const grid = document.getElementById("feedbackCardsGrid");
    if (!grid) return;

    const addCardCtaHtml = `
      <div class="feedback-card-item feedback-card-add-cta" id="cardCtaAddManifestacao" title="Clique para registrar uma nova manifestação cidadã">
        <div class="feedback-add-icon-circle">
          <i class="fa-solid fa-bullhorn"></i>
        </div>
        <h4>Registrar Manifestação</h4>
        <p>Fiscalize, solicite informações (LAI), registre dúvidas ou envie sugestões para a administração pública.</p>
        <button type="button" class="btn-plannar-yellow btn-xs">
          <i class="fa-solid fa-plus-circle"></i> Adicionar Agora »
        </button>
      </div>
    `;

    const currentCity = (STATE.selectedCity || "todos").toLowerCase();
    
    // Filtrar por município se não for "todos"
    const list = (STATE.ouvidoria || []).filter(ouv => {
      if (!currentCity || currentCity === "todos") return true;
      const prot = (ouv.protocol || "").toLowerCase();
      if (currentCity === "cabo") return prot.includes("cabo");
      if (currentCity === "recife") return prot.includes("rec");
      if (currentCity === "jaboatao") return prot.includes("jab");
      if (currentCity === "olinda") return prot.includes("oli");
      if (currentCity === "caruaru") return prot.includes("car");
      if (currentCity === "petrolina") return prot.includes("pet");
      if (currentCity === "paulista") return prot.includes("pau");
      if (currentCity === "ipojuca") return prot.includes("ipo");
      if (currentCity === "garanhuns") return prot.includes("gar");
      return true;
    });

    const itemsHtml = list.map(ouv => {
      // Identificar município a partir do protocolo
      let cityBadge = "";
      if (ouv.protocol.includes("CABO")) cityBadge = `<span class="badge-city-sm" style="background: rgba(0,39,118,0.1); color: #002776; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Cabo de Sto. Agostinho</span>`;
      else if (ouv.protocol.includes("REC")) cityBadge = `<span class="badge-city-sm" style="background: rgba(2,132,199,0.1); color: #0284c7; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Recife</span>`;
      else if (ouv.protocol.includes("JAB")) cityBadge = `<span class="badge-city-sm" style="background: rgba(16,185,129,0.1); color: #059669; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Jaboatão</span>`;
      else if (ouv.protocol.includes("OLI")) cityBadge = `<span class="badge-city-sm" style="background: rgba(217,119,6,0.1); color: #d97706; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Olinda</span>`;
      else if (ouv.protocol.includes("CAR")) cityBadge = `<span class="badge-city-sm" style="background: rgba(147,51,234,0.1); color: #7c3aed; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Caruaru</span>`;
      else if (ouv.protocol.includes("PET")) cityBadge = `<span class="badge-city-sm" style="background: rgba(234,88,12,0.1); color: #c2410c; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Petrolina</span>`;
      else if (ouv.protocol.includes("IPO")) cityBadge = `<span class="badge-city-sm" style="background: rgba(13,148,136,0.1); color: #0f766e; font-size: 0.68rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">Ipojuca</span>`;

      return `
        <div class="feedback-card-item">
          <div class="feedback-top-row">
            <span class="protocol-tag"><i class="fa-solid fa-receipt"></i> ${ouv.protocol} ${cityBadge}</span>
            <span class="ouv-status-tag ${ouv.status === 'Respondida' ? 'respondida' : 'analise'}">
              ${ouv.status}
            </span>
          </div>
          <div class="feedback-obra-name"><i class="fa-solid fa-building"></i> ${ouv.obraTitle}</div>
          <div class="feedback-message-text">"${ouv.message}"</div>
          <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 8px;">
            Por: ${ouv.name} • ${formatDateBR(ouv.date.split("T")[0])}
          </div>
          ${ouv.response ? `
            <div class="feedback-response-box">
              <strong><i class="fa-solid fa-reply"></i> Resposta Oficial do Órgão:</strong>
              <p>${ouv.response}</p>
            </div>
          ` : `
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: auto; padding-top: 6px;">
              <i class="fa-solid fa-clock-rotate-left"></i> Aguardando análise da equipe de fiscalização.
            </div>
          `}
        </div>
      `;
    }).join("");

    grid.innerHTML = addCardCtaHtml + itemsHtml;

    const cardCta = document.getElementById("cardCtaAddManifestacao");
    if (cardCta) {
      cardCta.addEventListener("click", () => {
        openOuvidoriaModal();
      });
    }
  }

  // Consulta de protocolo
  const btnConsultarProtocolo = document.getElementById("btnConsultarProtocolo");
  const inputConsultaProtocolo = document.getElementById("inputConsultaProtocolo");
  const consultaResultBox = document.getElementById("consultaResultBox");

  if (btnConsultarProtocolo) {
    btnConsultarProtocolo.addEventListener("click", () => {
      const termo = inputConsultaProtocolo.value.trim().toUpperCase();
      if (!termo) {
        showToast("Digite o número do protocolo para consultar.", "warning");
        return;
      }

      const match = STATE.ouvidoria.find(o => o.protocol.toUpperCase() === termo);
      consultaResultBox.classList.remove("hidden");

      if (match) {
        consultaResultBox.innerHTML = `
          <div style="border-left: 4px solid var(--primary); padding-left: 10px;">
            <strong>Protocolo Encontrado: ${match.protocol}</strong><br>
            <span class="badge-lai">${match.category}</span>
            <p class="mt-2"><strong>Obra:</strong> ${match.obraTitle}</p>
            <p><strong>Status:</strong> <span class="ouv-status-tag ${match.status === 'Respondida' ? 'respondida' : 'analise'}">${match.status}</span></p>
            <p><strong>Mensagem:</strong> "${match.message}"</p>
            ${match.response ? `
              <div class="feedback-response-box mt-2">
                <strong>Resposta Técnica:</strong>
                <p>${match.response}</p>
              </div>
            ` : '<p class="text-muted mt-2">Nossa equipe técnica está analisando a manifestação.</p>'}
          </div>
        `;
      } else {
        consultaResultBox.innerHTML = `
          <div style="color: var(--color-parada);">
            <i class="fa-solid fa-circle-xmark"></i> Protocolo <strong>${termo}</strong> não encontrado em nossa base de dados. Verifique a digitação.
          </div>
        `;
      }
    });
  }

  // ==================== INTERAÇÕES DE FILTRO E BUSCA ====================
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      STATE.filters.search = e.target.value;
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("hidden", e.target.value === "");
      }
      renderWorks();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      STATE.filters.search = "";
      clearSearchBtn.classList.add("hidden");
      renderWorks();
    });
  }

  // Status Pills
  document.querySelectorAll(".status-pill-btn").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".status-pill-btn").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      const status = pill.getAttribute("data-status");
      STATE.filters.status = status;
      renderWorks();
    });
  });

  // KPI Cards como Atalho de Filtro
  document.querySelectorAll(".kpi-card.kpi-status").forEach(card => {
    card.addEventListener("click", () => {
      const status = card.getAttribute("data-filter-status");
      STATE.filters.status = status;

      document.querySelectorAll(".status-pill-btn").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-status") === status);
      });

      renderWorks();

      // Rolar suavemente para a seção de obras
      document.getElementById("filtersSection").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Links do Rodapé por status
  document.querySelectorAll(".footer-status-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const status = link.getAttribute("data-status");
      STATE.filters.status = status;

      document.querySelectorAll(".status-pill-btn").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-status") === status);
      });

      renderWorks();
      document.getElementById("filtersSection").scrollIntoView({ behavior: "smooth" });
    });
  });

  // ==================== SELEÇÃO DE MUNICÍPIO ====================
  function setMunicipality(cityId, shouldCenterMap = true) {
    if (typeof MUNICIPIOS_CONFIG === "undefined" || !MUNICIPIOS_CONFIG[cityId]) {
      cityId = "cabo";
    }
    STATE.selectedCity = cityId;
    STATE.filters.city = cityId;
    localStorage.setItem("geoobras_selected_city", cityId);

    const config = MUNICIPIOS_CONFIG[cityId];

    // Atualizar texto do botão do seletor customizado no topo
    const currentNameSpan = document.getElementById("pickerCurrentName");
    if (currentNameSpan && config) {
      currentNameSpan.textContent = config.subtitle || `${config.name} • ${config.secretary}`;
    }

    // Sincronizar os seletores do Header e da Barra de Filtros
    const headerSelect = document.getElementById("headerMunicipioSelect");
    if (headerSelect && headerSelect.value !== cityId) {
      headerSelect.value = cityId;
    }
    const filterSelect = document.getElementById("cityFilter");
    if (filterSelect && filterSelect.value !== cityId) {
      filterSelect.value = cityId;
    }

    // Atualizar estado visual no menu suspenso customizado
    const menuList = document.getElementById("municipioMenuList");
    if (menuList) {
      menuList.querySelectorAll(".municipio-item").forEach(item => {
        const isSel = item.getAttribute("data-id") === cityId;
        item.classList.toggle("is-selected", isSel);
        item.setAttribute("aria-selected", isSel ? "true" : "false");
      });
    }

    // 1. Atualizar Badge e Subtítulo dos KPIs
    const badgeEl = document.getElementById("headerMunicipioBadge");
    if (badgeEl) {
      badgeEl.innerHTML = `<i class="fa-solid fa-landmark"></i> ${config.fullName}`;
    }
    const subTitleEl = document.getElementById("kpiSectionSubtitle");
    if (subTitleEl) {
      subTitleEl.textContent = config.neighborhoodsDesc;
    }

    // 2. Atualizar Link do Portal da Transparência
    const transpLink = document.getElementById("transparencyBadgeLink");
    const transpText = document.getElementById("transparencyBadgeText");
    if (transpLink) {
      transpLink.href = config.transparencyUrl;
      transpLink.title = `Acessar o Portal da Transparência Oficial (${config.name})`;
    }
    if (transpText) {
      transpText.textContent = config.transparencyLabel;
    }
    const navLaiLink = document.getElementById("navLaiTransparencyLink");
    if (navLaiLink && config.transparencyUrl) {
      navLaiLink.href = config.transparencyUrl;
      navLaiLink.title = `Portal da Transparência Oficial - ${config.name}`;
      navLaiLink.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> Portal da Transparência (${config.name})`;
    }

    // 3. Atualizar Website Oficial no Header
    const websiteLink = document.getElementById("linkOfficialWebsiteCabo");
    if (websiteLink) {
      websiteLink.href = config.websiteUrl;
      websiteLink.title = `Website Oficial (${config.name}) [ALT+X]`;
    }

    // 4. Atualizar Seção do Mapa
    const mapTitle = document.getElementById("mapSectionTitle");
    if (mapTitle) {
      mapTitle.textContent = cityId === "todos"
        ? "Canteiros e Intervenções Urbanas em Pernambuco"
        : `Canteiros e Intervenções Urbanas em ${config.name}`;
    }
    const btnResetText = document.getElementById("btnResetMapViewText");
    if (btnResetText) {
      btnResetText.textContent = cityId === "todos" ? "Ver Todo o Estado (PE)" : `Centralizar em ${config.name}`;
    }
    const btnGmapsExt = document.getElementById("btnGmapsExternalAll");
    if (btnGmapsExt) {
      btnGmapsExt.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.gmapsQuery + " obras publicas")}`;
    }

    // Atualizar iframe do Google Maps
    const gmapsIframe = document.getElementById("googleMapsIframe");
    if (gmapsIframe) {
      gmapsIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(config.gmapsQuery)}&t=m&z=${config.zoom}&ie=UTF8&iwloc=&output=embed`;
    }

    // Atualizar Botões de Atalho do Google Maps
    const quickButtonsContainer = document.getElementById("gmapsQuickLocButtons");
    if (quickButtonsContainer && config.quickLocs) {
      quickButtonsContainer.innerHTML = config.quickLocs.map(loc => `
        <button class="btn btn-xs btn-outline btn-gmaps-loc" data-query="${loc.query}">${loc.name}</button>
      `).join("");
    }

    // 5. Atualizar Mapa Leaflet
    if (STATE.map && shouldCenterMap) {
      STATE.map.flyTo(config.center, config.zoom, { duration: 1.2 });
    }

    // 6. Atualizar Seletor de Foco de Obras
    populateFocarObraSelect();

    // 7. Re-renderizar Obras, KPIs, Marcadores e Ouvidoria
    updateKPIs();
    renderWorks();
    renderMapMarkers();
    renderOuvidoriaCards();
  }

  // ==================== DROPDOWN CUSTOMIZADO DE MUNICÍPIO ====================
  function initMunicipioDropdown() {
    const container = document.getElementById("brandMunicipioDropdownContainer");
    const btn = document.getElementById("btnBrandMunicipioDropdown");
    const menu = document.getElementById("brandMunicipioMenu");
    const list = document.getElementById("municipioMenuList");

    if (!btn || !menu || !list) return;

    function renderMenuList() {
      if (typeof MUNICIPIOS_CONFIG === "undefined") return;

      const itemsHtml = Object.values(MUNICIPIOS_CONFIG).map(mun => {
        const isSelected = mun.id === (STATE.selectedCity || "cabo");
        const countObras = STATE.obras ? STATE.obras.filter(o => {
          if (mun.id === "todos") return true;
          const c = (o.location && o.location.city ? o.location.city : "").toLowerCase();
          return c.includes(mun.name.toLowerCase());
        }).length : 0;

        return `
          <div class="municipio-item ${isSelected ? 'is-selected' : ''}" data-id="${mun.id}" role="option" aria-selected="${isSelected}">
            <div class="municipio-item-content">
              <span class="municipio-item-title">
                <i class="fa-solid fa-location-dot"></i> ${mun.name}
              </span>
              <span class="municipio-item-sec">${mun.subtitle.includes('•') ? mun.subtitle.split('•')[1].trim() : mun.secretary}</span>
            </div>
            <span class="municipio-item-badge">${countObras} obras</span>
          </div>
        `;
      }).join("");

      list.innerHTML = itemsHtml;

      // Adicionar listeners nos itens
      list.querySelectorAll(".municipio-item").forEach(item => {
        item.addEventListener("click", (e) => {
          e.stopPropagation();
          const cityId = item.getAttribute("data-id");
          if (cityId) {
            setMunicipality(cityId, true);
            closeMenu();
            showToast(`Município alternado para: ${MUNICIPIOS_CONFIG[cityId].name}`, "success");
          }
        });
      });
    }

    function openMenu() {
      renderMenuList();
      menu.classList.remove("hidden");
      if (container) container.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      menu.classList.add("hidden");
      if (container) container.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = !menu.classList.contains("hidden");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Fechar ao clicar fora
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#brandMunicipioDropdownContainer")) {
        closeMenu();
      }
    });

    // Fechar com ESC
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    });
  }

  // Event Listeners para os Seletores de Município (Header e Barra de Filtros)
  const headerMunicipioSelect = document.getElementById("headerMunicipioSelect");
  if (headerMunicipioSelect) {
    headerMunicipioSelect.addEventListener("change", (e) => {
      setMunicipality(e.target.value, true);
      showToast(`Município alternado para: ${e.target.options[e.target.selectedIndex].text.split('•')[0].trim()}`, "success");
    });
  }

  const cityFilter = document.getElementById("cityFilter");
  if (cityFilter) {
    cityFilter.addEventListener("change", (e) => {
      setMunicipality(e.target.value, true);
      showToast(`Filtrando pelo município: ${e.target.options[e.target.selectedIndex].text}`, "success");
    });
  }

  // Selects de Filtros Avançados
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", (e) => {
      STATE.filters.category = e.target.value;
      renderWorks();
    });
  }

  const typeFilter = document.getElementById("typeFilter");
  if (typeFilter) {
    typeFilter.addEventListener("change", (e) => {
      STATE.filters.type = e.target.value;
      renderWorks();
    });
  }

  const sortFilter = document.getElementById("sortFilter");
  if (sortFilter) {
    sortFilter.addEventListener("change", (e) => {
      STATE.filters.sort = e.target.value;
      renderWorks();
    });
  }

  // Botão Limpar Filtros
  const btnResetFilters = document.getElementById("btnResetFilters");
  const btnEmptyReset = document.getElementById("btnEmptyReset");

  function resetAllFilters() {
    STATE.filters = {
      search: "",
      status: "todos",
      category: "todas",
      type: "todos",
      sort: "budget-desc"
    };

    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
    if (categoryFilter) categoryFilter.value = "todas";
    if (typeFilter) typeFilter.value = "todos";
    if (sortFilter) sortFilter.value = "budget-desc";

    document.querySelectorAll(".status-pill-btn").forEach(p => {
      p.classList.toggle("active", p.getAttribute("data-status") === "todos");
    });

    renderWorks();
    showToast("Filtros redefinidos para o padrão.", "info");
  }

  if (btnResetFilters) btnResetFilters.addEventListener("click", resetAllFilters);
  if (btnEmptyReset) btnEmptyReset.addEventListener("click", resetAllFilters);

  // Alternador de Visão (Cards / Tabela)
  const btnViewCards = document.getElementById("btnViewCards");
  const btnViewTable = document.getElementById("btnViewTable");
  const worksGridContainer = document.getElementById("worksGridContainer");
  const worksTableContainer = document.getElementById("worksTableContainer");

  if (btnViewCards && btnViewTable) {
    btnViewCards.addEventListener("click", () => {
      btnViewCards.classList.add("active");
      btnViewTable.classList.remove("active");
      worksGridContainer.classList.remove("hidden");
      worksTableContainer.classList.add("hidden");
      STATE.activeView = "cards";
    });

    btnViewTable.addEventListener("click", () => {
      btnViewTable.classList.add("active");
      btnViewCards.classList.remove("active");
      worksGridContainer.classList.add("hidden");
      worksTableContainer.classList.remove("hidden");
      STATE.activeView = "table";
    });
  }

  // ==================== BLOCO DE BUSCA INSTITUCIONAL NO BANNER DO CABO ====================
  const caboSearchForm = document.getElementById("caboSearchForm");
  const caboSearchInput = document.getElementById("caboSearchInput");
  const btnCaboSearch = document.getElementById("btnCaboSearch");
  const btnCaboAdvancedSearch = document.getElementById("btnCaboAdvancedSearch");

  function executeSearchQuery(term) {
    STATE.filters.search = term.trim();
    if (searchInput) {
      searchInput.value = term.trim();
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("hidden", term.trim() === "");
      }
    }
    if (caboSearchInput && caboSearchInput.value !== term.trim()) {
      caboSearchInput.value = term.trim();
    }
    renderWorks();
    const filtersSec = document.getElementById("filtersSection");
    if (filtersSec) filtersSec.scrollIntoView({ behavior: "smooth" });
    if (term.trim()) {
      showToast(`Pesquisa realizada por: "${term.trim()}"`, "info");
    }
  }

  if (caboSearchForm) {
    caboSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (caboSearchInput) executeSearchQuery(caboSearchInput.value);
    });
  }

  if (caboSearchInput) {
    caboSearchInput.addEventListener("input", (e) => {
      STATE.filters.search = e.target.value;
      if (searchInput) {
        searchInput.value = e.target.value;
        if (clearSearchBtn) clearSearchBtn.classList.toggle("hidden", e.target.value === "");
      }
      renderWorks();
    });
  }

  // Tags Rápidas de Bairros
  document.querySelectorAll(".hero-quick-tag").forEach(tagBtn => {
    tagBtn.addEventListener("click", () => {
      const tag = tagBtn.getAttribute("data-tag");
      if (caboSearchInput) caboSearchInput.value = tag;
      executeSearchQuery(tag);
    });
  });

  // ==================== MODAL DE BUSCA AVANÇADA ====================
  const modalAdvancedSearch = document.getElementById("modalAdvancedSearch");
  const btnCloseAdvSearchModal = document.getElementById("btnCloseAdvSearchModal");
  const advSearchForm = document.getElementById("advSearchForm");
  const btnResetAdvSearch = document.getElementById("btnResetAdvSearch");

  if (btnCaboAdvancedSearch && modalAdvancedSearch) {
    btnCaboAdvancedSearch.addEventListener("click", () => {
      const advSearchTerm = document.getElementById("advSearchTerm");
      if (advSearchTerm) advSearchTerm.value = STATE.filters.search;
      modalAdvancedSearch.classList.remove("hidden");
    });
  }

  if (btnCloseAdvSearchModal && modalAdvancedSearch) {
    btnCloseAdvSearchModal.addEventListener("click", () => {
      modalAdvancedSearch.classList.add("hidden");
    });
  }

  if (advSearchForm) {
    advSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const term = document.getElementById("advSearchTerm").value.trim();
      const neighborhood = document.getElementById("advSearchNeighborhood").value;
      const status = document.getElementById("advSearchStatus").value;
      const category = document.getElementById("advSearchCategory").value;
      const sort = document.getElementById("advSearchSort").value;

      let combinedSearch = term;
      if (neighborhood !== "todos") {
        combinedSearch = combinedSearch ? `${combinedSearch} ${neighborhood}` : neighborhood;
      }

      STATE.filters.search = combinedSearch;
      STATE.filters.status = status;
      STATE.filters.category = category;
      STATE.filters.sort = sort;

      if (searchInput) searchInput.value = combinedSearch;
      if (caboSearchInput) caboSearchInput.value = combinedSearch;
      if (categoryFilter) categoryFilter.value = category;
      if (sortFilter) sortFilter.value = sort;

      document.querySelectorAll(".status-pill-btn").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-status") === status);
      });

      renderWorks();
      if (modalAdvancedSearch) modalAdvancedSearch.classList.add("hidden");
      document.getElementById("filtersSection").scrollIntoView({ behavior: "smooth" });
      showToast("Filtros avançados aplicados!", "success");
    });
  }

  if (btnResetAdvSearch) {
    btnResetAdvSearch.addEventListener("click", () => {
      resetAllFilters();
      if (advSearchForm) advSearchForm.reset();
      if (caboSearchInput) caboSearchInput.value = "";
      if (modalAdvancedSearch) modalAdvancedSearch.classList.add("hidden");
    });
  }

  // ==================== BARRA SUPERIOR: ATALHOS, MAPA DO SITE E ACESSIBILIDADE (IMAGEM 1) ====================
  const modalKeyboardShortcuts = document.getElementById("modalKeyboardShortcuts");
  const btnShortcutKeys = document.getElementById("btnShortcutKeys");
  const btnCloseShortcutsModal = document.getElementById("btnCloseShortcutsModal");
  const btnOkShortcuts = document.getElementById("btnOkShortcuts");

  function openShortcutsModal() {
    if (modalKeyboardShortcuts) modalKeyboardShortcuts.classList.remove("hidden");
  }

  if (btnShortcutKeys) btnShortcutKeys.addEventListener("click", openShortcutsModal);
  if (btnCloseShortcutsModal) btnCloseShortcutsModal.addEventListener("click", () => modalKeyboardShortcuts.classList.add("hidden"));
  if (btnOkShortcuts) btnOkShortcuts.addEventListener("click", () => modalKeyboardShortcuts.classList.add("hidden"));

  // Mapa do Site
  const modalSitemap = document.getElementById("modalSitemap");
  const btnShortcutSitemap = document.getElementById("btnShortcutSitemap");
  const btnCloseSitemapModal = document.getElementById("btnCloseSitemapModal");
  const btnOkSitemap = document.getElementById("btnOkSitemap");

  function openSitemapModal() {
    if (modalSitemap) modalSitemap.classList.remove("hidden");
  }

  if (btnShortcutSitemap) btnShortcutSitemap.addEventListener("click", openSitemapModal);
  if (btnCloseSitemapModal) btnCloseSitemapModal.addEventListener("click", () => modalSitemap.classList.add("hidden"));
  if (btnOkSitemap) btnOkSitemap.addEventListener("click", () => modalSitemap.classList.add("hidden"));

  document.querySelectorAll(".sitemap-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (modalSitemap) modalSitemap.classList.add("hidden");
    });
  });

  document.querySelectorAll(".sitemap-trigger-estrutura").forEach(link => {
    link.addEventListener("click", () => {
      const tab = link.getAttribute("data-tab");
      if (modalSitemap) modalSitemap.classList.add("hidden");
      openEstruturaModal(tab);
    });
  });

  document.querySelectorAll(".sitemap-trigger-publicacoes").forEach(link => {
    link.addEventListener("click", () => {
      const tab = link.getAttribute("data-tab");
      if (modalSitemap) modalSitemap.classList.add("hidden");
      openPublicacoesModal(tab);
    });
  });

  // Acessibilidade
  const modalAccessibility = document.getElementById("modalAccessibility");
  const btnShortcutAccessibility = document.getElementById("btnShortcutAccessibility");
  const btnCloseAccessibilityModal = document.getElementById("btnCloseAccessibilityModal");
  const btnOkAccessibility = document.getElementById("btnOkAccessibility");
  const btnFontInc = document.getElementById("btnFontInc");
  const btnFontDec = document.getElementById("btnFontDec");
  const btnFontReset = document.getElementById("btnFontReset");
  const btnToggleContrastAccess = document.getElementById("btnToggleContrastAccess");

  const topBtnFontInc = document.getElementById("topBtnFontInc");
  const topBtnFontDec = document.getElementById("topBtnFontDec");
  const topBtnContrast = document.getElementById("topBtnContrast");

  function openAccessibilityModal() {
    if (modalAccessibility) modalAccessibility.classList.remove("hidden");
  }

  if (btnShortcutAccessibility) btnShortcutAccessibility.addEventListener("click", openAccessibilityModal);
  if (btnCloseAccessibilityModal) btnCloseAccessibilityModal.addEventListener("click", () => modalAccessibility.classList.add("hidden"));
  if (btnOkAccessibility) btnOkAccessibility.addEventListener("click", () => modalAccessibility.classList.add("hidden"));

  function applyFontIncrease() {
    document.documentElement.classList.add("font-large");
    document.documentElement.classList.remove("font-small");
    showToast("Tamanho do texto aumentado (+)", "info");
  }

  function applyFontDecrease() {
    document.documentElement.classList.add("font-small");
    document.documentElement.classList.remove("font-large");
    showToast("Tamanho do texto diminuído (-)", "info");
  }

  if (btnFontInc) btnFontInc.addEventListener("click", applyFontIncrease);
  if (topBtnFontInc) topBtnFontInc.addEventListener("click", applyFontIncrease);

  if (btnFontDec) btnFontDec.addEventListener("click", applyFontDecrease);
  if (topBtnFontDec) topBtnFontDec.addEventListener("click", applyFontDecrease);

  if (btnFontReset) {
    btnFontReset.addEventListener("click", () => {
      document.documentElement.classList.remove("font-large", "font-small");
      showToast("Tamanho do texto redefinido para 100%", "info");
    });
  }

  if (btnToggleContrastAccess) {
    btnToggleContrastAccess.addEventListener("click", () => {
      const themeBtn = document.getElementById("themeToggleBtn");
      if (themeBtn) themeBtn.click();
    });
  }

  if (topBtnContrast) {
    topBtnContrast.addEventListener("click", () => {
      const themeBtn = document.getElementById("themeToggleBtn");
      if (themeBtn) themeBtn.click();
    });
  }

  // ==================== NAVEGAÇÃO PRINCIPAL (LAYOUT ORIGINAL DO PRINT) ====================
  const navMainItems = [
    { id: "btnNavHome", target: "heroSection" },
    { id: "btnNavStatus", target: "statusSection" },
    { id: "btnNavDashboard", target: "kpiSection" },
    { id: "btnNavMapa", target: "mapSection" },
    { id: "btnNavOuvidoria", target: "ouvidoriaSection" }
  ];

  navMainItems.forEach(item => {
    const btn = document.getElementById(item.id);
    if (btn) {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const targetEl = document.getElementById(item.target);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
      });
    }
  });

  // Navegação pelos links com data-nav-target nos dropdowns
  document.querySelectorAll("[data-nav-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-nav-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ==================== MODAL DE ESTRUTURA INSTITUCIONAL (DINÂMICO) ====================
  const modalEstrutura = document.getElementById("modalEstrutura");
  const btnCloseEstruturaModal = document.getElementById("btnCloseEstruturaModal");
  const btnOkEstrutura = document.getElementById("btnOkEstrutura");

  function openEstruturaModal(tabKey = "gabinete") {
    if (!modalEstrutura) return;
    renderEstruturaModalContent();
    modalEstrutura.classList.remove("hidden");
    const targetTabId = tabKey === "seobp" ? "tabSeobp"
      : tabKey === "infra" ? "tabInfra"
      : tabKey === "planejamento" ? "tabPlanejamento"
      : tabKey === "organograma" ? "tabOrganograma"
      : "tabGabinete";

    modalEstrutura.querySelectorAll(".modal-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab-content") === targetTabId);
    });
    modalEstrutura.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === targetTabId);
    });
  }

  function renderEstruturaModalContent() {
    if (!modalEstrutura) return;
    const organoPane = document.getElementById("tabOrganograma");
    if (organoPane) {
      // Coletar todos os engenheiros e fiscais das 70 obras
      const engineersMap = new Map();
      (STATE.obras || []).forEach(o => {
        if (o.contract && o.contract.supervisor) {
          const sup = o.contract.supervisor;
          const entity = o.contract.entity || "Secretaria Municipal";
          const city = (o.location && o.location.city) ? o.location.city.replace(" - PE", "") : "Pernambuco";
          if (!engineersMap.has(sup)) {
            engineersMap.set(sup, { entity, city, countObras: 1, examples: [o.id] });
          } else {
            const item = engineersMap.get(sup);
            item.countObras++;
            if (item.examples.length < 3) item.examples.push(o.id);
          }
        }
      });

      let engineersHtml = `
        <div style="margin-bottom: 1rem;">
          <h4><i class="fa-solid fa-id-badge"></i> Corpo Técnico de Engenharia & Fiscais de Contratos</h4>
          <p class="text-muted" style="font-size: 0.85rem;">Profissionais legalmente habilitados junto ao CREA-PE responsáveis pela fiscalização, medição e aceitação das obras públicas cadastradas.</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;">
      `;

      engineersMap.forEach((val, name) => {
        engineersHtml += `
          <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            <div style="font-weight: 700; color: var(--color-primary); font-size: 0.88rem; display: flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-hard-hat" style="color: #facc15;"></i> ${name}
            </div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 4px;">
              <i class="fa-solid fa-building"></i> ${val.entity}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 0.75rem;">
              <span style="background: rgba(0,39,118,0.08); padding: 2px 6px; border-radius: 4px; font-weight: 600;">${val.city}</span>
              <span style="color: #16a34a; font-weight: 700;"><i class="fa-solid fa-clipboard-check"></i> ${val.countObras} ${val.countObras === 1 ? 'obra fiscalizada' : 'obras fiscalizadas'}</span>
            </div>
          </div>
        `;
      });
      engineersHtml += `</div>`;
      organoPane.innerHTML = engineersHtml;
    }
  }

  document.querySelectorAll("[data-inst-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-inst-modal");
      openEstruturaModal(tab);
    });
  });

  if (btnCloseEstruturaModal) btnCloseEstruturaModal.addEventListener("click", () => modalEstrutura.classList.add("hidden"));
  if (btnOkEstrutura) btnOkEstrutura.addEventListener("click", () => modalEstrutura.classList.add("hidden"));

  if (modalEstrutura) {
    modalEstrutura.querySelectorAll(".modal-tab-btn").forEach(tabBtn => {
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const tabContentId = tabBtn.getAttribute("data-tab-content");
        modalEstrutura.querySelectorAll(".modal-tab-btn").forEach(b => b.classList.remove("active"));
        tabBtn.classList.add("active");
        modalEstrutura.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
        const targetPane = document.getElementById(tabContentId);
        if (targetPane) targetPane.classList.add("active");
      });
    });
  }

  // ==================== MODAL DE PUBLICAÇÕES OFICIAIS & EDITAIS (DINÂMICO) ====================
  const modalPublicacoes = document.getElementById("modalPublicacoes");
  const btnClosePubModal = document.getElementById("btnClosePubModal");
  const btnOkPublicacoes = document.getElementById("btnOkPublicacoes");

  function openPublicacoesModal(tabKey = "editais") {
    if (!modalPublicacoes) return;
    renderPublicacoesModalContent();
    modalPublicacoes.classList.remove("hidden");
    const targetTabId = tabKey === "relatorios" ? "tabRelatorios"
      : tabKey === "legislacao" ? "tabLegislacao"
      : "tabEditais";

    modalPublicacoes.querySelectorAll(".modal-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab-pub") === targetTabId);
    });
    modalPublicacoes.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === targetTabId);
    });
  }

  function renderPublicacoesModalContent() {
    if (!modalPublicacoes) return;

    // ABA 1: EDITAIS & LICITAÇÕES DAS 70 OBRAS
    const editaisPane = document.getElementById("tabEditais");
    if (editaisPane) {
      const allDocs = [];
      (STATE.obras || []).forEach(o => {
        const city = (o.location && o.location.city) ? o.location.city.replace(" - PE", "") : "PE";
        if (o.documents && o.documents.length > 0) {
          o.documents.forEach(doc => {
            if (doc.name.toLowerCase().includes("edital") || doc.name.toLowerCase().includes("termo") || doc.name.toLowerCase().includes("contrato") || doc.name.toLowerCase().includes("convênio")) {
              allDocs.push({
                docName: doc.name,
                docSize: doc.size || "3.5 MB",
                docDate: doc.date || "2024-01-01",
                obraTitle: o.title,
                obraId: o.id,
                entity: o.contract ? o.contract.entity : "Órgão Municipal",
                contractor: o.contract ? o.contract.contractor : "Em licitação",
                budget: o.budget ? o.budget.estimated : 0,
                city: city,
                transparencyUrl: (o.contract && o.contract.transparencyUrl) || "https://transparencia.cabo.pe.gov.br"
              });
            }
          });
        }
      });

      let editaisHtml = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 0.75rem;">
          <div>
            <h4><i class="fa-solid fa-file-contract"></i> Editais de Licitação, Contratos & Termos Homologados</h4>
            <p class="text-muted" style="font-size: 0.82rem; margin: 0;">Total de <strong>${allDocs.length} editais públicos</strong> auditados e integrados às obras de Pernambuco.</p>
          </div>
          <input type="text" id="inputFilterEditais" placeholder="Filtrar edital ou cidade..." style="padding: 6px 12px; font-size: 0.82rem; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-card); color: var(--text-primary); max-width: 240px;">
        </div>
        <div style="display: flex; gap: 8px; margin-bottom: 1rem; flex-wrap: wrap;">
          <a href="obras.csv" download="obras_pernambuco_completo.csv" class="btn btn-xs btn-outline" style="border-color: #10b981; color: #10b981; text-decoration: none; font-weight: 600;">
            <i class="fa-solid fa-file-csv"></i> Baixar Coleta Paginada Completa (obras.csv • 323 obras)
          </a>
          <a href="obras.json" download="obras_pernambuco_completo.json" class="btn btn-xs btn-outline" style="border-color: #3b82f6; color: #3b82f6; text-decoration: none; font-weight: 600;">
            <i class="fa-solid fa-code"></i> Baixar JSON Estruturado (obras.json)
          </a>
        </div>
        <div class="docs-list" id="listEditaisDinamica" style="max-height: 440px; overflow-y: auto; padding-right: 4px;">
      `;

      allDocs.forEach(d => {
        editaisHtml += `
          <div class="doc-item item-edital-row" data-search="${d.docName.toLowerCase()} ${d.city.toLowerCase()} ${d.obraTitle.toLowerCase()}">
            <div class="doc-info">
              <i class="fa-solid fa-file-pdf doc-icon" style="color: #ef4444; font-size: 1.5rem;"></i>
              <div>
                <strong style="color: var(--color-primary);">${d.docName}</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">
                  <span style="background: rgba(0,39,118,0.08); padding: 1px 6px; border-radius: 4px; font-weight: 700; color: #002776;">${d.city}</span> • 
                  <strong>${d.obraId}</strong>: ${d.obraTitle}
                </p>
                <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 3px;">
                  Contratada: ${d.contractor} • Orçamento: ${formatMoney(d.budget)} • Tamanho: ${d.docSize}
                </div>
              </div>
            </div>
            <div style="display: flex; gap: 6px; align-items: center;">
              <button type="button" class="btn btn-sm btn-outline btn-download-doc" data-doc="${d.docName}">
                <i class="fa-solid fa-download"></i> Baixar PDF
              </button>
              <a href="${d.transparencyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary" title="Ver no Portal da Transparência">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Fonte
              </a>
            </div>
          </div>
        `;
      });
      editaisHtml += `</div>`;
      editaisPane.innerHTML = editaisHtml;

      // Event listener para filtrar editais em tempo real
      const inputFilter = document.getElementById("inputFilterEditais");
      if (inputFilter) {
        inputFilter.addEventListener("input", (e) => {
          const q = e.target.value.toLowerCase().trim();
          document.querySelectorAll(".item-edital-row").forEach(row => {
            const s = row.getAttribute("data-search") || "";
            row.style.display = (!q || s.includes(q)) ? "flex" : "none";
          });
        });
      }
    }

    // ABA 2: BOLETINS DE MEDIÇÃO & RELATÓRIOS FÍSICO-FINANCEIROS
    const relatoriosPane = document.getElementById("tabRelatorios");
    if (relatoriosPane) {
      const allMedicoes = [];
      (STATE.obras || []).forEach(o => {
        const city = (o.location && o.location.city) ? o.location.city.replace(" - PE", "") : "PE";
        if (o.documents && o.documents.length > 0) {
          o.documents.forEach(doc => {
            if (doc.name.toLowerCase().includes("medição") || doc.name.toLowerCase().includes("laudo") || doc.name.toLowerCase().includes("fiscalização") || doc.name.toLowerCase().includes("relatório") || doc.name.toLowerCase().includes("ajustamento") || doc.name.toLowerCase().includes("recebimento")) {
              allMedicoes.push({
                docName: doc.name,
                docSize: doc.size || "4.1 MB",
                docDate: doc.date || "2026-06-01",
                obraTitle: o.title,
                obraId: o.id,
                supervisor: o.contract ? o.contract.supervisor : "Fiscal de Engenharia",
                physicalPercent: o.progress ? o.progress.physicalPercent : 0,
                spent: o.budget ? o.budget.spent : 0,
                city: city
              });
            }
          });
        }
      });

      let relatoriosHtml = `
        <div style="margin-bottom: 1rem;">
          <h4><i class="fa-solid fa-chart-column"></i> Relatórios Técnicos de Medição Físico-Financeira</h4>
          <p class="text-muted" style="font-size: 0.82rem; margin: 0;">Atestados técnicos periódicos emitidos pelos engenheiros fiscais para liberação de parcelas financeiras e auditoria do TCE-PE.</p>
        </div>
        <div class="docs-list" style="max-height: 440px; overflow-y: auto; padding-right: 4px;">
      `;

      allMedicoes.forEach(m => {
        relatoriosHtml += `
          <div class="doc-item">
            <div class="doc-info">
              <i class="fa-solid fa-file-excel doc-icon" style="color: #16a34a; font-size: 1.5rem;"></i>
              <div>
                <strong style="color: var(--color-primary);">${m.docName}</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">
                  <span style="background: rgba(0,39,118,0.08); padding: 1px 6px; border-radius: 4px; font-weight: 700; color: #002776;">${m.city}</span> • 
                  <strong>${m.obraId}</strong>: ${m.obraTitle}
                </p>
                <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 3px;">
                  Fiscal: ${m.supervisor} • Execução Atestada: <strong>${m.physicalPercent}%</strong> • Liquidado: ${formatMoney(m.spent)} • Data: ${formatDateBR(m.docDate)}
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-outline btn-download-doc" data-doc="${m.docName}">
              <i class="fa-solid fa-download"></i> Baixar Relatório
            </button>
          </div>
        `;
      });
      relatoriosHtml += `</div>`;
      relatoriosPane.innerHTML = relatoriosHtml;
    }

    // ABA 3: LEGISLAÇÃO E DIRETRIZES PÚBLICAS
    const legPane = document.getElementById("tabLegislacao");
    if (legPane) {
      legPane.innerHTML = `
        <div style="margin-bottom: 1rem;">
          <h4><i class="fa-solid fa-scale-balanced"></i> Legislação, Decretos e Normas de Transparência de Obras</h4>
          <p class="text-muted" style="font-size: 0.82rem;">Normas federais, estaduais e municipais aplicadas às contratações públicas e ao controle social.</p>
        </div>
        <div class="docs-list" style="max-height: 440px; overflow-y: auto;">
          <div class="doc-item">
            <div class="doc-info">
              <i class="fa-solid fa-gavel doc-icon" style="color: #2563eb; font-size: 1.5rem;"></i>
              <div>
                <strong>Lei Federal nº 14.133/2021 (Nova Lei de Licitações e Contratos Administrativos)</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">Regulamenta todas as licitações de obras e serviços de engenharia no Brasil, com publicação obrigatória no PNCP.</p>
              </div>
            </div>
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
              <i class="fa-solid fa-external-link"></i> Ver Lei
            </a>
          </div>

          <div class="doc-item">
            <div class="doc-info">
              <i class="fa-solid fa-book-open-reader doc-icon" style="color: #059669; font-size: 1.5rem;"></i>
              <div>
                <strong>Lei Federal nº 12.527/2011 (Lei de Acesso à Informação - LAI)</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">Garante o direito constitucional à obtenção de certidões, medições e contratos de interesse coletivo.</p>
              </div>
            </div>
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
              <i class="fa-solid fa-external-link"></i> Ver Lei
            </a>
          </div>

          <div class="doc-item">
            <div class="doc-info">
              <i class="fa-solid fa-building-columns doc-icon" style="color: #d97706; font-size: 1.5rem;"></i>
              <div>
                <strong>Instrução Normativa TCE-PE (Tribunal de Contas de Pernambuco - TomeConta)</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">Fixa procedimentos de fiscalização concomitante e prestação de contas de investimentos de infraestrutura em PE.</p>
              </div>
            </div>
            <a href="https://tomeconta.tce.pe.gov.br" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Acessar TCE-PE
            </a>
          </div>

          <div class="doc-item">
            <div class="doc-info">
              <i class="fa-solid fa-network-wired doc-icon" style="color: #7c3aed; font-size: 1.5rem;"></i>
              <div>
                <strong>PNCP - Portal Nacional de Contratações Públicas</strong>
                <p class="text-muted" style="margin: 2px 0 0; font-size: 0.78rem;">Base de dados federal centralizada com todos os editais, contratos e aditivos dos municípios de Pernambuco.</p>
              </div>
            </div>
            <a href="https://www.gov.br/pncp/pt-br" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Acessar PNCP
            </a>
          </div>
        </div>
      `;
    }
  }

  document.querySelectorAll("[data-pub-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-pub-modal");
      openPublicacoesModal(tab);
    });
  });

  if (btnClosePubModal) btnClosePubModal.addEventListener("click", () => modalPublicacoes.classList.add("hidden"));
  if (btnOkPublicacoes) btnOkPublicacoes.addEventListener("click", () => modalPublicacoes.classList.add("hidden"));

  if (modalPublicacoes) {
    modalPublicacoes.querySelectorAll(".modal-tab-btn").forEach(tabBtn => {
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const tabPubId = tabBtn.getAttribute("data-tab-pub");
        modalPublicacoes.querySelectorAll(".modal-tab-btn").forEach(b => b.classList.remove("active"));
        tabBtn.classList.add("active");
        modalPublicacoes.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
        const targetPane = document.getElementById(tabPubId);
        if (targetPane) targetPane.classList.add("active");
      });
    });
  }

  // Clique na Logo Oficial (Retornar ao Início) - Não interfere no seletor de municípios
  const brandLogo = document.getElementById("brandLogo");
  if (brandLogo) {
    brandLogo.style.cursor = "pointer";
    brandLogo.addEventListener("click", (e) => {
      if (e.target.closest("#brandMunicipioDropdownContainer")) {
        return;
      }
      document.querySelectorAll(".cabo-nav-btn, .nav-btn").forEach(b => b.classList.remove("active"));
      const btnInicio = document.getElementById("btnCaboInicio") || document.getElementById("btnNavHome");
      if (btnInicio) btnInicio.classList.add("active");
      const hero = document.getElementById("heroSection");
      if (hero) hero.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ==================== CONTROLES DE ACESSIBILIDADE E NAVEGAÇÃO DO CABO ====================
  const btnContrastNormal = document.getElementById("btnContrastNormal");
  const btnContrastDark = document.getElementById("btnContrastDark");
  const btnTopFontDec = document.getElementById("btnTopFontDec");
  const btnTopFontReset = document.getElementById("btnTopFontReset");
  const btnTopFontInc = document.getElementById("btnTopFontInc");
  const btnCmsLock = document.getElementById("btnCmsLock");
  const btnFloatingAudioWidget = document.getElementById("btnFloatingAudioWidget");

  if (btnContrastNormal) {
    btnContrastNormal.addEventListener("click", () => {
      document.body.className = "theme-light";
      localStorage.setItem("geoobras_theme", "theme-light");
      updateThemeIcon("theme-light");
      showToast("Contraste padrão ativado", "info");
    });
  }

  if (btnContrastDark) {
    btnContrastDark.addEventListener("click", () => {
      document.body.className = "theme-dark";
      localStorage.setItem("geoobras_theme", "theme-dark");
      updateThemeIcon("theme-dark");
      showToast("Alto contraste escuro ativado", "info");
    });
  }

  if (btnTopFontDec) btnTopFontDec.addEventListener("click", applyFontDecrease);
  if (btnTopFontInc) btnTopFontInc.addEventListener("click", applyFontIncrease);
  if (btnTopFontReset) {
    btnTopFontReset.addEventListener("click", () => {
      document.documentElement.classList.remove("font-large", "font-small");
      showToast("Tamanho do texto redefinido para 100%", "info");
    });
  }

  if (btnCmsLock) {
    btnCmsLock.addEventListener("click", () => {
      if (!STATE.isGestorAuth) {
        openGestorLoginModal();
      } else {
        if (cmsToggle) {
          cmsToggle.checked = !STATE.isCmsMode;
          cmsToggle.dispatchEvent(new Event("change"));
        }
      }
    });
  }

  if (btnFloatingAudioWidget) {
    btnFloatingAudioWidget.addEventListener("click", () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance("Portal da Transparência da Prefeitura Municipal do Cabo de Santo Agostinho. Monitoramento oficial de obras e investimentos públicos.");
        msg.lang = 'pt-BR';
        msg.rate = 1.0;
        window.speechSynthesis.speak(msg);
        showToast("Leitor de voz: reproduzindo áudio institucional", "info");
      } else {
        showToast("Acessibilidade de áudio ativada.", "info");
      }
    });
  }

  // Navegação do Cabo (Início, Gestor, Nova Obra, Fale Conosco)
  const btnCaboInicio = document.getElementById("btnCaboInicio");
  if (btnCaboInicio) {
    btnCaboInicio.addEventListener("click", () => {
      document.querySelectorAll(".cabo-nav-btn").forEach(b => b.classList.remove("active"));
      btnCaboInicio.classList.add("active");
      const hero = document.getElementById("heroSection");
      if (hero) hero.scrollIntoView({ behavior: "smooth" });
    });
  }

  const btnMenuAtivarGestor = document.getElementById("btnMenuAtivarGestor");
  if (btnMenuAtivarGestor) {
    btnMenuAtivarGestor.addEventListener("click", () => {
      if (!STATE.isGestorAuth) {
        openGestorLoginModal();
      } else {
        if (!STATE.isCmsMode && cmsToggle) {
          cmsToggle.checked = true;
          cmsToggle.dispatchEvent(new Event("change"));
        }
        const adminBar = document.getElementById("adminBar");
        if (adminBar) adminBar.scrollIntoView({ behavior: "smooth" });
        showToast("Gestor SEOBP ativo: " + (STATE.gestorUser?.email || "gestor@seobp.pe.gov.br"), "info");
      }
    });
  }

  const btnMenuNovaObra = document.getElementById("btnMenuNovaObra");
  if (btnMenuNovaObra) {
    btnMenuNovaObra.addEventListener("click", () => {
      if (!STATE.isGestorAuth) {
        openGestorLoginModal();
        showToast("Faça login como Gestor para cadastrar novas obras.", "warning");
      } else {
        openCmsModal(null);
      }
    });
  }

  const btnCaboFaleConosco = document.getElementById("btnCaboFaleConosco");
  if (btnCaboFaleConosco) {
    btnCaboFaleConosco.addEventListener("click", () => {
      const ouvSec = document.getElementById("ouvidoriaSection");
      if (ouvSec) ouvSec.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ==================== LISTENER GLOBAL DE TECLAS DE ATALHO ====================
  window.addEventListener("keydown", (e) => {
    const isEditing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);

    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay:not(.hidden)").forEach(modal => {
        modal.classList.add("hidden");
      });
      return;
    }

    if (e.altKey && (e.key === "c" || e.key === "C")) {
      e.preventDefault();
      openShortcutsModal();
      return;
    }

    if (e.shiftKey && !e.altKey && !e.ctrlKey && (e.key === "W" || e.key === "w") && !isEditing) {
      e.preventDefault();
      openSitemapModal();
      return;
    }

    if (e.altKey && e.key === "5") {
      e.preventDefault();
      openAccessibilityModal();
      return;
    }

    if (e.altKey && (e.key === "x" || e.key === "X")) {
      e.preventDefault();
      window.open("https://cabo.pe.gov.br", "_blank");
      return;
    }

    if (e.altKey && e.key === "1") {
      e.preventDefault();
      const hero = document.getElementById("heroSection");
      if (hero) hero.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      const homeBtn = document.getElementById("btnNavHome");
      if (homeBtn) homeBtn.classList.add("active");
      return;
    }

    if (e.altKey && e.key === "2") {
      e.preventDefault();
      const sInput = document.getElementById("caboSearchInput") || document.getElementById("searchInput");
      if (sInput) {
        sInput.focus();
        sInput.select();
      }
      return;
    }

    if (e.altKey && e.key === "3") {
      e.preventDefault();
      const mapSec = document.getElementById("mapSection");
      if (mapSec) mapSec.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      const mapBtn = document.getElementById("btnNavMapa");
      if (mapBtn) mapBtn.classList.add("active");
      return;
    }

    if (e.altKey && e.key === "4") {
      e.preventDefault();
      const ouvSec = document.getElementById("ouvidoriaSection");
      if (ouvSec) ouvSec.scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      const ouvBtn = document.getElementById("btnNavOuvidoria");
      if (ouvBtn) ouvBtn.classList.add("active");
      return;
    }
  });

  // Fechar modais ao clicar no overlay escuro
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.add("hidden");
      }
    });
  });

  // Interação dos 4 Cards da Seção Split (Etapas & Status)
  document.querySelectorAll(".plannar-status-item").forEach(item => {
    item.addEventListener("click", () => {
      const status = item.getAttribute("data-filter-status");
      if (!status) return;

      STATE.filters.status = status;
      document.querySelectorAll(".status-pill-btn").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-status") === status);
      });
      renderWorks();
      document.getElementById("filtersSection").scrollIntoView({ behavior: "smooth" });
      showToast(`Filtro aplicado: ${getStatusLabel(status)}`, "info");
    });
  });

  const btnVerTodasObras = document.getElementById("btnVerTodasObras");
  if (btnVerTodasObras) {
    btnVerTodasObras.addEventListener("click", () => {
      resetAllFilters();
      document.getElementById("filtersSection").scrollIntoView({ behavior: "smooth" });
    });
  }

  // ==================== EXPORTAÇÃO E IMPRESSÃO DE RELATÓRIO ====================
  const btnExportData = document.getElementById("btnExportData");
  const footerExportData = document.getElementById("footerExportData");
  const btnPrintReport = document.getElementById("btnPrintReport");

  function exportOpenDataJson() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(STATE.obras, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `obras_pe_dados_abertos_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Arquivo JSON de dados abertos baixado com sucesso!", "success");
  }

  if (btnExportData) btnExportData.addEventListener("click", exportOpenDataJson);
  if (footerExportData) footerExportData.addEventListener("click", exportOpenDataJson);

  if (btnPrintReport) {
    btnPrintReport.addEventListener("click", () => {
      window.print();
    });
  }

  // ==================== INICIALIZAÇÃO GERAL ====================

  // ==================== INTERAÇÃO DE DROPDOWNS: ABRIR APENAS AO CLICAR NA SETA ====================
  const dropdownToggleButtons = document.querySelectorAll(".cabo-nav-item.has-dropdown .dropdown-toggle");

  dropdownToggleButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const currentItem = btn.closest(".cabo-nav-item");
      const wasOpen = currentItem.classList.contains("is-open");

      // Fecha todos os dropdowns abertos
      document.querySelectorAll(".cabo-nav-item.has-dropdown").forEach(item => {
        item.classList.remove("is-open");
        const toggle = item.querySelector(".dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });

      // Se não estava aberto, abre este clicado
      if (!wasOpen) {
        currentItem.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Fechar dropdowns ao clicar fora de qualquer item do menu
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".cabo-nav-item.has-dropdown")) {
      document.querySelectorAll(".cabo-nav-item.has-dropdown.is-open").forEach(item => {
        item.classList.remove("is-open");
        const toggle = item.querySelector(".dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    }
  });

  // Fechar dropdown ao selecionar uma opção interna
  document.querySelectorAll(".cabo-dropdown-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".cabo-nav-item.has-dropdown.is-open").forEach(item => {
        item.classList.remove("is-open");
        const toggle = item.querySelector(".dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    });
  });

  // Fechar dropdowns ao pressionar Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".cabo-nav-item.has-dropdown.is-open").forEach(item => {
        item.classList.remove("is-open");
        const toggle = item.querySelector(".dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    }
  });


  // ==================== MÓDULO DE AUTENTICAÇÃO DO GESTOR SEOBP ====================
  const modalLoginGestor = document.getElementById("modalLoginGestor");
  const formLoginGestor = document.getElementById("formLoginGestor");
  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const loginRememberMe = document.getElementById("loginRememberMe");
  const btnCloseLoginGestor = document.getElementById("btnCloseLoginGestor");
  const btnLoginPwdToggle = document.getElementById("btnLoginPwdToggle");
  const iconLoginPwd = document.getElementById("iconLoginPwd");
  const btnForgotPwd = document.getElementById("btnForgotPwd");
  const btnQuickDemoLogin = document.getElementById("btnQuickDemoLogin");
  const loginAlertError = document.getElementById("loginAlertError");
  const loginAlertMsg = document.getElementById("loginAlertMsg");
  const btnLogoutGestor = document.getElementById("btnLogoutGestor");
  const btnMenuLogoutGestor = document.getElementById("btnMenuLogoutGestor");
  const menuItemLogoutGestor = document.getElementById("menuItemLogoutGestor");
  const iconMenuGestor = document.getElementById("iconMenuGestor");
  const textMenuGestor = document.getElementById("textMenuGestor");
  const adminUserEmail = document.getElementById("adminUserEmail");

  function openGestorLoginModal() {
    if (!modalLoginGestor) return;
    if (loginAlertError) loginAlertError.classList.add("hidden");
    modalLoginGestor.classList.remove("hidden");
    if (loginEmail) {
      if (!loginEmail.value) {
        loginEmail.value = "gestor@seobp.pe.gov.br";
      }
      setTimeout(() => {
        if (loginPassword && !loginPassword.value) {
          loginPassword.focus();
        } else {
          loginEmail.focus();
        }
      }, 100);
    }
  }

  function closeGestorLoginModal() {
    if (!modalLoginGestor) return;
    modalLoginGestor.classList.add("hidden");
    if (!STATE.isGestorAuth && cmsToggle) {
      cmsToggle.checked = false;
    }
  }

  function updateGestorAuthUI(isActive) {
    const btnNavNovaManifestacao = document.getElementById("btnNavNovaManifestacao");
    const btnNovaObra = document.getElementById("btnNovaObra");

    if (isActive && STATE.isGestorAuth) {
      if (modeLabelText) modeLabelText.textContent = "Gestor";
      if (modeToggleWrapper) modeToggleWrapper.classList.add("active-admin");
      if (cmsToggle) cmsToggle.checked = true;
      if (adminBar) adminBar.classList.remove("hidden");
      if (adminUserEmail) adminUserEmail.textContent = STATE.gestorUser?.email || "gestor@seobp.pe.gov.br";
      if (menuItemLogoutGestor) menuItemLogoutGestor.classList.remove("hidden");
      if (iconMenuGestor) iconMenuGestor.className = "fa-solid fa-shield-halved";
      if (textMenuGestor) textMenuGestor.textContent = "Painel do Gestor (Conectado)";
      if (btnNavNovaManifestacao) btnNavNovaManifestacao.classList.add("hidden");
      if (btnNovaObra) btnNovaObra.classList.remove("hidden");
      if (btnCmsLock) {
        btnCmsLock.classList.add("logged-in");
        btnCmsLock.title = "Gestor Conectado: " + (STATE.gestorUser?.email || "gestor@seobp.pe.gov.br");
      }
    } else {
      if (modeLabelText) modeLabelText.textContent = "Cidadão";
      if (modeToggleWrapper) modeToggleWrapper.classList.remove("active-admin");
      if (cmsToggle) cmsToggle.checked = false;
      if (adminBar) adminBar.classList.add("hidden");
      if (menuItemLogoutGestor) menuItemLogoutGestor.classList.add("hidden");
      if (iconMenuGestor) iconMenuGestor.className = "fa-solid fa-lock";
      if (textMenuGestor) textMenuGestor.textContent = "Painel do Gestor SEOBP";
      if (btnNavNovaManifestacao) btnNavNovaManifestacao.classList.remove("hidden");
      if (btnNovaObra) btnNovaObra.classList.add("hidden");
      if (btnCmsLock) {
        btnCmsLock.classList.remove("logged-in");
        btnCmsLock.title = "Acesso Restrito do Gestor SEOBP";
      }
    }
  }

  function logoutGestor() {
    STATE.isGestorAuth = false;
    STATE.gestorUser = null;
    STATE.isCmsMode = false;
    localStorage.removeItem("geoobras_gestor_auth");
    sessionStorage.removeItem("geoobras_gestor_auth");
    updateGestorAuthUI(false);
    renderWorks();
    showToast("Sessão do gestor encerrada. Modo Cidadão ativado.", "info");
  }

  function initGestorAuth() {
    try {
      const stored = localStorage.getItem("geoobras_gestor_auth") || sessionStorage.getItem("geoobras_gestor_auth");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.email) {
          STATE.isGestorAuth = true;
          STATE.gestorUser = parsed;
          STATE.isCmsMode = true;
          updateGestorAuthUI(true);
        }
      }
    } catch (err) {
      console.warn("Falha ao recuperar sessão do gestor:", err);
    }
  }

  if (formLoginGestor) {
    formLoginGestor.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (loginEmail ? loginEmail.value : "").trim();
      const pwd = (loginPassword ? loginPassword.value : "").trim();

      if (!email || !pwd) {
        if (loginAlertError) {
          loginAlertMsg.textContent = "Por favor, preencha o e-mail e a senha.";
          loginAlertError.classList.remove("hidden");
        }
        return;
      }

      if (pwd.length < 4) {
        if (loginAlertError) {
          loginAlertMsg.textContent = "A senha deve ter no mínimo 4 caracteres.";
          loginAlertError.classList.remove("hidden");
        }
        return;
      }

      // Login autorizado
      STATE.isGestorAuth = true;
      STATE.gestorUser = {
        email: email,
        name: "Gestor Técnico SEOBP",
        role: "Fiscal de Obras e Engenharia",
        loginTime: new Date().toISOString()
      };
      STATE.isCmsMode = true;

      const remember = loginRememberMe && loginRememberMe.checked;
      if (remember) {
        localStorage.setItem("geoobras_gestor_auth", JSON.stringify(STATE.gestorUser));
      } else {
        sessionStorage.setItem("geoobras_gestor_auth", JSON.stringify(STATE.gestorUser));
      }

      closeGestorLoginModal();
      updateGestorAuthUI(true);
      renderWorks();
      showToast("Bem-vindo, Gestor SEOBP (" + email + ")! Painel liberado.", "success");
    });
  }

  if (btnCloseLoginGestor) {
    btnCloseLoginGestor.addEventListener("click", () => {
      closeGestorLoginModal();
    });
  }

  if (modalLoginGestor) {
    modalLoginGestor.addEventListener("click", (e) => {
      if (e.target === modalLoginGestor) {
        closeGestorLoginModal();
      }
    });
  }

  if (btnLoginPwdToggle) {
    btnLoginPwdToggle.addEventListener("click", () => {
      if (!loginPassword) return;
      const isPwd = loginPassword.type === "password";
      loginPassword.type = isPwd ? "text" : "password";
      if (iconLoginPwd) {
        iconLoginPwd.className = isPwd ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
      }
    });
  }

  if (btnForgotPwd) {
    btnForgotPwd.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Suporte Técnico SEOBP:\n\nA redefinição de acesso para engenheiros e fiscais deve ser solicitada à Gerência de TI da SEOBP pelo canal: seobp@cabo.pe.gov.br ou WhatsApp: (81) 3524-5544.");
    });
  }

  if (btnQuickDemoLogin) {
    btnQuickDemoLogin.addEventListener("click", () => {
      if (loginEmail) loginEmail.value = "gestor@seobp.pe.gov.br";
      if (loginPassword) loginPassword.value = "seobp2026";
      if (loginAlertError) loginAlertError.classList.add("hidden");
      showToast("Credenciais oficiais de teste preenchidas!", "info");
    });
  }

  if (btnLogoutGestor) {
    btnLogoutGestor.addEventListener("click", () => {
      logoutGestor();
    });
  }

  if (btnMenuLogoutGestor) {
    btnMenuLogoutGestor.addEventListener("click", () => {
      logoutGestor();
    });
  }

  initData();
  initGestorAuth();
  initMap();
  initMunicipioDropdown();
  setMunicipality(STATE.selectedCity || "todos", false);
  updateKPIs();
  renderWorks();
  renderOuvidoriaCards();

  // ── Carrega dados do coletor paginado (obras.json) em background ──
  // Converte os registros do schema do coletor para o schema do portal
  function _coletorToObra(r, idx) {
    const mun = (r.municipio || "").toLowerCase();
    const cityKey = mun.includes("cabo") ? "cabo"
      : mun.includes("jaboat") ? "jaboatao"
      : mun.includes("olinda") ? "olinda"
      : mun.includes("recife") ? "recife"
      : mun.includes("caruaru") ? "caruaru"
      : mun.includes("petrolina") ? "petrolina"
      : mun.includes("paulista") ? "paulista"
      : "recife";

    const statusRaw = (r.status_obra || "").toLowerCase();
    const status = statusRaw.includes("conclu") ? "concluida"
      : statusRaw.includes("paral") || statusRaw.includes("parada") ? "parada"
      : "andamento";

    const val = parseFloat(r.valor_previsto) || 0;
    const spent = parseFloat(r.valor_investido) || 0;
    const pct = val > 0 ? Math.min(99, Math.round((spent / val) * 100)) : 50;

    // Coordenadas padrão por município (obras sem geo ficam no centro)
    const coords = {
      cabo:      { lat: -8.2833, lng: -35.0333 },
      jaboatao:  { lat: -8.1764, lng: -35.0153 },
      olinda:    { lat: -7.9960, lng: -34.8511 },
      recife:    { lat: -8.0578, lng: -34.8829 },
      caruaru:   { lat: -8.2760, lng: -35.9753 },
      petrolina: { lat: -9.3985, lng: -40.5003 },
      paulista:  { lat: -7.9389, lng: -34.8731 },
    };
    const c = coords[cityKey] || coords.recife;
    // Pequena dispersão aleatória determinística para não empilhar pontos
    const jitter = 0.008;
    const seed = idx % 100;
    const lat = c.lat + (((seed * 7 + 13) % 17) / 17 - 0.5) * jitter * 2;
    const lng = c.lng + (((seed * 11 + 5) % 19) / 19 - 0.5) * jitter * 2;

    return {
      id: r.codigo_obra || `COLETOR-${idx}`,
      title: r.titulo_obra || "Obra sem título",
      type: "Pública",
      category: "Infraestrutura",
      status,
      description: r.titulo_obra || "",
      location: {
        address: r.localizacao || r.municipio,
        neighborhood: r.municipio,
        city: `${r.municipio} - PE`,
        lat: parseFloat(lat.toFixed(5)),
        lng: parseFloat(lng.toFixed(5)),
      },
      budget: { estimated: val, spent, finalCost: status === "concluida" ? spent : null },
      schedule: { plannedStart: null, plannedEnd: null, actualStart: null, actualEnd: null, inaugurationDate: null },
      contract: {
        entity: r.orgao_gestor || "Órgão Público",
        contractor: r.empresa_contratada || "A definir",
        contractNumber: r.numero_contrato || "",
        supervisor: null,
      },
      progress: { physicalPercent: pct, plannedPercent: pct, financialPercent: pct },
      impact: "",
      stoppageDetails: null,
      photos: [],
      documents: r.fonte_oficial
        ? [{ name: "Fonte Oficial (Portal)", size: "—", date: "", url: r.fonte_oficial }]
        : [],
      timeline: [],
      _fromColetor: true,
      _portalOrigem: r.portal_origem || "Portal Externo",
      cityKey,
    };
  }

  fetch("obras.json?v=" + DATA_VERSION)
    .then(res => res.ok ? res.json() : Promise.reject(res.status))
    .then(coletorData => {
      if (!Array.isArray(coletorData) || coletorData.length === 0) return;

      // IDs já presentes (evita duplicar obras do mock-data)
      const existingIds = new Set((STATE.obras || []).map(o => o.id));
      const existingTitles = new Set((STATE.obras || []).map(o => (o.title || "").trim().toLowerCase()));

      let added = 0;
      coletorData.forEach((r, idx) => {
        const titulo = (r.titulo_obra || "").trim();
        if (!titulo || titulo.length < 5) return;
        // Converte e verifica duplicata por título
        const obra = _coletorToObra(r, idx);
        if (existingIds.has(obra.id)) return;
        if (existingTitles.has(titulo.toLowerCase())) return;
        existingIds.add(obra.id);
        existingTitles.add(titulo.toLowerCase());
        STATE.obras.push(obra);
        added++;
      });

      if (added > 0) {
        console.log(`[Coletor] +${added} obras carregadas de obras.json (total: ${STATE.obras.length})`);
        saveObrasToStorage();
        updateKPIs();
        renderWorks();
        // Atualiza marcadores no mapa
        if (typeof addMarkersToMap === "function") addMarkersToMap(STATE.obras);
      }
    })
    .catch(err => console.warn("[Coletor] obras.json não disponível:", err));

});
