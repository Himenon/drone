import React from "react";

export const Section05: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>5. ピルエットホバリング</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            一定の位置と高度でホバリングしながら、機体をその場で360度回転（ピルエット）させます。
          </p>
          <p>
            風がある場合、機首の向きが変わるにつれて修正舵の打つ方向が変わるため、どの向きでも瞬時に機体を制御できる能力が求められます。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【旋回のみ】左スティックを左右にのみ倒します。他の操作が混ざらないように注意します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>指定された円内（直径2m）に留まり、高度を変えずに360度回転すること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>左右両方向で5回ずつ連続成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 3日間（計3時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図・コーン配置】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <circle
              cx="100"
              cy="100"
              r="40"
              fill="none"
              stroke="#eab308"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <g transform="translate(100 100)">
              <g>
                <use href="#drone" x="0" y="0" />
                <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="6s" repeatCount="indefinite" />
              </g>
            </g>
            <line
              x1="60"
              y1="100"
              x2="140"
              y2="100"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="100" y="95" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              直径: 2m
            </text>
            <path
              d="M 80 70 A 30 30 0 0 1 120 70"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <text x="100" y="60" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#059669">
              その場で回転
            </text>

            <use href="#operator" x="100" y="175" />
          </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（ピルエット 水平）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/rXDfLnnCCcg?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/zmXGRnWfc6Y?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/c5bZBLWDNjQ?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/k-BMWGkohz8?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
