"use client";

import React, { useEffect, useState } from "react";

export default function MandirDoorPreloader() {
  const [phase, setPhase] = useState<"closed" | "opening" | "done">("closed");

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setPhase("opening");
    }, 900);

    const hideTimer = setTimeout(() => {
      setPhase("done");
    }, 2250);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isOpening = phase === "opening";

  return (
    <div className="fixed inset-0 z-50 flex select-none overflow-hidden">
      <div
        className={`w-1/2 h-full bg-gradient-to-br from-[#7C2D12] via-[#9A3412] to-[#4A1806] border-r-4 border-[#FDE68A] flex items-center justify-end pr-3 sm:pr-8 shadow-2xl ${
          isOpening ? "anim-door-left" : ""
        }`}
      >
        <div className="w-20 sm:w-32 h-48 sm:h-72 border-2 border-[#FDE68A]/50 rounded-l-2xl flex flex-col items-center justify-center gap-3 bg-black/15">
          <span className="text-3xl sm:text-5xl text-[#FDE68A]">✦</span>
          <div className="w-1 h-16 sm:h-24 bg-[#FDE68A]/40 rounded-full" />
        </div>
      </div>

      <div
        className={`w-1/2 h-full bg-gradient-to-bl from-[#7C2D12] via-[#9A3412] to-[#4A1806] border-l-4 border-[#FDE68A] flex items-center justify-start pl-3 sm:pl-8 shadow-2xl ${
          isOpening ? "anim-door-right" : ""
        }`}
      >
        <div className="w-20 sm:w-32 h-48 sm:h-72 border-2 border-[#FDE68A]/50 rounded-r-2xl flex flex-col items-center justify-center gap-3 bg-black/15">
          <span className="text-3xl sm:text-5xl text-[#FDE68A]">✦</span>
          <div className="w-1 h-16 sm:h-24 bg-[#FDE68A]/40 rounded-full" />
        </div>
      </div>

      <div
        className={`fixed inset-0 flex flex-col items-center justify-center z-10 px-4 transition-opacity duration-300 ${
          isOpening ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="bg-[#2E0B02]/90 border-2 border-[#F59E0B] px-6 sm:px-8 py-5 rounded-2xl text-center shadow-2xl space-y-2 max-w-sm w-full">
          <p className="text-xs sm:text-sm font-bold text-[#FDE68A] tracking-wider">
            || जय माँ बगलामुखी ||
          </p>
          <p className="font-heading text-xl sm:text-2xl font-bold text-white">
            माँ बगलामुखी धाम, नलखेड़ा
          </p>
          <button
            type="button"
            onClick={() => setPhase("done")}
            className="mt-2 inline-flex items-center justify-center bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-4 py-1.5 rounded-full transition cursor-pointer"
          >
            मंदिर में प्रवेश करें →
          </button>
        </div>
      </div>
    </div>
  );
}