import glob
import re

def repl(match):
    cx = match.group(1)
    cy = match.group(2)
    # By default, nose up (0 deg)
    rot = ""
    # Hardcode rotation for Four-Point Square (Section07) based on coordinates
    if cx == "50" and cy == "50":
        pass # A to B: nose right. Actually it's rotating. Let's just put rotate(90 50 50)
    elif cx == "150" and cy == "50":
        pass # B to C: nose down (180)
    elif cx == "150" and cy == "150":
        pass # C to D: nose left (-90)
    elif cx == "50" and cy == "150":
        pass # D to A: nose up (0)

    # Let's handle Section07 explicitly in the main loop to be safe, 
    # but for now, we just replace <circle ... r="4" fill="#2563eb" /> with <use href="#drone" x="cx" y="cy" />
    return f'<use href="#drone" x="{cx}" y="{cy}" />'

files = sorted(glob.glob('src/components/sections/Section*.tsx'))

for f in files:
    with open(f, 'r') as file:
        content = file.read()
        
    # Replace all simple drone circles
    content = re.sub(r'<circle[^>]*cx="([0-9]+)"[^>]*cy="([0-9]+)"[^>]*fill="#2563eb"[^>]*/>', repl, content)
    
    # Specific Section Tweaks
    if 'Section07' in f:
        # Four-Point Square: Nose points to next point
        content = content.replace('<use href="#drone" x="50" y="50" />', '<use href="#drone" x="50" y="50" transform="rotate(90 50 50)" />')
        content = content.replace('<use href="#drone" x="150" y="50" />', '<use href="#drone" x="150" y="50" transform="rotate(180 150 50)" />')
        content = content.replace('<use href="#drone" x="150" y="150" />', '<use href="#drone" x="150" y="150" transform="rotate(-90 150 150)" />')
        # 50, 150 is 0 deg so no transform needed
        
    if 'Section04' in f:
        # Nose in circle - add drone
        if 'href="#drone"' not in content:
            content = content.replace('<circle cx="100" cy="100" r="5" fill="#c2410c" />', 
                                      '<circle cx="100" cy="100" r="5" fill="#c2410c" />\n              <use href="#drone" x="160" y="100" transform="rotate(-90 160 100)" />')
                                      
    if 'Section03' in f:
        # Figure 8 - nose along path
        content = content.replace('<use href="#drone" x="125" y="75" />', '<use href="#drone" x="125" y="75" transform="rotate(45 125 75)" />')

    if 'Section06' in f:
        # ATTI - add drone at A
        if 'href="#drone"' not in content:
            content = content.replace('<circle cx="60" cy="55" r="4" fill="#c2410c" />',
                                      '<circle cx="60" cy="55" r="4" fill="#c2410c" />\n              <use href="#drone" x="60" y="55" />')

    if 'Section08' in f:
        # Vertical circle - add drone
        if 'href="#drone"' not in content:
            content = content.replace('<line x1="100" y1="140" x2="100" y2="60"',
                                      '<use href="#drone" x="140" y="100" />\n              <line x1="100" y1="140" x2="100" y2="60"')

    if 'Section09' in f:
        # Spiral - add drone
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="180" y="100" transform="rotate(-90 180 100)" />\n            </svg>')
                                      
    if 'Section10' in f:
        # Distance - add drone
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="100" y="100" />\n            </svg>')
                                      
    if 'Section12' in f:
        # Diagonal
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="50" y="150" />\n            </svg>')
                                      
    if 'Section13' in f:
        # Pirouette altitude
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="100" y="140" />\n            </svg>')
                                      
    if 'Section14' in f:
        # Gimbal
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="150" y="50" transform="rotate(-45 150 50)" />\n            </svg>')

    if 'Section15' in f:
        # Tracking
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="40" y="150" transform="rotate(45 40 150)" />\n            </svg>')
                                      
    if 'Section16' in f:
        # Auto-flight
        if 'href="#drone"' not in content:
            content = content.replace('</svg>',
                                      '  <use href="#drone" x="100" y="130" />\n            </svg>')

    with open(f, 'w') as file:
        file.write(content)

print("Drones injected.")
