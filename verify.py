txt = open('mock-data.js', encoding='utf-8').read()
count = txt.count('REC-COMPAZ-')
print('COMPAZ entries in mock-data.js:', count)

import re
v = open('app.js', encoding='utf-8').read()
m = re.search(r'DATA_VERSION = "([^"]+)"', v)
print('DATA_VERSION:', m.group(1) if m else 'NOT FOUND')

v2 = open('index.html', encoding='utf-8').read()
m2 = re.search(r'app\.js\?v=(\d+)', v2)
print('index.html app.js version:', m2.group(1) if m2 else 'NOT FOUND')

# Verify COMPAZ titles
titles = re.findall(r'title: "([^"]*COMPAZ[^"]*)"', txt)
print('\nCOMPAZ titles found:')
for t in titles:
    print(' -', t)
