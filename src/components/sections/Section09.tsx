import React from "react";

export const Section09: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>9. サークル（高度変化）</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            円を描く水平方向の旋回（サークル飛行）を行いながら、同時に一定のペースで上昇または下降を行います（螺旋軌道）。
          </p>
          <p>
            エルロン、エレベーター、ラダーに加えてスロットルの4舵すべてを同時に、かつ一定量で操作し続ける最高難度の練習です。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【4舵の複合操作】右スティック（前進）、左スティック（旋回＋上昇/下降）をすべて同時に滑らかに操作します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 0 L -30 -15 M -35 -10 L -30 -15 L -25 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -30 30 L -30 45 M -35 40 L -30 45 L -25 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -45 15 L -60 15 M -55 10 L -60 15 L -55 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M -15 15 L 0 15 M -5 10 L 0 15 L -5 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>半径3mの円を描きながら、1周につき高度を2m変化（上昇または下降）させること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>上昇で2周、下降で2周を滑らかに連続成功させること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 7日間（計7時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（鳥瞰図イメージ）】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <path
              d="M 100 150 C 180 150, 180 50, 100 50 C 30 50, 30 130, 100 130 C 150 130, 150 70, 100 70"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <circle cx="100" cy="100" r="3" fill="#c2410c" />
            <line
              x1="100"
              y1="100"
              x2="150"
              y2="100"
              stroke="#dc2626"
              strokeWidth="1"
              strokeDasharray="2,2"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="125" y="95" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              半径: 3m
            </text>
            <text x="100" y="30" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#059669">
              ※1周につき高度2m変化 (螺旋状)
            </text>

            <use href="#operator" x="100" y="175" />
            
              <path id="spiral_path" d="M 100 150 C 180 150, 180 50, 100 50 C 30 50, 30 130, 100 130 C 150 130, 150 70, 100 70" fill="none" stroke="none" />
              <g>
                <use href="#drone" x="0" y="0" transform="rotate(90)" />
                <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#spiral_path" />
                </animateMotion>
              </g>
            </svg>
        </div>
      </div>
      <div className="video-container no-print">
        <h4>参考動画（サークル 高度変化）</h4>
        <div className="videos">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/-zUuVnviG2M?feature=oembed"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
