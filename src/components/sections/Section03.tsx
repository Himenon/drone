import React from "react";

export const Section03: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>3. 8の字飛行</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>機首を常に進行方向に向けながら、円を2つ組み合わせた「8の字」のコースを飛行します。</p>
          <p>
            エルロン（左右）とラダー（旋回）の同時操作が必須となり、機体が外に膨らまないように制御します。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【前進＋旋回】右スティックで前進（上）させながら、同時に左スティックを左右に倒してラダー（旋回）を当て、カーブを描きます。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>高度を一定（約1.5m）に保ち、滑らかな円を描くこと。</p>
          <h3>合格基準</h3>
          <p>
            <strong>連続で3回（2周を1セットとして）成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 7日間（計7時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図 (国家資格基準 5m円×2)】</h4>
          <svg viewBox="0 0 250 170" className="svg-diagram">
            <circle cx="75" cy="75" r="50" fill="none" stroke="#2563eb" strokeWidth="2" />
            <circle cx="175" cy="75" r="50" fill="none" stroke="#2563eb" strokeWidth="2" />
            <circle cx="75" cy="75" r="4" fill="#c2410c" />
            
            <circle cx="175" cy="75" r="4" fill="#c2410c" />
            <line
              x1="25"
              y1="135"
              x2="125"
              y2="135"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="75" y="145" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              直径: 5m
            </text>
            <line
              x1="125"
              y1="135"
              x2="225"
              y2="135"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text
              x="175"
              y="145"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#dc2626"
            >
              直径: 5m
            </text>
            <path
              d="M 125 75 A 50 50 0 0 0 75 25"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 125 75 A 50 50 0 0 1 175 25"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />

            <use href="#operator" x="125" y="150" />
            <path id="fig8_path" d="M 125 75 A 50 50 0 0 0 25 75 A 50 50 0 0 0 125 75 A 50 50 0 0 1 225 75 A 50 50 0 0 1 125 75" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(90)" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#fig8_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（8の字 水平）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/rg3gIoeAMaU?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/ACul4JpoOK4?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
