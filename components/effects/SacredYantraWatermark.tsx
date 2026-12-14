"use client";

import React from "react";

export default function SacredYantraWatermark({
  className = "w-72 h-72 sm:w-96 sm:h-96 opacity-10",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full text-[#EA580C] anim-yantra-spin"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="100" cy="100" r="90" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="74" strokeWidth="1.4" />
        <circle cx="100" cy="100" r="54" strokeWidth="1.2" />
        <rect
          x="52"
          y="52"
          width="96"
          height="96"
          strokeWidth="1.3"
        />
        <rect
          x="52"
          y="52"
          width="96"
          height="96"
          transform="rotate(45 100 100)"
          strokeWidth="1.3"
        />
        <polygon points="100,24 166,142 34,142" strokeWidth="1.3" />
        <polygon points="100,176 166,58 34,58" strokeWidth="1.3" />
        <circle cx="100" cy="100" r="10" strokeWidth="1.6" />
      </svg>
    </div>
  );
}