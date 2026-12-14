"use client";

import React from "react";
import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

interface MobileActionBarProps {
  onOpenBooking: () => void;
}

export default function MobileActionBar({ onOpenBooking }: MobileActionBarProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t-2 border-[#EA580C] px-2.5 py-2 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 text-xs font-extrabold">
        <a
          href={`tel:${COMMON_INFO.phone}`}
          className="flex items-center justify-center gap-1 bg-[#7C2D12] text-white py-2 rounded-lg"
        >
          <Phone className="w-3.5 h-3.5 fill-white" />
          <span>{lang === "hi" ? "कॉल" : "Call"}</span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1 bg-[#22C55E] text-white py-2 rounded-lg"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex items-center justify-center gap-1 bg-[#EA580C] text-white py-2 rounded-lg cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === "hi" ? "बुक करें" : "Book"}</span>
        </button>
      </div>
    </div>
  );
}