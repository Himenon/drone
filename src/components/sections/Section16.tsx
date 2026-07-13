import React from "react";

export const Section16: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>16. 自動飛行の手動再現</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容（空撮向け）</h3>
          <p>
            最新ドローンに搭載されている自動撮影機能（ドローニー、ロケット、サークルなど）の動きを、あえて手動操作で完全再現する練習です。
          </p>
          <p>
            これにより複雑な複合舵の感覚を養い、どんな現場でも応用できる高度な操縦技術を身につけます。
          </p>
          <h3>テスト方法・合格基準</h3>
          <p>
            自動飛行モードの映像と見比べ、遜色のない滑らかなカメラワークと機体制御ができているか確認すること。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 3日間</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（ロケット）】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <circle cx="100" cy="150" r="10" fill="#059669" />
            <text x="100" y="170" textAnchor="middle" fontSize="12" fontWeight="bold">
              被写体
            </text>
            <line
              x1="100"
              y1="130"
              x2="100"
              y2="40"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <line
              x1="90"
              y1="80"
              x2="100"
              y2="150"
              stroke="#c2410c"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <text x="135" y="85" textAnchor="middle" fontSize="12" fontWeight="bold">
              垂直上昇 (真下撮影)
            </text>
            <use href="#operator" x="100" y="185" />
            <g>
                <use href="#drone" x="100" y="130" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-90; 0,0" dur="5s" repeatCount="indefinite" />
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
