"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import WhatsAppMiniChat, {
  WhatsAppBrandGlyph,
} from "@/components/layout/WhatsAppMiniChat";

interface WhatsAppFloatProps {
  revealOnScroll?: boolean;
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
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>{isHi ? "पंडित जी से बात करें" : "Chat with Pandit Ji"}</span>
          </button>
        )}

        <div className="relative">
          {isVisible && !isOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping [animation-duration:2.6s]"
            />
          )}

          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
            aria-expanded={isOpen}
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#2EE573] via-[#25D366] to-[#128C7E] text-white border-2 border-white/90 shadow-[0_10px_28px_rgba(18,140,126,0.48),inset_0_1px_1px_rgba(255,255,255,0.55)] flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <WhatsAppBrandGlyph className="w-7 h-7 drop-shadow-xs" />
            )}

            {!isOpen && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-brand text-[9px] font-extrabold text-gold-light border border-white flex items-center justify-center shadow-xs"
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
