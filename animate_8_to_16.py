import glob
import re

def write_file(path, content):
    with open(path, 'w') as f:
        f.write(content)

# Fix Section03 Figure 8 path
with open('src/components/sections/Section03.tsx', 'r') as f:
    c = f.read()
    c = c.replace('d="M 125 75 A 50 50 0 1 0 125 74.9 A 50 50 0 1 1 125 75.1"',
                  'd="M 125 75 A 50 50 0 0 0 25 75 A 50 50 0 0 0 125 75 A 50 50 0 0 1 225 75 A 50 50 0 0 1 125 75"')
    write_file('src/components/sections/Section03.tsx', c)

# Section08 Vertical Circle
with open('src/components/sections/Section08.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="140" y="100" />', '')
    c = c.replace('</svg>',
                  '''  <path id="vert_path" d="M 140 100 A 40 40 0 0 0 60 100 A 40 40 0 0 0 140 100" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="0">
                  <mpath href="#vert_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section08.tsx', c)

# Section09 Spiral (Circle with Altitude)
with open('src/components/sections/Section09.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="180" y="100" transform="rotate(-90 180 100)" />', '')
    c = c.replace('</svg>',
                  '''  <path id="spiral_path" d="M 100 150 C 180 150, 180 50, 100 50 C 30 50, 30 130, 100 130 C 150 130, 150 70, 100 70" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(90)" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#spiral_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section09.tsx', c)

# Section10 Sense of Distance
with open('src/components/sections/Section10.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="100" />',
                  '''<g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-60; 0,0" dur="5s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section10.tsx', c)

# Section11 Linear Movement
with open('src/components/sections/Section11.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="100" />',
                  '''<g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 60,0; 0,0; -40,0; 0,0" dur="8s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section11.tsx', c)

# Section12 Diagonal
with open('src/components/sections/Section12.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="50" y="150" />',
                  '''<g>
                <use href="#drone" x="50" y="150" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 90,-90; 0,0" dur="6s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section12.tsx', c)

# Section13 Pirouette Alt
with open('src/components/sections/Section13.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="140" />', '')
    c = c.replace('</svg>',
                  '''  <path id="piro_alt" d="M 100 140 C 60 130, 140 110, 100 100 C 60 90, 140 70, 100 60" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#piro_alt" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section13.tsx', c)

# Section14 Gimbal
with open('src/components/sections/Section14.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="150" y="50" transform="rotate(-45 150 50)" />',
                  '''<g>
                <use href="#drone" x="100" y="100" transform="rotate(-45 100 100)" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 50,-50; 0,0" dur="6s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section14.tsx', c)

# Section15 Tracking
with open('src/components/sections/Section15.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="40" y="150" transform="rotate(45 40 150)" />', '')
    c = c.replace('</svg>',
                  '''  <path id="track_path" d="M 40 150 C 80 130, 120 170, 160 150" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(90)" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#track_path" />
                </animateMotion>
              </g>
            </svg>''')
    write_file('src/components/sections/Section15.tsx', c)

# Section16 Auto flight
with open('src/components/sections/Section16.tsx', 'r') as f:
    c = f.read()
    c = c.replace('<use href="#drone" x="100" y="130" />',
                  '''<g>
                <use href="#drone" x="100" y="130" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-90; 0,0" dur="5s" repeatCount="indefinite" />
              </g>''')
    write_file('src/components/sections/Section16.tsx', c)

print("Animations added for 8-16")
