import glob
import re

files = sorted(glob.glob('src/components/**/*.tsx', recursive=True))

for f in files:
    if 'Glossary' in f:
        continue
    with open(f, 'r') as file:
        content = file.read()
    
    texts = re.findall(r'>([^<>]*[A-Za-z][^<>]*)<', content)
    for t in texts:
        t = t.strip()
        if t and not t.startswith('{') and not t.endswith('}'):
            print(f"{f}: {t}")

