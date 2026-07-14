import React from "react";

export const Section06: React.FC = () => {
  return (
    <section className="practice-section page-break">
      <h2>6. 異常事態における飛行</h2>
      <div className="content-grid">
        <div className="description">
          <h3>練習内容</h3>
          <p>
            衛星測位システムやビジョンセンサーによる位置安定機能がオフ（アッティモード等）の状態で、指定地点間の移動と着陸を行います。
          </p>
          <p>風の影響で機体が流されるため、常に細かく修正舵を打ち続ける必要があります。</p>
                    <h3>操作方法（モード2）</h3>
          <p>【風への対抗】風で流される方向と逆方向に右スティック（前後左右）を細かく打ち、位置を維持します。</p>
          <div className="controller-diagram" style={{ textAlign: "center", margin: "1rem 0" }}>
            <svg viewBox="-80 -60 160 120" style={{ width: "160px", height: "120px", maxWidth: "100%" }}>
              <use href="#rc-n3" x="0" y="0" />
              <path d="M 30 0 L 30 -15 M 25 -10 L 30 -15 L 35 -10" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 30 30 L 30 45 M 25 40 L 30 45 L 35 40" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 15 15 L 0 15 M 5 10 L 0 15 L 5 20" stroke="#ef4444" strokeWidth="3" fill="none" /> <path d="M 45 15 L 60 15 M 55 10 L 60 15 L 55 20" stroke="#ef4444" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h3>テスト方法</h3>
          <p>
            アッティモードの状態で、ホバリングから10m先の指定地点への移動、そして正確な着陸を行うこと。
          </p>
          <h3>合格基準</h3>
          <p>
            <strong>連続で5回、指定枠内への着陸を成功させること</strong>。
          </p>
          <h3>想定練習時間</h3>
          <p>1日1時間 × 5日間（計5時間）</p>
        </div>
        <div className="diagram">
          <h4>【飛行計画図 (国家資格基準 横移動)】</h4>
          <svg viewBox="0 0 300 170" className="svg-diagram">
            <rect
              x="30"
              y="50"
              width="30"
              height="30"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
            />
            <text x="45" y="40" textAnchor="middle" fontSize="12" fontWeight="bold">
              離陸・着陸点
            </text>

            <rect
              x="240"
              y="50"
              width="30"
              height="30"
              fill="none"
              stroke="#eab308"
              strokeWidth="2"
              strokeDasharray="2,2"
            />
            <text x="255" y="40" textAnchor="middle" fontSize="12" fontWeight="bold">
              折り返し点
            </text>

            <path
              d="M 60 55 L 240 55"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 240 75 L 60 75"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#arrow)"
            />

            <line
              x1="45"
              y1="100"
              x2="255"
              y2="100"
              stroke="#dc2626"
              strokeWidth="1"
              markerEnd="url(#arrow)"
              markerStart="url(#arrow)"
            />
            <text x="150" y="95" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#dc2626">
              横移動: 規定の距離
            </text>

            <text
              x="150"
              y="120"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#c2410c"
            >
              ※機首は常に正面(前)を向けたまま横移動
            </text>

            <use href="#operator" x="150" y="150" />
          </svg>
        </div>
      </div>
    </section>
  );
};
