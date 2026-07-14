import React from "react";

export const Section07: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>7. フォーポイントスクエア</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            四角形の各頂点（4つのポイント）で機体を完全に静止させ、次の進行方向へ機首を90度旋回（ラダー操作）させてから前進する飛行を繰り返します。
          </p>
          <p>直進飛行と正確な旋回、そしてピタッと止まる制動操作の複合練習です。</p>
                    <h3>操作方法（モード2）</h3>
          <p>【前進・停止・旋回】右スティック（前）で進み、停止後に左スティック（左右）で90度旋回します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>
            各頂点（5m間隔）で正確に一時停止し、機首を進行方向に向けた上でコースを外れずに飛行すること。
          </p>
          <h3>合格基準</h3>
          <p>
            <strong>連続で3周成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 3日間（計3時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <rect
              x="50"
              y="50"
              width="100"
              height="100"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <path
              d="M 40 50 A 10 10 0 0 1 50 40"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 150 40 A 10 10 0 0 1 160 50"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 160 150 A 10 10 0 0 1 150 160"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 50 160 A 10 10 0 0 1 40 150"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <line
              x1="50"
              y1="35"
              x2="150"
              y2="35"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="100" y="30" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              距離: 5m
            </text>

            <use href="#operator" x="100" y="175" />
            <g transform="translate(50 150)">
                <use href="#drone" x="0" y="0" />
                <animateTransform attributeName="transform" type="translate" 
                  values="0,0; 0,-100; 100,-100; 100,0; 0,0" 
                  keyTimes="0; 0.25; 0.5; 0.75; 1" dur="8s" repeatCount="indefinite" additive="sum" />
                <animateTransform attributeName="transform" type="rotate" 
                  values="0; 0; 90; 90; 180; 180; 270; 270; 360; 360" 
                  keyTimes="0; 0.2; 0.25; 0.45; 0.5; 0.7; 0.75; 0.95; 1; 1" dur="8s" repeatCount="indefinite" additive="sum" />
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
