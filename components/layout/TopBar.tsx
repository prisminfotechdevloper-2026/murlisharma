"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const HINDI_BAGLAMUKHI_MANTRA =
  "॥ ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥   •   ॥ जय माँ बगलामुखी, नलखेड़ा धाम ॥";

export default function TopBar() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  return (
    <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] border-b border-[#FBBF24]/60 text-white shadow-xs overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-4 py-1.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Left: Chalta Hua Hindi Baglamukhi Mantra */}
        <div className="relative flex-1 min-w-0 overflow-hidden">
          <div className="anim-mantra-marquee font-heading font-bold text-[#FFFBEB] tracking-wide">
            ✦ {HINDI_BAGLAMUKHI_MANTRA} ✦
          </div>
        </div>

        {/* Right: Call & WhatsApp */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={`tel:${COMMON_INFO.phone}`}
            className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#FDE68A] transition"
          >
            <span className="w-5 h-5 rounded-full bg-white/20 border border-white/40 text-white flex items-center justify-center shrink-0">
              <Phone className="w-3 h-3 fill-white" />
            </span>
            <span className="hidden sm:inline">{COMMON_INFO.phoneFormatted}</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-3 py-1 rounded-full text-xs shadow-2xs transition"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>{content.whatsappLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}