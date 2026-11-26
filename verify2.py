txt = open('mock-data.js', encoding='utf-8').read()

import re

# Find all entries with COMPAZ in id
ids = re.findall(r'id: "([^"]*)"', txt)
compaz_ids = [i for i in ids if 'COMPAZ' in i.upper()]
print('COMPAZ IDs:', compaz_ids)

# Find the full block of first COMPAZ
idx = txt.find('REC-COMPAZ-001')
if idx >= 0:
    print('\nContext around REC-COMPAZ-001:')
    print(txt[max(0,idx-50):idx+200])
else:
    print('REC-COMPAZ-001 NOT FOUND in mock-data.js')

# Check if the COMPAZ block is inside DEFAULT_OBRAS array
obras_start = txt.find('const DEFAULT_OBRAS = [')
ouvidoria_start = txt.find('const DEFAULT_OUVIDORIA = [')
compaz_pos = txt.find('REC-COMPAZ-001')
print(f'\nDEFAULT_OBRAS starts at: {obras_start}')
print(f'COMPAZ-001 found at: {compaz_pos}')
print(f'DEFAULT_OUVIDORIA starts at: {ouvidoria_start}')
print(f'Is COMPAZ inside DEFAULT_OBRAS? {obras_start < compaz_pos < ouvidoria_start}')
