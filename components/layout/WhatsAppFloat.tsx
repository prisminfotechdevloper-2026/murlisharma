"use client";

import React, { useSyncExternalStore } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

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

function WhatsAppBrandIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.354.614 4.651 1.78 6.675L2.56 29.333l6.824-1.79a13.276 13.276 0 0 0 6.62 1.79h.006c7.363 0 13.337-5.974 13.337-13.337 0-3.562-1.388-6.91-3.908-9.428a13.247 13.247 0 0 0-9.431-3.901zm7.78 18.963c-.325.915-1.883 1.748-2.63 1.86-.67.1-1.519.142-2.452-.155-.565-.18-1.29-.419-2.22-.819-3.906-1.686-6.458-5.616-6.654-5.876-.195-.26-1.588-2.112-1.588-4.028 0-1.917 1.004-2.86 1.361-3.25.357-.39.778-.487 1.038-.487.26 0 .52.003.747.014.24.012.56-.091.876.669.325.78 1.103 2.691 1.2 2.886.098.195.163.422.033.682-.13.26-.195.422-.39.65-.195.227-.41.507-.585.682-.195.195-.398.406-.171.796.227.39 1.009 1.664 2.167 2.695 1.488 1.326 2.743 1.737 3.133 1.932.39.195.617.163.844-.098.227-.26.974-1.136 1.234-1.526.26-.39.52-.325.876-.195.357.13 2.273 1.072 2.663 1.267.39.195.65.292.747.455.098.163.098.942-.227 1.857z" />
    </svg>
  );
}

export default function WhatsAppFloat({
  revealOnScroll = false,
}: WhatsAppFloatProps) {
  const hasScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledPastHeroSnapshot,
    () => false
  );

  const isVisible = !revealOnScroll || hasScrolled;

  const waHref = buildWhatsAppUrl(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  );

  return (
    <div
      className={`fixed bottom-20 lg:bottom-5 right-4 z-40 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-6 scale-75 pointer-events-none"
      }`}
      aria-hidden={!isVisible}
    >
      

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isVisible ? 0 : -1}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="relative w-13 h-13 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white border-2 border-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <WhatsAppBrandIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
