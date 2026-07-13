import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# 1. Update Operator Icon
old_operator = """          <g id="operator">
            <circle cx="0" cy="-12" r="6" fill="#475569" />
            <path d="M -8 -2 Q 0 -8 8 -2 L 6 10 L -6 10 Z" fill="#475569" />
            <rect x="-10" y="2" width="20" height="5" fill="#cbd5e1" rx="2" />
            <text x="0" y="22" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">操縦者</text>
          </g>"""
          
new_operator = """          <g id="operator">
            <circle cx="0" cy="-2" r="6" fill="#1e293b" />
            <text x="0" y="14" textAnchor="middle" fontSize="12" fill="#1e293b" fontWeight="bold">操縦者</text>
          </g>"""
content = content.replace(old_operator, new_operator)

# 2. Update Colors for better contrast
# #ef4444 (red-500) -> #dc2626 (red-600)
content = content.replace('#ef4444', '#dc2626')
# #f97316 (orange-500) -> #c2410c (orange-700)
content = content.replace('#f97316', '#c2410c')
# #10b981 (emerald-500) -> #059669 (emerald-600)
content = content.replace('#10b981', '#059669')
# #3b82f6 (blue-500) -> #2563eb (blue-600) 
content = content.replace('#3b82f6', '#2563eb')

# 3. Update Font Size
content = content.replace('fontSize="10"', 'fontSize="12" fontWeight="bold"')

# 4. Adjust positions to avoid cutting off
# Hovering: 200 200
content = content.replace('<use href="#operator" x="100" y="180" />', '<use href="#operator" x="100" y="175" />')
# Square: 300 200
content = content.replace('<use href="#operator" x="150" y="185" />', '<use href="#operator" x="150" y="180" />')
# Fig 8: 250 170
content = content.replace('<use href="#operator" x="125" y="160" />', '<use href="#operator" x="125" y="150" />')
# ATTI: 300 170
content = content.replace('<use href="#operator" x="150" y="160" />', '<use href="#operator" x="150" y="150" />')
# Linear: 300 200
content = content.replace('<use href="#operator" x="150" y="180" />', '<use href="#operator" x="150" y="175" />')

with open('src/App.tsx', 'w') as f:
    f.write(content)

print("Updates applied.")
