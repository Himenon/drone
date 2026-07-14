import React from "react";

export const Section13: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>13. ピルエット（高度変化）</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            機体をその場で360度回転（ピルエット）させながら、同時にスロットルを操作して一定のペースで上昇または下降を行います。
          </p>
          <p>回転による視界の変化に惑わされず、滑らかに高度を変える複合操作です。</p>
          <h3>テスト方法</h3>
          <p>機体を回転させながら、高度1.5mから4.5mまで上昇し、再び1.5mまで下降すること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>軸をブラさずに上昇・下降を連続3往復成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 4日間（計4時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（側面イメージ）】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <line x1="20" y1="160" x2="180" y2="160" stroke="#059669" strokeWidth="2" />
            <text
              x="100"
              y="175"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#059669"
            >
              地面
            </text>
            <path
              d="M 100 140 C 60 130, 140 110, 100 100 C 60 90, 140 70, 100 60"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <circle cx="100" cy="140" r="4" fill="#c2410c" />
            <line
              x1="160"
              y1="140"
              x2="160"
              y2="60"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="150" y="100" textAnchor="end" fontSize="12" fontWeight="bold" fill="#dc2626">
              高度変化: 3m
            </text>
            <text x="50" y="100" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#2563eb">
              回転しながら
            </text>

            <use href="#operator" x="100" y="175" />
            
              <path id="piro_alt" d="M 100 140 C 60 130, 140 110, 100 100 C 60 90, 140 70, 100 60" fill="none" stroke="none" />
              <g>
                <animateMotion dur="8s" repeatCount="indefinite">
                  <mpath href="#piro_alt" />
                </animateMotion>
                <g>
                  <use href="#drone" x="0" y="0" />
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="720 0 0" dur="8s" repeatCount="indefinite" />
                </g>
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（ピルエット 高度変化）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/mowNRtSoPwg?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/f5OZ6ZxtcWc?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/tjvxVtuhCSQ?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/ZNc0c53lnIQ?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
