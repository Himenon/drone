import React from "react";

export const Section15: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>15. 追跡</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容（空撮向け）</h3>
          <p>
            歩行者や自転車などの動く被写体に速度を合わせ、一定の距離と画角を保ったまま追従します。
          </p>
          <p>
            自動追跡機能を使わず、手動で滑らかな追跡（前後・左右）を行うことで、自然でダイナミックな映像表現を身につけます。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【横移動＋前後＋旋回】被写体に合わせて右スティックで位置を微調整し、左スティックでカメラを向け続けます。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>被写体を追いかけながら、画面の中心から外さずに滑らかに追従すること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>自動追跡と見間違えるレベルの滑らかさを目指す</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 3日間</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（追跡）】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <path
              d="M 40 100 C 80 80, 120 120, 160 100"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              strokeDasharray="4,4"
              markerEnd="url(#arrow)"
            />
            <text x="100" y="90" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#059669">
              被写体の動き
            </text>
            <path
              d="M 40 150 C 80 130, 120 170, 160 150"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <text
              x="100"
              y="140"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#2563eb"
            >
              ドローンの追従
            </text>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="150"
              stroke="#c2410c"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <text
              x="120"
              y="125"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#c2410c"
            >
              一定の距離
            </text>

            <use href="#operator" x="100" y="175" />
            
              <path id="track_path" d="M 40 150 C 80 130, 120 170, 160 150" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="0">
                  <mpath href="#track_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
