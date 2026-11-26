import re

txt = open('mock-data.js', encoding='utf-8').read()
matches = re.findall(r'title:\s*"([^"]+)"', txt)
print('Total obras no mock-data.js:', len(matches))
print('\nObras com PARQUE / COMPAZ / PAZ:')
found = [m for m in matches if any(k in m.upper() for k in ['PAZ', 'COMPAZ', 'PARQUE'])]
for m in found:
    print(' -', m)
if not found:
    print('  (nenhuma encontrada)')

print('\nObras de Recife no mock-data.js:')
recife = [m for m in matches if 'RECIFE' in m.upper() or 'REC-' in m.upper()]
for m in recife[:20]:
    print(' -', m)
