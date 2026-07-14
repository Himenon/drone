import React from "react";

export const Section14: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>14. ジンバル操作</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容（空撮向け）</h3>
          <p>国家資格講習とは異なり、空撮では「ジンバル（カメラ）操作」が伴います。</p>
          <p>
            ドローンを上下させながら、被写体に合わせてジンバルを上下に動かす「ドローニー」などの基礎となる操作です。
          </p>
                    <h3>操作方法（モード2）</h3>
          <p>【ジンバルチルト】送信機左上のジンバルダイヤルを人差し指で回し、カメラの上下角（チルト）を操作します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <text x="-65" y="-55" fontSize="10" fill="#ef4444" fontWeight="bold">ダイヤル操作</text>
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>被写体を画面の中心に捉え続けたまま、滑らかに機体を上昇・後退させること。</p>
          <h3>合格基準</h3>
          <p>
            <strong>カクつきのない映像が撮れるまで反復</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 2日間</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図（ドローニー）】</h4>
          <svg viewBox="0 0 200 200" className="svg-diagram">
            <path
              d="M 50 150 L 150 50"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <line
              x1="140"
              y1="50"
              x2="50"
              y2="140"
              stroke="#c2410c"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <circle cx="40" cy="160" r="5" fill="#059669" />
            <text x="40" y="180" textAnchor="middle" fontSize="12" fontWeight="bold">
              被写体
            </text>
            <text x="140" y="40" textAnchor="middle" fontSize="12" fontWeight="bold">
              上昇・後退
            </text>
            <text
              x="100"
              y="100"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#c2410c"
              transform="rotate(-45 100,100)"
            >
              カメラは常に被写体へ
            </text>

            <use href="#operator" x="100" y="175" />
            <g>
                <use href="#drone" x="100" y="100" transform="rotate(-45 100 100)" />
                <animateTransform attributeName="transform" type="translate" values="0,0; 50,-50; 0,0" dur="6s" repeatCount="indefinite" />
              </g>
            </svg>
        </div>
      </div>
    </section>
  );
};
