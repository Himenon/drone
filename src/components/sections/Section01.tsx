import React from "react";

export const Section01: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>1. 離着陸とホバリング</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            機体を指定されたポイントから離陸させ、一定の高度（目線の高さ、約1.5m）まで上昇させて静止（ホバリング）します。
          </p>
          <p>
            機首の向き（テールイン：機体の後ろから見る状態）を維持したまま、風に流されず同じ位置に留まります。
          </p>
          <p>終了時は滑らかに指定ポイントへ着陸します。</p>
                    <h3>操作方法（モード2）</h3>
          <p>【上昇・下降】左スティックを上下に操作します。ホバリング時は両スティックから指を離すか、中央に保持します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>指定された範囲内（直径1mの円内）で、</p>
          <h3>合格基準</h3>
          <p>
            <strong>連続して3分間、高度と位置を維持して離着陸を完遂すること（5回連続成功）</strong>
            。
          </p>
          <h3>想定練習時間</h3>
          <p>1日30分 × 3日間（計1.5時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            {/* Scale: roughly 10px = 1m */}
            <circle
              cx="100"
              cy="100"
              r="10"
              fill="none"
              stroke="#eab308"
              strokeWidth="2"
              strokeDasharray="2,2"
            />
            <g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="4s" repeatCount="indefinite" />
              </g>
            <rect x="85" y="90" width="30" height="20" fill="none" stroke="#059669" />
            <text x="100" y="80" textAnchor="middle" fontSize="12" fontWeight="bold">
              離着陸・ホバリング地点
            </text>
            <line x1="85" y1="120" x2="115" y2="120" stroke="#dc2626" strokeWidth="1" />
            <text
              x="100"
              y="132"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#dc2626"
            >
              着陸枠: 1m × 1m
            </text>

            <use href="#operator" x="100" y="175" />
          </svg>
        </div>
      </div>
    </section>
  );
};
