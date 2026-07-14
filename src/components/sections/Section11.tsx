import React from "react";

export const Section11: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>11. 直線移動</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            高度を一定に保ちながら、前後（エレベーター）および左右（エルロン）の直線上を真っ直ぐ移動します。
          </p>
          <p>風に流されず、完全に一直線を描くように微細な修正舵を当て続けます。</p>
                    <h3>操作方法（モード2）</h3>
          <p>【直進のみ】右スティックを目的の方向（前後左右いずれか）に一定量倒し続けます。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>10mの直線を、指定された一定速度でブレずに飛行すること。前後・左右それぞれ</p>
          <h3>合格基準</h3>
          <p>
            <strong>往復3回ずつ成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 2日間（計2時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <line
              x1="100"
              y1="20"
              x2="100"
              y2="180"
              stroke="#eab308"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <line
              x1="20"
              y1="100"
              x2="180"
              y2="100"
              stroke="#eab308"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 60,0; 0,0; -40,0; 0,0" dur="8s" repeatCount="indefinite" />
              </g>
            <path
              d="M 100 100 L 100 40"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 100 100 L 160 100"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <line
              x1="100"
              y1="110"
              x2="160"
              y2="110"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text
              x="130"
              y="125"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#dc2626"
            >
              距離: 10m
            </text>

            <use href="#operator" x="150" y="175" />
          </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（直線移動）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/6ZZY5emzTGs?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/V1uVD0bpGg8?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
