import React from "react";

export default function Spinner({ size = 20 }) {
  return (
    <svg
      className="animate-spin text-brand-600"
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" opacity=".25" />
        <path d="M21 12a9 9 0 0 1-9 9" />
      </g>
    </svg>
  );
}
