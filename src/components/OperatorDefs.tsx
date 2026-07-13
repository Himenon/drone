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
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,1 L5,3 L0,5 Z" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
};
