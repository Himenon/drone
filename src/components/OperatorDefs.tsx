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
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,1 L5,3 L0,5 Z" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
};
