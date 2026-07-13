import glob
import re

files = sorted(glob.glob('src/components/**/*.tsx', recursive=True))

for f in files:
    if 'Glossary' in f:
        continue
        
    with open(f, 'r') as file:
        content = file.read()
        
    # Remove English translations in h2 headings like " (Takeoff, Landing & Hovering)"
    # Pattern: <h2>N. Some Japanese (English Words)</h2>
    # Be careful not to remove Japanese inside parenthesis like (ATTI) or (垂直).
    # We can just explicitly list the ones we see:
    
    replacements = [
        (" (Takeoff, Landing & Hovering)", ""),
        (" (Square Flight)", ""),
        (" (Figure 8 Flight)", ""),
        (" (Nose-in Circle)", ""),
        (" (Pirouette Hovering)", ""),
        (" (ATTI)", ""),  # Wait, ATTI is standard terminology? But ATTI is English letters. Maybe leave "異常事態における飛行" only? Or keep "異常事態における飛行 (ATTIモード)"? The user said "英語表記を使わないようにしてください". So just "異常事態における飛行". But ATTI is often used. Let's see what user prefers. We'll change it to just "異常事態における飛行".
        (" (ATTI)", ""),
        (" (Four-Point Square)", ""),
        (" (Vertical Circle)", ""),
        (" (Circle with Altitude Change / Spiral)", ""),
        (" (Sense of Distance)", ""),
        (" (Linear Movement)", ""),
        (" (Diagonal Movement)", ""),
        (" (Pirouette with Altitude Change)", ""),
        (" (Gimbal Operation / Aerial Basics)", ""),
        (" (Tracking)", ""),
        (" (Manual Auto-Flight)", ""),
        (" (Ground)", ""), # in Section 08 Ground
        ("Takeoff, Landing & Hovering", ""),
    ]
    
    for old, new in replacements:
        content = content.replace(old, new)
        
    # We also have ATTI in Checklist. "異常事態における飛行 (ATTI)" -> "異常事態における飛行"
    content = content.replace("異常事態における飛行 (ATTI)", "異常事態における飛行")
    
    with open(f, 'w') as file:
        file.write(content)

print("English removed.")
