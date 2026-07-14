import React from "react";

export const Section12: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>12. 斜め移動</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            機首を前方に向けたまま、エレベーター（前後）とエルロン（左右）を同時に同じ割合で打ち、斜め45度方向へ直進します。
          </p>
          <p>
            2つの舵を正確に同調させないと、直線ではなくカーブを描いてしまうため、指先の繊細なコントロールが必要です。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【斜め移動】右スティックを斜め（前＋左など）に倒し、そのまま角度をキープします。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 15 0 L 5 -10 M 10 -10 L 5 -10 L 5 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 0 L 55 -10 M 50 -10 L 55 -10 L 55 -5" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 30 L 5 40 M 10 40 L 5 40 L 5 35" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 30 L 55 40 M 50 40 L 55 40 L 55 35" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>四角形の対角線（約10m）を、機首を真っ直ぐ保ったまま一直線に飛行すること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>各対角線を往復3回ずつ成功すること</strong>。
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
              stroke="#eab308"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <circle cx="50" cy="150" r="4" fill="#c2410c" />
            <circle cx="150" cy="50" r="4" fill="#c2410c" />
            <path
              d="M 50 150 L 140 60"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <line
              x1="50"
              y1="165"
              x2="150"
              y2="65"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text
              x="110"
              y="120"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#dc2626"
              transform="rotate(-45 110,120)"
            >
              距離: 約10m
            </text>

            <use href="#operator" x="150" y="175" />
            <g>
                <use href="#drone" x="50" y="150" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 90,-90; 0,0" dur="6s" repeatCount="indefinite" />
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（斜め移動）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/4o8AXPJwkS8?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/b7NFHL9TW4o?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/F3qh7BYIwCg?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
