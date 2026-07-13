import glob

files = sorted(glob.glob('src/components/sections/Section*.tsx'))

for f in files:
    with open(f, 'r') as file:
        content = file.read()
    
    # Ensure there is an operator.
    if '<use href="#operator"' not in content:
        print(f"Missing operator in {f}")
        content = content.replace('</svg>', '  <use href="#operator" x="100" y="185" />\n            </svg>')
        
    with open(f, 'w') as file:
        file.write(content)

print("Checked all sections.")
