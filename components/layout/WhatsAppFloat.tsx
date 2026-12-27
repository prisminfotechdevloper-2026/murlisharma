"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppMiniChat from "@/components/layout/WhatsAppMiniChat";

interface WhatsAppFloatProps {
  revealOnScroll?: boolean;
}

const BUBBLE_PATH =
  "M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1 0 16 3z";

const HANDSET_PATH =
  "M23.6 21.4c-.3.9-1.9 1.8-2.6 1.9-.7.1-1.5.1-2.5-.2-.6-.2-1.3-.4-2.2-.8-3.9-1.7-6.4-5.6-6.6-5.9-.2-.3-1.6-2.1-1.6-4s1-2.9 1.4-3.3c.4-.4.8-.5 1-.5h.7c.2 0 .6-.1.9.7l1.2 2.9c.1.2.2.4 0 .7-.4.8-.9 1.2-.7 1.6 1 1.8 2.6 3.2 4.5 4.1.4.2.6.2.8-.1l1.2-1.5c.3-.4.5-.3.9-.2l2.7 1.3c.4.2.6.3.7.5.1.2.1 1-.2 1.9z";

function RealWhatsAppLogo({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="-2.5 -2.5 37 37"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="waRealBubbleGrad" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#5FF77A" />
          <stop offset="55%" stopColor="#25D366" />
          <stop offset="100%" stopColor="#128C7E" />
        </linearGradient>
      </defs>
      <path
        d={BUBBLE_PATH}
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d={BUBBLE_PATH} fill="url(#waRealBubbleGrad)" />
      <path d={HANDSET_PATH} fill="#FFFFFF" />
    </svg>
  );
}

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function getScrolledPastHeroSnapshot() {
  if (typeof window === "undefined") return false;
  const threshold = Math.min(460, Math.round(window.innerHeight * 0.55));
  return window.scrollY > threshold;
}

export default function WhatsAppFloat({
  revealOnScroll = false,
}: WhatsAppFloatProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [isOpen, setIsOpen] = useState(false);

  const hasScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledPastHeroSnapshot,
    () => false
  );

  const isVisible = !revealOnScroll || hasScrolled;

  return (
    <div
      className={`fixed bottom-20 lg:bottom-5 right-4 z-40 flex flex-col items-end gap-3 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-6 scale-75 pointer-events-none"
      }`}
      aria-hidden={!isVisible}
      inert={!isVisible ? true : undefined}
    >
      {isVisible && isOpen && (
        <WhatsAppMiniChat isHi={isHi} onClose={() => setIsOpen(false)} />
      )}

      <div className="flex items-center gap-2.5">
        {!isOpen && (
          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-[#128C7E]/25 px-3.5 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.12)] text-xs font-bold text-[#075E54] hover:bg-white transition-colors cursor-pointer"
          >
            <span>{isHi ? "पंडित जी से बात करें" : "Chat with Pandit Ji"}</span>
          </button>
        )}

        <div className="relative">
          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
            aria-expanded={isOpen}
            className={
              isOpen
                ? "relative w-12 h-12 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white border-2 border-white shadow-[0_8px_22px_rgba(7,94,84,0.42)] flex items-center justify-center transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                : "relative w-14 h-14 bg-transparent flex items-center justify-center drop-shadow-[0_8px_18px_rgba(18,140,126,0.42)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            }
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <RealWhatsAppLogo className="w-14 h-14" />
            )}

            {!isOpen && (
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-4 h-4 rounded-full bg-brand text-[9px] font-extrabold text-gold-light border border-white flex items-center justify-center shadow-xs"
              >
                1
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
