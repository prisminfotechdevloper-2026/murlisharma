"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Phone, Send, X } from "lucide-react";
import { COMMON_INFO } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppBrandGlyph({
  className = "w-7 h-7",
}: {
  className?: string;
}) {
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

interface QuickTopic {
  id: string;
  chipLabel: string;
  userMessage: string;
  replyHint: string;
}

const CHAT_COPY = {
  hi: {
    name: "पंडित मुरली मनोहर शर्मा जी",
    status: "ऑनलाइन • तुरंत मार्गदर्शन",
    today: "आज",
    greetingTitle: "|| जय माँ बगलामुखी ||",
    greetingBody:
      "नमस्कार! किस पूजा, हवन या अनुष्ठान के बारे में जानकारी चाहिए? नीचे विषय चुनें या अपना संदेश लिखें:",
    placeholder: "अपना नाम या प्रश्न लिखें...",
    openWaBtn: "सीधे WhatsApp चैट खोलें",
    fullFormBtn: "पूरा बुकिंग फॉर्म",
    topics: [
      {
        id: "samanya-vishesh",
        chipLabel: "सामान्य / विशेष हवन",
        userMessage: "मुझे सामान्य (₹2,450) या विशेष हवन (₹5,600) की जानकारी चाहिए।",
        replyHint:
          "अवधि 1–1.5 घंटे व समस्त सामग्री शामिल है। अपना नाम व संभावित तिथि नीचे भेजें।",
      },
      {
        id: "lal-mirch",
        chipLabel: "लाल मिर्च हवन (51 औषधि)",
        userMessage:
          "मुझे शत्रु बाधा / कोर्ट विजय हेतु स्पेशल लाल मिर्च हवन (₹21,000) की बुकिंग करनी है।",
        replyHint:
          "2.5–3 घंटे का विशेष तंत्रोक्त हवन (पूर्ण गोपनीयता)। स्लॉट जानने हेतु WhatsApp करें।",
      },
      {
        id: "mahavishesh",
        chipLabel: "महाविशेष 41-औषधि हवन",
        userMessage:
          "मुझे ग्रह दोष व संकट निवारण हेतु महाविशेष हवन (₹11,700) कराना है।",
        replyHint:
          "41 दुर्लभ औषधियों से 2 घंटे का हवन। प्रत्यक्ष या ऑनलाइन संकल्प उपलब्ध है।",
      },
      {
        id: "kundli-online",
        chipLabel: "कुंडली / ऑनलाइन संकल्प",
        userMessage: "मुझे कुंडली विश्लेषण व ऑनलाइन वीडियो संकल्प की जानकारी चाहिए।",
        replyHint:
          "जन्म तिथि, समय व स्थान भेजकर सीधे पंडित जी से सटीक मार्गदर्शन प्राप्त करें।",
      },
    ] as QuickTopic[],
  },
  en: {
    name: "Pandit Murli Manohar Sharma Ji",
    status: "Online • Nalkheda Dham Desk",
    today: "TODAY",
    greetingTitle: "|| Jai Maa Baglamukhi ||",
    greetingBody:
      "Namaskar! Pick a ritual topic below or type your question to connect straight on WhatsApp:",
    placeholder: "Type your name or question...",
    openWaBtn: "Open WhatsApp Chat",
    fullFormBtn: "Full Booking Form",
    topics: [
      {
        id: "samanya-vishesh",
        chipLabel: "Samanya / Vishesh Havan",
        userMessage: "I want details for Samanya (₹2,450) or Vishesh Havan (₹5,600).",
        replyHint:
          "Takes ~1–1.5 hrs with full Samagri arranged. Send your name & preferred date below.",
      },
      {
        id: "lal-mirch",
        chipLabel: "Lal Mirch Havan (51 Herbs)",
        userMessage:
          "I want to inquire about 51-Herb Lal Mirch Havan (₹21,000) for protection / court relief.",
        replyHint:
          "2.5–3 hr Tantrokta ritual with strict confidentiality. Tap below to confirm a slot.",
      },
      {
        id: "mahavishesh",
        chipLabel: "Maha Vishesh (41 Herbs)",
        userMessage:
          "I want to book Maha Vishesh 41-Herb Havan (₹11,700) for planetary relief.",
        replyHint:
          "2-hr Havan with 41 rare herbs — available both in-person & live online.",
      },
      {
        id: "kundli-online",
        chipLabel: "Kundli / Online Sankalp",
        userMessage: "I need Kundli consultation & live online Sankalp details.",
        replyHint:
          "Share your birth date, time & place on WhatsApp for direct guidance from Pandit Ji.",
      },
    ] as QuickTopic[],
  },
};

function ChatHeader({
  name,
  status,
  isHi,
  onClose,
}: {
  name: string;
  status: string;
  isHi: boolean;
  onClose: () => void;
}) {
  return (
    <div className="bg-gradient-to-r from-[#075E54] via-[#0B6E63] to-[#128C7E] text-white px-4 py-3 flex items-center justify-between gap-2.5">
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white/75 shrink-0 bg-surface-warm shadow-sm">
          <Image
            src="/images/pandit-ji.png"
            alt={name}
            fill
            sizes="44px"
            className="object-cover object-[50%_14%] scale-[2.25]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] ring-2 ring-[#075E54]"
          />
        </div>

        <div className="min-w-0">
          <p className="font-heading text-sm font-bold leading-tight flex items-center gap-1 truncate">
            <span className="truncate">{name}</span>
            <BadgeCheck
              className="w-4 h-4 text-[#7DF9B8] shrink-0"
              aria-label="Verified"
            />
          </p>
          <p className="text-[11px] text-white/90 truncate">{status}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <a
          href={`tel:+91${COMMON_INFO.phone}`}
          aria-label={isHi ? "सीधे कॉल करें" : "Call Pandit Ji"}
          title={COMMON_INFO.phoneFormatted}
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
        >
          <Phone className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label={isHi ? "चैट बंद करें" : "Close chat"}
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

interface WhatsAppMiniChatProps {
  isHi: boolean;
  onClose: () => void;
}

export default function WhatsAppMiniChat({
  isHi,
  onClose,
}: WhatsAppMiniChatProps) {
  const copy = CHAT_COPY[isHi ? "hi" : "en"];
  const [draft, setDraft] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<QuickTopic | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleTopicPick = (topic: QuickTopic) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSelectedTopic(topic);
    setDraft(topic.userMessage);
    setIsTyping(true);
    timerRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 420);
  };

  const openWhatsAppWithText = (customText?: string) => {
    const fallback = isHi
      ? "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
      : "Jai Maa Baglamukhi! I would like to inquire about Puja / Havan.";
    const payload = (customText ?? draft).trim() || fallback;
    window.open(buildWhatsAppUrl(payload), "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    openWhatsAppWithText();
  };

  return (
    <aside
      aria-label={isHi ? "WhatsApp चैट सहायता" : "WhatsApp chat assistant"}
      className="w-[min(356px,calc(100vw-2rem))] rounded-2xl overflow-hidden bg-white shadow-[0_20px_56px_rgba(0,0,0,0.26)] border border-black/10 anim-panel-fade"
    >
      <ChatHeader
        name={copy.name}
        status={copy.status}
        isHi={isHi}
        onClose={onClose}
      />

      {/* Authentic WhatsApp Chat Feed */}
      <div className="relative bg-[#EFEAE2] px-3.5 py-3 space-y-2.5 max-h-[310px] overflow-y-auto">
        <div className="flex justify-center">
          <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-ink-muted shadow-2xs">
            {copy.today}
          </span>
        </div>

        {/* Incoming Greeting Bubble */}
        <div className="relative bg-white rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs text-xs sm:text-[13px] text-ink leading-relaxed max-w-[92%]">
          <p className="font-bold text-[#075E54] text-[11px] mb-0.5">
            {copy.greetingTitle}
          </p>
          <p>{copy.greetingBody}</p>
          <span className="block text-right text-[10px] text-[#53BDEB] font-bold mt-1">
            ✓✓
          </span>
        </div>

        {/* Interactive Selected Topic Thread */}
        {selectedTopic && (
          <div className="space-y-2 flex flex-col">
            <div className="self-end bg-[#D9FDD3] rounded-2xl rounded-tr-xs px-3.5 py-2 shadow-2xs text-xs text-ink leading-snug max-w-[88%] anim-panel-fade">
              <p>{selectedTopic.userMessage}</p>
              <span className="block text-right text-[10px] text-[#53BDEB] font-bold mt-0.5">
                ✓✓
              </span>
            </div>

            {isTyping ? (
              <div className="self-start bg-white rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#128C7E] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#128C7E] animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#128C7E] animate-bounce [animation-delay:300ms]" />
              </div>
            ) : (
              <div className="self-start bg-white rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs text-xs text-ink leading-relaxed max-w-[92%] space-y-2 anim-panel-fade">
                <p>{selectedTopic.replyHint}</p>
                <button
                  type="button"
                  onClick={() => openWhatsAppWithText(draft)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-[11px] px-3 py-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <span>{copy.openWaBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quick Topic Pills */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {copy.topics.map((topic) => {
            const active = selectedTopic?.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleTopicPick(topic)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer border shadow-2xs ${
                  active
                    ? "bg-[#075E54] text-white border-[#075E54]"
                    : "bg-white/95 hover:bg-white text-[#075E54] border-[#128C7E]/25"
                }`}
              >
                {topic.chipLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Message Composer & Contact Page Shortcut */}
      <div className="bg-[#F0F2F5] border-t border-black/5">
        <form onSubmit={handleSubmit} className="px-3 pt-2.5 pb-1.5 flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={copy.placeholder}
            className="flex-1 min-w-0 rounded-full bg-white px-3.5 py-2 text-xs text-ink placeholder:text-ink-muted/65 border border-black/10 focus:outline-none focus:border-[#128C7E]"
          />
          <button
            type="submit"
            aria-label={copy.openWaBtn}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2EE573] via-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-sm hover:brightness-105 active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4 translate-x-0.5" />
          </button>
        </form>

        <div className="px-3.5 pb-2 flex items-center justify-between text-[10px] text-ink-muted">
          <span>{isHi ? "तुरंत WhatsApp कनेक्ट" : "Instant WhatsApp Connect"}</span>
          <Link
            href="/contact"
            onClick={onClose}
            className="font-bold text-[#075E54] hover:underline inline-flex items-center gap-0.5"
          >
            <span>{copy.fullFormBtn}</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
