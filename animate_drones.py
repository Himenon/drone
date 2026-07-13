import glob
import re

def write_file(path, content):
    with open(path, 'w') as f:
        f.write(content)

# Section01
with open('src/components/sections/Section01.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="100" />',
                  '''<g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="4s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section01.tsx', c)

# Section02 Square Flight
# Path goes from (20,150) -> (20,50) -> (280,50) -> (280,150) -> (20,150)
with open('src/components/sections/Section02.tsx', 'r') as f:
    c = f.read()
    # Remove the 4 static drones
    c = re.sub(r'<use href="#drone" x="(20|280)" y="(50|150)" />\n\s*', '', c)
    # Add an invisible path and an animated drone
    c = c.replace('</svg>',
                  '''  <path id="sq_path" d="M 20 150 L 20 50 L 280 50 L 280 150 Z" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="0">
                  <mpath href="#sq_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section02.tsx', c)

# Section03 Figure 8
with open('src/components/sections/Section03.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="125" y="75" transform="rotate(45 125 75)" />', '')
    c = c.replace('</svg>',
                  '''  <path id="fig8_path" d="M 125 75 A 50 50 0 1 0 125 74.9 A 50 50 0 1 1 125 75.1" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(90)" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#fig8_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section03.tsx', c)

# Section04 Nose-in circle
with open('src/components/sections/Section04.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="160" y="100" transform="rotate(-90 160 100)" />', '')
    c = c.replace('</svg>',
                  '''  <path id="nosein_path" d="M 160 100 A 60 60 0 1 0 160 100.1" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(180)" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#nosein_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section04.tsx', c)

# Section05 Pirouette
with open('src/components/sections/Section05.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="100" />',
                  '''<g transform="translate(100 100)">
                <use href="#drone" x="0" y="0" />
                <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="3s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section05.tsx', c)

# Section06 ATTI
with open('src/components/sections/Section06.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="60" y="55" />',
                  '''<g>
                <use href="#drone" x="60" y="55" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 180,0; 0,0" dur="6s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section06.tsx', c)

# Section07 Four-point square
# Rotate 90 deg at each corner.
with open('src/components/sections/Section07.tsx', 'r') as f:
    c = f.read()
    c = re.sub(r'<use href="#drone"[^>]*/>\n\s*', '', c)
    c = c.replace('</svg>',
                  '''  <g transform="translate(50 150)">
                <use href="#drone" x="0" y="0" />
                <animateTransform attributeName="transform" type="translate" 
                  values="0,0; 0,-100; 100,-100; 100,0; 0,0" 
                  keyTimes="0; 0.25; 0.5; 0.75; 1" dur="8s" repeatCount="indefinite" additive="sum" />
                <animateTransform attributeName="transform" type="rotate" 
                  values="0; 0; 90; 90; 180; 180; 270; 270; 360; 360" 
                  keyTimes="0; 0.2; 0.25; 0.45; 0.5; 0.7; 0.75; 0.95; 1; 1" dur="8s" repeatCount="indefinite" additive="sum" />
              </g>
            </svg>''')
    write_file('src/components/sections/Section07.tsx', c)

print("Animations added for 1-7")
