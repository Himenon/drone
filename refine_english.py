import glob
import re

files = sorted(glob.glob('src/components/**/*.tsx', recursive=True))

replacements = [
    (" (Spiral / Circle with Altitude Change)", ""),
    (" (Gimbal Operation)", ""),
    ("1m x 1m", "1m × 1m"),
    (" (ATTIモード飛行)", ""),
    ("ATTIモード等", "アッティモード等"),
    ("ATTIモード", "アッティモード"),
    ("GPS", "衛星測位システム"),
]

for f in files:
    if 'Glossary' in f:
        continue
    with open(f, 'r') as file:
        content = file.read()
        
    for old, new in replacements:
        content = content.replace(old, new)
        
    with open(f, 'w') as file:
        file.write(content)

print("Refined English removals.")
