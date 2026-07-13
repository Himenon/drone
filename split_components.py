import re
import os

with open('src/App.tsx', 'r') as f:
    content = f.read()

os.makedirs('src/components/sections', exist_ok=True)

# Extract Checklist
checklist_match = re.search(r'<section className="checklist-section page-break">(.*?)</section>', content, flags=re.DOTALL)
if checklist_match:
    checklist_content = checklist_match.group(1)
    with open('src/components/Checklist.tsx', 'w') as f:
        f.write(f'''import React from 'react';\n\nexport const Checklist: React.FC = () => {{\n  return (\n    <section className="checklist-section page-break">\n      {checklist_content}\n    </section>\n  );\n}};\n''')

# Extract OperatorDefs
defs_match = re.search(r'{/\* Required for SVG markers \*/}.*?(<svg width="0" height="0".*?</svg>)', content, flags=re.DOTALL)
if defs_match:
    defs_content = defs_match.group(1)
    with open('src/components/OperatorDefs.tsx', 'w') as f:
        f.write(f'''import React from 'react';\n\nexport const OperatorDefs: React.FC = () => {{\n  return (\n    {defs_content}\n  );\n}};\n''')

# Extract practice sections
practice_sections = re.findall(r'<section className="practice-section page-break">\s*<h2>(\d+)\.\s*(.*?)</h2>(.*?)</section>', content, flags=re.DOTALL)

section_imports = []
section_components = []

for i, (num, title, inner) in enumerate(practice_sections):
    idx = int(num)
    comp_name = f'Section{idx:02d}'
    
    # Fix any obviously broken SVGs here. We'll fix them manually later, but for now just extract.
    
    file_content = f'''import React from 'react';\n\nexport const {comp_name}: React.FC = () => {{\n  return (\n    <section className="practice-section page-break">\n      <h2>{num}. {title}</h2>{inner}\n    </section>\n  );\n}};\n'''
    with open(f'src/components/sections/{comp_name}.tsx', 'w') as f:
        f.write(file_content)
    
    section_imports.append(f"import {{ {comp_name} }} from './components/sections/{comp_name}';")
    section_components.append(f"      <{comp_name} />")

# Re-write App.tsx
app_tsx = f'''import './index.css';
import {{ Checklist }} from './components/Checklist';
import {{ OperatorDefs }} from './components/OperatorDefs';
{chr(10).join(section_imports)}

function App() {{
  return (
    <div className="book-container">
      <header className="book-header">
        <h1>無人航空機 操縦練習テキスト</h1>
        <p className="subtitle">二等無人航空機操縦士 実地試験・基礎練習対応</p>
      </header>

      <Checklist />

{chr(10).join(section_components)}

      <footer className="book-footer page-break">
        <h3>引用・参考資料</h3>
        <ul>
          <li>国土交通省: <a href="https://www.mlit.go.jp/" target="_blank" rel="noreferrer">無人航空機操縦士実地試験実施基準 および 実施細則</a></li>
          <li>JSBプロフェッショナルドローンスクール: <a href="https://pro-drone.jp/practice-menu/" target="_blank" rel="noreferrer">ドローンの練習メニュー</a></li>
        </ul>
        <p className="note">※本テキストは試験対策の参考用です。実際の試験距離や基準は、受験前に必ず最新の実施細則をご確認ください。</p>
      </footer>
      
      <OperatorDefs />
    </div>
  );
}}

export default App;
'''

with open('src/App.tsx', 'w') as f:
    f.write(app_tsx)

print(f"Extracted {len(practice_sections)} practice sections.")
