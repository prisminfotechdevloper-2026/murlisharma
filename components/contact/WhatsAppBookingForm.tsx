"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarDays, CheckCircle2, ExternalLink } from "lucide-react";
import type { ContactPageContent } from "@/data/contactContent";
import { HAVAN_PUJA_DATA } from "@/data/havanPujaContent";
import { useBooking } from "@/context/BookingContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";

interface WhatsAppBookingFormProps {
  content: ContactPageContent;
  lang: "hi" | "en";
}

function buildInitialPuja(
  queryPuja: string | null,
  options: { id: string; title: string }[]
) {
  if (queryPuja) {
    const found = options.find((o) => o.id === queryPuja);
    if (found) return found.title;
  }
  return options[0]?.title ?? "";
}

function buildInquiryMessage(params: {
  isHi: boolean;
  name: string;
  phone: string;
  city: string;
  puja: string;
  modeText: string;
  preferredDate: string;
  message: string;
}) {
  const { isHi, name, phone, city, puja, modeText, preferredDate, message } =
    params;
  const lines = isHi
    ? [
        "|| जय माँ बगलामुखी ||",
        "*नई पूजा / हवन बुकिंग पूछताछ*",
        `• नाम: ${name}`,
        `• मोबाइल: ${phone}`,
        city ? `• शहर: ${city}` : null,
        `• सेवा / हवन: ${puja}`,
        `• माध्यम: ${modeText}`,
        preferredDate ? `• संभावित तिथि: ${preferredDate}` : null,
        message ? `• विवरण / प्रश्न: ${message}` : null,
      ]
    : [
        "|| Jai Maa Baglamukhi ||",
        "*New Puja / Havan Inquiry*",
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        city ? `• City: ${city}` : null,
        `• Ritual: ${puja}`,
        `• Mode: ${modeText}`,
        preferredDate ? `• Preferred Date: ${preferredDate}` : null,
        message ? `• Notes: ${message}` : null,
      ];

  return buildWhatsAppUrl(lines.filter(Boolean).join("\n"));
}

export default function WhatsAppBookingForm({
  content,
  lang,
}: WhatsAppBookingFormProps) {
  const isHi = lang === "hi";
  const searchParams = useSearchParams();
  const { selectedRitualId, selectRitual } = useBooking();
  const ritualList = HAVAN_PUJA_DATA[lang].rituals;

  const pujaOptions = [
    ...ritualList.map((r) => ({ id: r.id, title: `${r.title} (${r.price})` })),
    {
      id: "samanya-havan",
      title: isHi ? "सामान्य हवन (₹2,450)" : "Samanya Havan (₹2,450)",
    },
    {
      id: "consultation",
      title: isHi
        ? "कुंडली विश्लेषण / अन्य परामर्श"
        : "Kundli Consultation / Other",
    },
  ];

  const queryPuja = searchParams.get("puja");
  const effectivePujaId = queryPuja ?? selectedRitualId;
  const initialPuja = buildInitialPuja(effectivePujaId, pujaOptions);
  const isAutoSelected = Boolean(
    effectivePujaId && pujaOptions.some((o) => o.id === effectivePujaId)
  );

  const [prevPujaId, setPrevPujaId] = useState<string | null>(effectivePujaId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [selectedPuja, setSelectedPuja] = useState(initialPuja);

  if (prevPujaId !== effectivePujaId) {
    setPrevPujaId(effectivePujaId);
    if (effectivePujaId) {
      const matched = pujaOptions.find((o) => o.id === effectivePujaId);
      if (matched) {
        setSelectedPuja(matched.title);
      }
    }
  }
  const [mode, setMode] = useState<"in-person" | "online">("in-person");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const launchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (launchTimerRef.current) {
        clearTimeout(launchTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!cleanName || digits.length < 10) {
      setErrorMsg(content.validationError);
      return;
    }

    setErrorMsg("");
    const waUrl = buildInquiryMessage({
      isHi,
      name: cleanName,
      phone: phone.trim(),
      city: city.trim(),
      puja: selectedPuja || pujaOptions[0]?.title || "",
      modeText: mode === "in-person" ? content.modeInPerson : content.modeOnline,
      preferredDate,
      message: message.trim(),
    });

    setIsLaunching(true);
    setLaunchedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (launchTimerRef.current) clearTimeout(launchTimerRef.current);
    launchTimerRef.current = setTimeout(() => {
      setIsLaunching(false);
    }, 550);
  };

  return (
    <div className="relative rounded-3xl bg-white border border-border-warm shadow-lg p-5 sm:p-7 lg:p-8 space-y-5">
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-saffron">
          <CalendarDays className="w-4 h-4 text-brand shrink-0" />
          <span>{isHi ? "त्वरित संकल्प फॉर्म" : "Direct Sankalp Form"}</span>
        </span>
        <h2 className="font-heading text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-brand leading-snug">
          {content.formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
          {content.formSub}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="block text-xs font-bold text-ink">
              {content.nameLabel}
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.namePlaceholder}
              className="w-full rounded-xl border border-border-warm bg-surface-soft/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:bg-white focus:outline-none transition-colors"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="block text-xs font-bold text-ink">
              {content.phoneLabel}
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={content.phonePlaceholder}
              className="w-full rounded-xl border border-border-warm bg-surface-soft/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:bg-white focus:outline-none transition-colors"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="block text-xs font-bold text-ink">
              {content.cityLabel}
            </span>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={content.cityPlaceholder}
              className="w-full rounded-xl border border-border-warm bg-surface-soft/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:bg-white focus:outline-none transition-colors"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="block text-xs font-bold text-ink">
              {content.dateLabel}
            </span>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-surface-soft/60 px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none transition-colors"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between gap-2 text-xs font-bold text-ink">
            <span>{content.pujaLabel}</span>
            {isAutoSelected && (
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-warm border border-gold/80 px-2 py-0.5 text-[10px] font-bold text-brand">
                <CheckCircle2 className="w-3 h-3 text-saffron shrink-0" />
                {isHi ? "स्वतः चयनित" : "Auto-selected"}
              </span>
            )}
          </span>
          <select
            value={selectedPuja}
            onChange={(e) => {
              const nextTitle = e.target.value;
              setSelectedPuja(nextTitle);
              const matched = pujaOptions.find((o) => o.title === nextTitle);
              if (matched) {
                selectRitual(matched.id);
              }
            }}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-semibold text-brand focus:border-brand focus:bg-white focus:outline-none transition-colors ${
              isAutoSelected
                ? "border-gold bg-surface-soft ring-2 ring-gold/25"
                : "border-border-warm bg-surface-soft/60"
            }`}
          >
            {pujaOptions.map((opt) => (
              <option key={opt.id} value={opt.title}>
                {opt.title}
              </option>
            ))}
          </select>
        </label>

        {/* Animated Sankalp Mode Selector */}
        <div className="space-y-1.5">
          <span className="block text-xs font-bold text-ink">
            {content.modeLabel}
          </span>
          <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-surface-warm/80 p-1.5 border border-border-subtle">
            <button
              type="button"
              onClick={() => setMode("in-person")}
              className={`rounded-xl py-2 px-3 text-xs sm:text-sm font-bold transition-[background-color,color,box-shadow,transform] duration-300 cursor-pointer active:scale-95 ${
                mode === "in-person"
                  ? "bg-brand text-white shadow-sm"
                  : "text-ink-muted hover:text-brand"
              }`}
            >
              {content.modeInPerson}
            </button>
            <button
              type="button"
              onClick={() => setMode("online")}
              className={`rounded-xl py-2 px-3 text-xs sm:text-sm font-bold transition-[background-color,color,box-shadow,transform] duration-300 cursor-pointer active:scale-95 ${
                mode === "online"
                  ? "bg-brand text-white shadow-sm"
                  : "text-ink-muted hover:text-brand"
              }`}
            >
              {content.modeOnline}
            </button>
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="block text-xs font-bold text-ink">
            {content.messageLabel}
          </span>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={content.messagePlaceholder}
            className="w-full rounded-xl border border-border-warm bg-surface-soft/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:bg-white focus:outline-none transition-colors resize-none"
          />
        </label>

        {errorMsg && (
          <p role="alert" className="text-xs font-bold text-brand">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className={`group relative overflow-hidden w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-extrabold text-sm sm:text-base py-3.5 px-6 border border-white/40 shadow-[0_10px_26px_rgba(18,140,126,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-[transform,filter] hover:brightness-105 active:scale-[0.98] cursor-pointer ${
            isLaunching ? "anim-nav-arc-hop" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 nav-cta-sweep-hover"
          />
          <WhatsAppBrandGlyph className="relative z-10 w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
          <span className="relative z-10">
            {isLaunching ? content.sendingBtn : content.submitBtn}
          </span>
        </button>
      </form>

      {launchedUrl && (
        <div className="rounded-2xl bg-surface-soft border border-gold/70 p-4 space-y-2.5 anim-panel-fade">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-brand">
            <CheckCircle2 className="w-4 h-4 text-whatsapp shrink-0 mt-0.5" />
            <p>{content.redirectNotice}</p>
          </div>
          <a
            href={launchedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs px-4 py-2 transition-colors"
          >
            <span>{content.manualWaBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
