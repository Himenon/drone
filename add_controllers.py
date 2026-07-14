import glob
import re

sections_data = {
    "Section01": {
        "text": "【上昇・下降】左スティックを上下に操作します。ホバリング時は両スティックから指を離すか、中央に保持します。",
        "arrows": '<path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section02": {
        "text": "【前後・左右移動】右スティックを前後左右に操作します。機首は常に一定方向（前）に向けたままです。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section03": {
        "text": "【前進＋旋回】右スティックで前進（上）させながら、同時に左スティックを左右に倒してラダー（旋回）を当て、カーブを描きます。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section04": {
        "text": "【横移動＋旋回】右スティックで左右（エルロン）に移動しながら、中心を向き続けるように左スティックでラダー（旋回）を当て続けます。",
        "arrows": '<path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section05": {
        "text": "【旋回のみ】左スティックを左右にのみ倒します。他の操作が混ざらないように注意します。",
        "arrows": '<path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section06": {
        "text": "【風への対抗】風で流される方向と逆方向に右スティック（前後左右）を細かく打ち、位置を維持します。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section07": {
        "text": "【前進・停止・旋回】右スティック（前）で進み、停止後に左スティック（左右）で90度旋回します。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section08": {
        "text": "【上昇/下降＋横移動】左スティック（上下）と右スティック（左右）を同時に操作し、垂直な円を描きます。",
        "arrows": '<path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section09": {
        "text": "【4舵の複合操作】右スティック（前進）、左スティック（旋回＋上昇/下降）をすべて同時に滑らかに操作します。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section10": {
        "text": "【前進・後進のみ】右スティックを上下に操作します。遠近感が掴みにくいため、慎重なスロットル管理が必要です。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section11": {
        "text": "【直進のみ】右スティックを目的の方向（前後左右いずれか）に一定量倒し続けます。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section12": {
        "text": "【斜め移動】右スティックを斜め（前＋左など）に倒し、そのまま角度をキープします。",
        "arrows": '<path d="M 15 0 L 5 -10 M 10 -10 L 5 -10 L 5 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 0 L 55 -10 M 50 -10 L 55 -10 L 55 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 30 L 5 40 M 10 40 L 5 40 L 5 35" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 30 L 55 40 M 50 40 L 55 40 L 55 35" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section13": {
        "text": "【旋回＋上昇/下降】左スティックを斜めに倒す（上昇＋旋回、または下降＋旋回）だけの操作です。",
        "arrows": '<path d="M -45 0 L -55 -10 M -50 -10 L -55 -10 L -55 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 0 L -5 -10 M -10 -10 L -5 -10 L -5 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 30 L -55 40 M -50 40 L -55 40 L -55 35" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 30 L -5 40 M -10 40 L -5 40 L -5 35" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section14": {
        "text": "【ジンバルチルト】送信機左上のジンバルダイヤルを人差し指で回し、カメラの上下角（チルト）を操作します。",
        "arrows": '<text x="-65" y="-55" fontSize="10" fill="#ef4444" fontWeight="bold">ダイヤル操作</text>'
    },
    "Section15": {
        "text": "【横移動＋前後＋旋回】被写体に合わせて右スティックで位置を微調整し、左スティックでカメラを向け続けます。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section16": {
        "text": "【一定の前進】右スティックを前方に一定量だけ倒し続け、カクつきのない移動を維持します。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" />'
    },
    "Section17": {
        "text": "【4舵の同時制御】右スティック（前後左右の移動）、左スティック（旋回と高度変化）のすべてを同時に行います。",
        "arrows": '<path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />'
    }
}

files = sorted(glob.glob('src/components/sections/Section*.tsx'))

for f in files:
    match = re.search(r'Section(\d+)', f)
    if not match:
        continue
    sec_key = f"Section{match.group(1)}"
    if sec_key not in sections_data:
        continue
        
    data = sections_data[sec_key]
    
    with open(f, 'r') as file:
        content = file.read()
        
    # Check if we already inserted
    if "操作方法（モード2）" in content:
        continue
        
    # We want to insert it inside `<div className="description">`, just before `<h3>テスト方法</h3>`
    insert_str = f'''          <h3>操作方法（モード2）</h3>
          <p>{data["text"]}</p>
          <div className="controller-diagram" style={{{{ textAlign: "center", margin: "1rem 0" }}}}>
            <svg viewBox="-80 -60 160 120" style={{{{ width: "160px", height: "120px", maxWidth: "100%" }}}}>
              <use href="#rc-n3" x="0" y="0" />
              {data["arrows"]}
            </svg>
          </div>
          <h3>テスト方法</h3>'''
          
    content = content.replace('<h3>テスト方法</h3>', insert_str)
    
    with open(f, 'w') as file:
        file.write(content)

print("Controllers added to all sections.")
