import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# 1. Add defs
defs_replacement = """        <defs>
          <g id="operator">
            <circle cx="0" cy="-12" r="6" fill="#475569" />
            <path d="M -8 -2 Q 0 -8 8 -2 L 6 10 L -6 10 Z" fill="#475569" />
            <rect x="-10" y="2" width="20" height="5" fill="#cbd5e1" rx="2" />
            <text x="0" y="22" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">操縦者</text>
          </g>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">"""
content = content.replace('        <defs>\n          <marker id="arrow"', defs_replacement)

# 2. Add <use> to each SVG based on the section index
# Find all <svg viewBox="..."> blocks
sections = re.split(r'(<svg viewBox="[^"]*" className="svg-diagram">)', content)

# There should be 16 SVGs. 
# index 0 is before the first SVG.
# index 1 is the 1st SVG tag.
# index 2 is the inside of 1st SVG.
# index 3 is 2nd SVG tag, etc.

# Positions for operator: (x, y)
positions = [
    (100, 180), # 1. Hovering (viewBox 200 200)
    (150, 185), # 2. Square (viewBox 300 200)
    (125, 145), # 3. Figure 8 (viewBox 250 150) -> wait, there is text at 145, maybe x=25, y=100? or x=125, y=145 is fine if we tweak it. Let's put at x=125, y=145 (text is at 145, so it overlaps. Let's adjust figure 8 viewbox)
    (100, 180), # 4. Nose-in (viewBox 200 200)
    (100, 180), # 5. Pirouette (viewBox 200 200)
    (150, 140), # 6. ATTI (viewBox 300 150) -> text at 120, let's put at 150, 140
    (100, 180), # 7. 4-point (viewBox 200 200)
    (100, 180), # 8. Vertical Circle (viewBox 200 200)
    (100, 180), # 9. Spiral (viewBox 200 200)
    (100, 180), # 10. Sense of Distance (viewBox 200 200)
    (150, 180), # 11. Linear (viewBox 300 200)
    (150, 180), # 12. Diagonal (viewBox 300 200)
    (100, 180), # 13. Pirouette Alt (viewBox 200 200)
    (100, 180), # 14. Gimbal (viewBox 200 200)
    (100, 180), # 15. Tracking (viewBox 200 200)
    (100, 180), # 16. Auto (viewBox 200 200)
]

new_content = sections[0]
svg_idx = 0
for i in range(1, len(sections), 2):
    svg_tag = sections[i]
    inner = sections[i+1]
    
    # modify viewBox if needed
    if svg_idx == 1: # Square 300 200
        pass
    elif svg_idx == 2: # Fig 8 250 150 -> 250 170
        svg_tag = svg_tag.replace('250 150', '250 170')
        positions[svg_idx] = (125, 160)
    elif svg_idx == 5: # ATTI 300 150 -> 300 170
        svg_tag = svg_tag.replace('300 150', '300 170')
        positions[svg_idx] = (150, 160)
        
    x, y = positions[svg_idx]
    use_tag = f'\n              <use href="#operator" x="{x}" y="{y}" />\n'
    
    # insert use_tag right before </svg>
    parts = inner.rsplit('</svg>', 1)
    if len(parts) == 2:
        inner = parts[0] + use_tag + '            </svg>' + parts[1]
    
    new_content += svg_tag + inner
    svg_idx += 1

with open('src/App.tsx', 'w') as f:
    f.write(new_content)

print(f"Processed {svg_idx} SVGs.")
