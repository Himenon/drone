import React from "react";

export const Section04: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>4. ノーズインサークル</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            中心にある目標物（コーン）に常に機首（ノーズ）を向けた状態で、円を描くように飛行します。
          </p>
          <p>ラダーで中心を向き続けながら、エルロンで横移動を行う高度な複合操作が必要です。</p>
          <h3>テスト方法</h3>
          <p>
            中心のコーンから一定の距離（半径3m）と高度を保ち、滑らかに1周すること。
            時計回り・反時計回りそれぞれ
          </p>
          <h3>合格基準</h3>
          <p>
            <strong>連続で3回成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 5日間（計5時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <circle cx="100" cy="100" r="60" fill="none" stroke="#2563eb" strokeWidth="2" />
            <circle cx="100" cy="100" r="5" fill="#c2410c" />
              
            <line
              x1="100"
              y1="100"
              x2="160"
              y2="100"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="130" y="95" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              半径: 3m
            </text>

            <use href="#operator" x="100" y="175" />
            <path id="nosein_path" d="M 160 100 A 60 60 0 1 0 160 100.1" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(180)" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#nosein_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
