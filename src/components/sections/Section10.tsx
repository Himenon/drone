import React from "react";

export const Section10: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>10. 距離感覚</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            機体を前方に離し、遠近感が掴みにくい状態から正確に元の位置（または指定位置）まで戻す練習です。
          </p>
          <p>
            ドローンは離れるほど位置関係が分かりにくくなるため、周囲の背景や目視の感覚を養います。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【前進・後進のみ】右スティックを上下に操作します。遠近感が掴みにくいため、慎重なスロットル管理が必要です。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>10m先のコーンまで前進し、そのまま後進して離陸地点（1m枠内）に正確に着陸すること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>連続5回成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日30分 × 2日間（計1時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 300 150" className="svg-diagram">
            <rect
              x="50"
              y="50"
              width="20"
              height="20"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
            />
            <circle cx="250" cy="60" r="5" fill="#c2410c" />
            <path
              d="M 70 55 L 240 55"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 240 65 L 70 65"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              strokeDasharray="4,4"
              markerEnd="url(#arrow)"
            />
            <line
              x1="60"
              y1="90"
              x2="250"
              y2="90"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="155" y="85" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              距離: 10m
            </text>

            <use href="#operator" x="100" y="175" />
            <g>
                <use href="#drone" x="100" y="100" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,-60; 0,0" dur="5s" repeatCount="indefinite" />
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（距離感覚）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/JNJ8Bw7Wp68?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/tmhMmHjdnAQ?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
