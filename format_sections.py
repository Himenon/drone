import glob
import re

files = sorted(glob.glob('src/components/sections/Section*.tsx'))

for f in files:
    with open(f, 'r') as file:
        content = file.read()
    
    def process_description(match):
        h3_title = match.group(1)
        p_content = match.group(2)
        
        # Split sentences by '。'
        sentences = [s.strip() for s in p_content.split('。') if s.strip()]
        new_p = ""
        for s in sentences:
            new_p += f"            <p>{s}。</p>\n"
            
        return f"<h3>{h3_title}</h3>\n{new_p.rstrip()}"
        
    content = re.sub(r'<h3>(練習内容[^<]*)</h3>\s*<p>(.*?)</p>', process_description, content, flags=re.DOTALL)
    
    def process_test(match):
        p_content = match.group(1)
        
        strong_match = re.search(r'(.*?)(<strong>.*?</strong>)(.*)', p_content, flags=re.DOTALL)
        if strong_match:
            method = strong_match.group(1).strip()
            criteria = strong_match.group(2).strip() + strong_match.group(3).strip()
            
            res = f"<h3>テスト方法</h3>\n            <p>{method}</p>\n            <h3>合格基準</h3>\n            <p>{criteria}</p>"
        else:
            res = f"<h3>テスト方法・合格基準</h3>\n            <p>{p_content.strip()}</p>"
            
        return res
        
    content = re.sub(r'<h3>テスト方法・合格基準</h3>\s*<p>(.*?)</p>', process_test, content, flags=re.DOTALL)
    
    with open(f, 'w') as file:
        file.write(content)

print("Formatted all sections.")
