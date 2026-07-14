import React from "react";

export const Section17: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>17. 高度変化を伴うピルエットスクエア</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            基本のスクエア飛行に、機体の自転（ピルエット）と高度変化（上昇・下降）を組み合わせた、非常に高度な複合操作の練習です。
          </p>
          <p>
            スロットル、ラダー、エレベーター、エルロンの4舵すべてを同時に滑らかに操作し、機体が均一に自転しながら直線移動と高度変化をこなす感覚を養います。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【4舵の同時制御】右スティック（前後左右の移動）、左スティック（旋回と高度変化）のすべてを同時に行います。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>
            四角形の経路を飛行しながら、各辺の移動中に機体を均一に旋回（180度または360度）させます。さらに、指定された辺で高度を一定のペースで変化（例：1.5mから3.5mへ）させながら飛行すること。
          </p>
          <h3>合格基準</h3>
          <p>
            <strong>四角形の経路を崩さず、回転スピードと移動スピード、高度変化のペースを一定に保って連続で1周成功させること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 7日間（計7時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（高度変化を伴うピルエットスクエア）】</h4>
          <svg viewBox="0 0 300 200" className="svg-diagram">
            <rect
              x="50"
              y="50"
              width="200"
              height="100"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <circle cx="50" cy="50" r="4" fill="#c2410c" />
            <text x="35" y="45" fontSize="12" fontWeight="bold">1</text>
            <circle cx="250" cy="50" r="4" fill="#c2410c" />
            <text x="260" y="45" fontSize="12" fontWeight="bold">2</text>
            <circle cx="250" cy="150" r="4" fill="#c2410c" />
            <text x="260" y="165" fontSize="12" fontWeight="bold">3</text>
            <circle cx="50" cy="150" r="4" fill="#c2410c" />
            <text x="35" y="165" fontSize="12" fontWeight="bold">4</text>
            
            <text x="150" y="40" textAnchor="middle" fontSize="10" fill="#dc2626">
              ピルエット移動 (高度1.5m)
            </text>
            <text x="260" y="105" fontSize="10" fill="#dc2626">
              ピルエット上昇
            </text>
            <text x="260" y="117" fontSize="10" fill="#dc2626">
              (1.5m → 3.5m)
            </text>
            <text x="150" y="165" textAnchor="middle" fontSize="10" fill="#dc2626">
              ピルエット移動 (高度3.5m)
            </text>
            <text x="45" y="105" textAnchor="end" fontSize="10" fill="#dc2626">
              ピルエット下降
            </text>
            <text x="45" y="117" textAnchor="end" fontSize="10" fill="#dc2626">
              (3.5m → 1.5m)
            </text>

            <use href="#operator" x="150" y="185" />
            <path id="sq_piro_alt" d="M 50 50 L 250 50 L 250 150 L 50 150 Z" fill="none" stroke="none" />
            <g>
              <animateMotion dur="12s" repeatCount="indefinite">
                <mpath href="#sq_piro_alt" />
              </animateMotion>
              <g>
                <use href="#drone" x="0" y="0" />
                <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="1440 0 0" dur="12s" repeatCount="indefinite" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};
