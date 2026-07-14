import React from "react";

export const Section02: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>2. スクエア飛行</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>機首の向きを常に前方に保ったまま、四角形の経路を飛行します。</p>
          <p>前進、右移動、後進、左移動を組み合わせ、一定の高度（約1.5m）と速度で飛行します。</p>
                    <h3>操作方法（モード2）</h3>
          <p>【前後・左右移動】右スティックを前後左右に操作します。機首は常に一定方向（前）に向けたままです。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>各辺（5m）の真上を正確に通過し、各頂点で機体を一時停止させること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>連続で5周成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 5日間（計5時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図 (国家資格基準 13m×5m)】</h4>
          <svg viewBox="0 0 300 200" className="svg-diagram">
            <rect
              x="20"
              y="50"
              width="260"
              height="100"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text x="10" y="45" fontSize="12" fontWeight="bold">
              A
            </text>
            <text x="285" y="45" fontSize="12" fontWeight="bold">
              B
            </text>
            <text x="285" y="165" fontSize="12" fontWeight="bold">
              C
            </text>
            <text x="10" y="165" fontSize="12" fontWeight="bold">
              D
            </text>

            <line
              x1="20"
              y1="30"
              x2="280"
              y2="30"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="150" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              距離: 13m
            </text>

            <line
              x1="295"
              y1="50"
              x2="295"
              y2="150"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text
              x="290"
              y="100"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#dc2626"
              transform="rotate(-90 290,100)"
            >
              距離: 5m
            </text>

            <path
              d="M 20 60 L 20 140"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
              strokeDasharray="4,4"
            />
            <text x="65" y="100" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#c2410c">
              機首は常に進行方向
            </text>

            <use href="#operator" x="150" y="175" />
            <path id="sq_path" d="M 20 150 L 20 50 L 280 50 L 280 150 Z" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="0">
                  <mpath href="#sq_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
