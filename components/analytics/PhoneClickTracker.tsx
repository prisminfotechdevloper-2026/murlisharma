"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function PhoneClickTracker() {
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        const payload = {
          event_category: "conversion",
          event_label: href,
          phone_number: href.replace("tel:", ""),
        };
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "phone_call_click", ...payload });
        if (typeof window.gtag === "function") {
          window.gtag("event", "phone_call_click", payload);
        }
      } else if (href.includes("wa.me/")) {
        const payload = {
          event_category: "conversion",
          event_label: href,
        };
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "whatsapp_click", ...payload });
        if (typeof window.gtag === "function") {
          window.gtag("event", "whatsapp_click", payload);
        }
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return null;
}
