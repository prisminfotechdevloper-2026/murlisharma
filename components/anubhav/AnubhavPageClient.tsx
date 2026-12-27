"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  TESTIMONIALS_DATA,
  type DevoteeTestimonial,
} from "@/data/testimonialsContent";
import {
  ANUBHAV_PAGE_DATA,
  type AnubhavCategoryId,
} from "@/data/anubhavContent";
import { buildBookingHref } from "@/lib/rituals";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";

function CaseLedgerEntry({
  item,
  problemLabel,
  solutionLabel,
  ritualId,
  inquireBtn,
}: {
  item: DevoteeTestimonial;
  problemLabel: string;
  solutionLabel: string;
  ritualId: string;
  inquireBtn: string;
}) {
  return (
    <article className="anim-stage-reveal py-5 flex flex-col justify-between gap-3.5 border-b border-border-warm min-w-0">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-lg sm:text-xl font-extrabold text-brand">
              {item.name}
            </h3>
            <p className="text-xs font-semibold text-ink-muted">
              {item.city} •{" "}
              <span className="text-saffron">{item.havanPerformed}</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand shrink-0">
            <BadgeCheck className="w-3.5 h-3.5 text-saffron" />
            <span>{item.verifiedLabel}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1 min-w-0">
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-ink-muted">
              {problemLabel}
            </span>
            <p className="text-xs sm:text-[13.5px] text-ink/85 leading-relaxed">
              {item.problem}
            </p>
          </div>

          <div className="sm:border-l sm:border-gold/60 sm:pl-4 space-y-1 min-w-0">
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-saffron">
              {solutionLabel}
            </span>
            <p className="text-xs sm:text-[13.5px] text-ink font-medium leading-relaxed">
              {item.solution}
            </p>
          </div>
        </div>
      </div>

      <div>
        <Link
          href={buildBookingHref(ritualId)}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:text-saffron underline decoration-gold underline-offset-4 transition-colors"
        >
          <span>{inquireBtn}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default function AnubhavPageClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const pageData = ANUBHAV_PAGE_DATA[lang];
  const testimonials = TESTIMONIALS_DATA[lang];

  const [category, setCategory] = useState<AnubhavCategoryId>("all");
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const spotlight =
    pageData.spotlights[spotlightIdx] ?? pageData.spotlights[0];
  const spotlightCount = pageData.spotlights.length;

  const visibleItems =
    category === "all"
      ? testimonials.items
      : testimonials.items.filter(
          (item) => pageData.storyCategoryMap[item.id] === category
        );

  const directWa = buildWhatsAppUrl(
    isHi
      ? "जय माँ बगलामुखी! मैंने भक्तों के अनुभव पढ़े और अपनी समस्या के समाधान हेतु हवन जानकारी लेना चाहता हूँ।"
      : "Jai Maa Baglamukhi! I read the devotee experiences and would like guidance on the right Havan."
  );

  return (
    <div className="w-full">
      {/* 1. Warm Ivory-Saffron Proof Header */}
      <section className="w-full bg-surface-warm pt-6 sm:pt-9 pb-6 border-b border-border-warm">
        <div className="site-container space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2 anim-pose-1 min-w-0">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-saffron">
                <span>ॐ</span>
                <span>{pageData.eyebrow}</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand leading-tight">
                {pageData.heading}
              </h1>
              <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                {pageData.subHeading}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-end anim-pose-2">
              <div className="flex -space-x-3">
                {pageData.spotlights.map((sp) => (
                  <div
                    key={sp.id}
                    className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm bg-surface-soft"
                  >
                    <Image
                      src={sp.image}
                      alt={sp.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <div className="text-xs leading-tight">
                <span className="block font-heading font-extrabold text-brand">
                  9+ {isHi ? "सत्यापित केस" : "Verified Cases"}
                </span>
                <span className="text-ink-muted">
                  {isHi ? "प्रत्यक्ष व लाइव संकल्प" : "In-person & Live"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pageData.filters.map((f) => {
              const isActive = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  aria-pressed={isActive}
                  className={`anim-cta-windup rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold border cursor-pointer ${
                    isActive
                      ? "bg-brand text-white border-brand shadow-xs"
                      : "bg-white text-brand border-border-warm hover:border-brand/60"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Devotee Portrait Spotlight Stage */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-brand">
              {pageData.spotlightHeading}
            </h2>

            <div className="inline-flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSpotlightIdx(
                    (spotlightIdx - 1 + spotlightCount) % spotlightCount
                  )
                }
                aria-label={isHi ? "पिछला अनुभव" : "Previous spotlight"}
                className="anim-cta-windup w-8 h-8 rounded-full border border-border-warm bg-white hover:border-brand text-brand flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-heading text-xs font-extrabold text-brand tabular-nums px-1">
                0{spotlightIdx + 1} / 0{spotlightCount}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSpotlightIdx((spotlightIdx + 1) % spotlightCount)
                }
                aria-label={isHi ? "अगला अनुभव" : "Next spotlight"}
                className="anim-cta-windup w-8 h-8 rounded-full border border-border-warm bg-white hover:border-brand text-brand flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            key={spotlight.id}
            className="anim-stage-reveal flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 lg:gap-10 rounded-3xl bg-surface-warm/65 border border-border-warm p-5 sm:p-7"
          >
            <div className="relative w-44 h-52 sm:w-48 sm:h-56 shrink-0 rounded-2xl overflow-hidden border-2 border-gold/60 shadow-md bg-white">
              <Image
                src={spotlight.image}
                alt={spotlight.name}
                fill
                sizes="(max-width: 640px) 180px, 200px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-4 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-border-warm px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-saffron">
                  {spotlight.ritual}
                </span>
              </div>

              <blockquote className="pl-4 sm:pl-5 border-l-[3px] border-saffron space-y-1.5">
                <Quote className="w-5 h-5 text-gold" aria-hidden="true" />
                <p className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-brand leading-relaxed">
                  “{spotlight.quote}”
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-subtle">
                <div>
                  <p className="font-heading text-base font-extrabold text-brand">
                    {spotlight.name}
                  </p>
                  <p className="text-xs text-ink-muted">{spotlight.city}</p>
                </div>

                <Link
                  href={buildBookingHref(spotlight.ritualId)}
                  className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm"
                >
                  <span>{pageData.inquireRitualBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open 2-Column Case Outcomes Ledger */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-y border-border-subtle">
        <div className="site-container space-y-4">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {testimonials.heading}
            </h2>
            <p className="text-sm text-ink-muted">{testimonials.subHeading}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 border-t border-border-warm">
            {visibleItems.map((item) => (
              <CaseLedgerEntry
                key={item.id}
                item={item}
                problemLabel={testimonials.problemLabel}
                solutionLabel={testimonials.solutionLabel}
                ritualId={
                  pageData.storyRitualMap[item.id] ?? "vishesh-havan"
                }
                inquireBtn={pageData.inquireRitualBtn}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Borderless 3-Pillar Commitments + Inline Action Row */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {pageData.guarantees.map((g, idx) => (
              <div key={g.title} className="space-y-1.5">
                <span className="font-heading text-2xl font-extrabold text-gold block">
                  0{idx + 1}
                </span>
                <h3 className="font-heading text-base font-extrabold text-brand">
                  {g.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {g.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-border-warm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <h3 className="font-heading text-xl font-extrabold text-brand">
                {pageData.shareExperienceTitle}
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted">
                {pageData.shareExperienceSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href={buildBookingHref()}
                className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm"
              >
                <span>{pageData.shareExperienceBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-bold text-xs sm:text-sm px-4 py-2.5 hover:brightness-105 shadow-sm"
              >
                <WhatsAppBrandGlyph className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
