import re

txt = open('mock-data.js', encoding='utf-8').read()

# Pegar todos os IDs e títulos das obras
obras = re.findall(r'id:\s*"([^"]+)".*?title:\s*"([^"]+)"', txt, re.DOTALL)
print('Total obras encontradas:', len(obras))

print('\nTodas as obras:')
for oid, title in obras:
    print(f'  [{oid}] {title[:80]}')
