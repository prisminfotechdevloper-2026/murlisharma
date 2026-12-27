"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Clock, Landmark, Video } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HAVAN_PUJA_DATA, type RitualCatalogItem } from "@/data/havanPujaContent";
import { PUJA_PAGE_DATA, type PujaFaqItem } from "@/data/pujaPageContent";
import {
  buildBookingHref,
  getRitualsByCategory,
  type RitualCategory,
} from "@/lib/rituals";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import TierShowcaseBand from "@/components/puja/TierShowcaseBand";
import { RitualBadgeIcon } from "@/components/home/RitualBadgeIcon";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";

function RitualLedgerRow({
  ritual,
  isOpen,
  isHi,
  onToggle,
}: {
  ritual: RitualCatalogItem;
  isOpen: boolean;
  isHi: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border-warm/80 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-4 px-2 sm:px-3 flex items-center justify-between gap-3 text-left group cursor-pointer hover:bg-surface-warm/50 transition-colors rounded-xl"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isOpen
                ? "bg-brand text-gold-light"
                : "bg-surface-tint text-brand group-hover:bg-brand group-hover:text-white"
            }`}
          >
            <RitualBadgeIcon iconKey={ritual.iconKey} isSelected={isOpen} />
          </span>

          <div className="min-w-0">
            <h3 className="font-heading text-base sm:text-lg font-extrabold text-brand truncate">
              {ritual.title}
            </h3>
            <p className="text-xs text-ink-muted truncate">{ritual.badge}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="text-right">
            <span className="block font-heading text-sm sm:text-base font-extrabold text-saffron tabular-nums">
              {ritual.price}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-ink-muted">
              <Clock className="w-3 h-3" />
              {ritual.duration}
            </span>
          </div>

          <ChevronDown
            aria-hidden="true"
            className={`w-4 h-4 text-brand transition-transform duration-300 ${
              isOpen ? "rotate-180 text-saffron" : "rotate-0"
            }`}
          />
        </div>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-2 sm:px-3 pb-6 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 relative aspect-[16/10] rounded-2xl overflow-hidden bg-surface-soft">
              <Image
                src={ritual.image}
                alt={ritual.title}
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover object-[center_25%]"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm text-ink/90 leading-relaxed">
                {ritual.tagline}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                {ritual.processSteps.map((step) => (
                  <div
                    key={step.stepNo}
                    className="border-l-2 border-gold pl-3 space-y-0.5"
                  >
                    <span className="block font-heading text-[11px] font-extrabold text-saffron">
                      {step.stepNo}
                    </span>
                    <p className="font-heading text-xs font-bold text-brand">
                      {step.title}
                    </p>
                    <p className="text-[11px] text-ink-muted leading-snug">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(ritual.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-bold text-xs px-4 py-2 shadow-xs hover:brightness-105"
                >
                  <WhatsAppBrandGlyph className="w-3.5 h-3.5 shrink-0" />
                  <span>{isHi ? "WhatsApp बुकिंग" : "WhatsApp Inquiry"}</span>
                </a>

                <Link
                  href={buildBookingHref(ritual.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:text-saffron underline decoration-gold underline-offset-4 transition-colors"
                >
                  <span>{isHi ? "तिथि व संकल्प फ़ॉर्म भरें" : "Schedule via Form"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqLineRow({
  faq,
  isOpen,
  onToggle,
}: {
  faq: PujaFaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border-warm">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left py-4 flex items-center justify-between gap-4 cursor-pointer group"
      >
        <span className="font-heading text-sm sm:text-base font-bold text-brand group-hover:text-saffron transition-colors">
          {faq.question}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-saffron shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-xs sm:text-sm text-ink-muted leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PujaHavanPageClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const pageData = PUJA_PAGE_DATA[lang];

  const [sankalpMode, setSankalpMode] = useState<"in-person" | "online">(
    "in-person"
  );
  const [filterId, setFilterId] = useState<RitualCategory>("all");
  const [openRitualId, setOpenRitualId] = useState<string | null>(
    HAVAN_PUJA_DATA[lang].rituals[0]?.id ?? null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    pageData.faqs[0]?.id ?? null
  );

  const visibleRituals = getRitualsByCategory(lang, filterId);

  const handleFilterChange = (nextFilter: RitualCategory) => {
    setFilterId(nextFilter);
    const nextList = getRitualsByCategory(lang, nextFilter);
    setOpenRitualId(nextList[0]?.id ?? null);
  };

  return (
    <div className="w-full">
      {/* 1. Split Atmospheric Sacred Fire Opening */}
      <section className="w-full bg-surface pt-6 sm:pt-9 pb-8 sm:pb-12">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0 anim-pose-1">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-saffron">
              <span>ॐ</span>
              <span>{pageData.eyebrow}</span>
            </span>

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand leading-[1.12]">
              {pageData.heading}
            </h1>

            <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-2xl">
              {pageData.subHeading}
            </p>

            {/* Live Sankalp Mode Toggle */}
            <div className="space-y-3 pt-1">
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-surface-warm border border-border-warm p-1">
                <button
                  type="button"
                  onClick={() => setSankalpMode("in-person")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    sankalpMode === "in-person"
                      ? "bg-brand text-white shadow-xs"
                      : "text-brand hover:text-saffron"
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5 shrink-0" />
                  <span>{pageData.modeInPersonLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSankalpMode("online")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    sankalpMode === "online"
                      ? "bg-brand text-white shadow-xs"
                      : "text-brand hover:text-saffron"
                  }`}
                >
                  <Video className="w-3.5 h-3.5 shrink-0" />
                  <span>{pageData.modeOnlineLabel}</span>
                </button>
              </div>

              <p
                key={sankalpMode}
                className="anim-panel-fade text-xs sm:text-sm text-ink-muted pl-4 border-l-2 border-saffron leading-relaxed max-w-xl"
              >
                {sankalpMode === "in-person"
                  ? pageData.modeInPersonDesc
                  : pageData.modeOnlineDesc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 anim-pose-2">
            <div className="relative aspect-[5/4] rounded-tl-[96px] rounded-br-[96px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-lg border border-gold/45">
              <Image
                src="/images/hero-havan-1.jpg"
                alt={pageData.heading}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6-Station Horizontal Intensity Comparator */}
      <TierShowcaseBand content={pageData} isHi={isHi} />

      {/* 3. Interactive 12-Ritual Accordion Ledger */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border-warm pb-5">
            <div className="max-w-2xl space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
                {pageData.catalogEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
                {pageData.catalogHeading}
              </h2>
              <p className="text-sm text-ink-muted">{pageData.catalogSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {pageData.filters.map((f) => {
                const isActive = filterId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFilterChange(f.id)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-brand text-white border-brand"
                        : "bg-surface-warm/70 text-brand border-border-warm hover:border-brand/60"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-border-warm/60">
            {visibleRituals.map((ritual) => (
              <RitualLedgerRow
                key={ritual.id}
                ritual={ritual}
                isOpen={openRitualId === ritual.id}
                isHi={isHi}
                onToggle={() =>
                  setOpenRitualId((prev) =>
                    prev === ritual.id ? null : ritual.id
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Unboxed Services + FAQ Split */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-t border-border-subtle">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="space-y-2">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-brand">
                {pageData.otherHeading}
              </h2>
              <ul className="space-y-2 pt-1 text-sm text-ink/90">
                {pageData.otherServices.map((service, idx) => (
                  <li key={service} className="flex items-baseline gap-2.5">
                    <span className="font-heading text-xs font-extrabold text-saffron tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={buildBookingHref("consultation")}
              className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm"
            >
              <span>{pageData.bookBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-brand">
              {pageData.faqHeading}
            </h2>
            <div className="border-t border-border-warm">
              {pageData.faqs.map((faq) => (
                <FaqLineRow
                  key={faq.id}
                  faq={faq}
                  isOpen={openFaqId === faq.id}
                  onToggle={() =>
                    setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
