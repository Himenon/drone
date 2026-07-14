import React from "react";

export const OperatorDefs: React.FC = () => {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <g id="operator">
          <circle cx="0" cy="-2" r="6" fill="#1e293b" />
          <text x="0" y="14" textAnchor="middle" fontSize="12" fill="#1e293b" fontWeight="bold">
            操縦者
          </text>
        </g>
        <g id="drone">
          <rect x="-4" y="-5" width="8" height="10" rx="2" fill="#2563eb" />
          <polygon points="-3,-5 3,-5 0,-9" fill="#dc2626" />
          <line x1="-3" y1="-4" x2="-8" y2="-8" stroke="#475569" strokeWidth="1.5" />
          <circle cx="-8" cy="-8" r="3" fill="none" stroke="#94a3b8" strokeWidth="1" />
          <line x1="3" y1="-4" x2="8" y2="-8" stroke="#475569" strokeWidth="1.5" />
          <circle cx="8" cy="-8" r="3" fill="none" stroke="#94a3b8" strokeWidth="1" />
          <line x1="-3" y1="4" x2="-8" y2="8" stroke="#475569" strokeWidth="1.5" />
          <circle cx="-8" cy="8" r="3" fill="none" stroke="#94a3b8" strokeWidth="1" />
          <line x1="3" y1="4" x2="8" y2="8" stroke="#475569" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="3" fill="none" stroke="#94a3b8" strokeWidth="1" />
        </g>
        <g id="rc-n3">
          {/* スマホホルダー */}
          <rect x="-40" y="-45" width="80" height="20" rx="3" fill="#334155" />
          <rect x="-15" y="-30" width="30" height="15" fill="#475569" />
          
          {/* コントローラー本体 */}
          <rect x="-60" y="-15" width="120" height="70" rx="15" fill="#94a3b8" />
          <rect x="-55" y="-10" width="110" height="60" rx="10" fill="#e2e8f0" />
          
          {/* 左スティック */}
          <circle cx="-30" cy="15" r="18" fill="#cbd5e1" />
          <circle cx="-30" cy="15" r="6" fill="#475569" />
          
          {/* 右スティック */}
          <circle cx="30" cy="15" r="18" fill="#cbd5e1" />
          <circle cx="30" cy="15" r="6" fill="#475569" />
          
          {/* 中央ボタン類 */}
          <rect x="-15" y="0" width="10" height="5" rx="2" fill="#64748b" /> {/* フライトモードスイッチ等 */}
          <circle cx="10" cy="2" r="4" fill="#64748b" /> {/* 電源 */}
          <circle cx="-10" cy="30" r="4" fill="#ef4444" /> {/* RTH */}
          
          {/* インジケーター */}
          <circle cx="0" cy="30" r="1" fill="#22c55e" />
          <circle cx="5" cy="30" r="1" fill="#22c55e" />
          <circle cx="10" cy="30" r="1" fill="#22c55e" />
          <circle cx="15" cy="30" r="1" fill="#22c55e" />
        </g>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,1 L5,3 L0,5 Z" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
};
