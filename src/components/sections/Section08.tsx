import React from "react";

export const Section08: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>8. サークル（垂直）</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            機首を一定に向けたまま、スロットル（上昇・下降）とエレベーターまたはエルロン（前後・左右）を同時に操作し、空中に垂直な円（観覧車のような軌道）を描きます。
          </p>
          <p>高度変化と水平移動を滑らかに同調させる高度なスロットルワークが求められます。</p>
          <h3>テスト方法</h3>
          <p>直径5mの垂直な円を、速度を一定に保ちながら滑らかに描くこと。</p>
          <h3>合格基準</h3>
          <p>
            <strong>時計回り・反時計回りそれぞれ連続3周成功すること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 5日間（計5時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（側面図）】</h4>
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
            <circle cx="100" cy="90" r="50" fill="none" stroke="#2563eb" strokeWidth="2" />
            <line
              x1="100"
              y1="40"
              x2="100"
              y2="140"
              stroke="#dc2626"
              strokeWidth="1"
              strokeDasharray="2,2"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="120" y="95" textAnchor="start" fontSize="12" fontWeight="bold" fill="#dc2626">
              直径: 5m
            </text>
            <line
              x1="45"
              y1="160"
              x2="45"
              y2="140"
              stroke="#6b7280"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="40" y="152" textAnchor="end" fontSize="12" fontWeight="bold" fill="#6b7280">
              最低高度: 1.5m
            </text>

            <use href="#operator" x="100" y="175" />
            <path id="vert_path" d="M 140 100 A 40 40 0 0 0 60 100 A 40 40 0 0 0 140 100" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="0">
                  <mpath href="#vert_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（サークル 垂直）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/iSZs-z63tAI?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/MFo0I_pmEKs?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/XV7ZJsZzlD8?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/LzzOlvhHHGk?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
