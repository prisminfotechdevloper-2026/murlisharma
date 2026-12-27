"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PANDIT_PAGE_DATA,
  type PanditSpecialization,
} from "@/data/panditPageContent";
import { COMMON_INFO } from "@/data/siteData";
import { buildBookingHref, buildDirectCallHref } from "@/lib/rituals";
import AboutVoicePlayer from "@/components/home/AboutVoicePlayer";
import { InstagramGlyph } from "@/components/shared/InstagramGlyph";

function EditorialMasterySpread({
  spec,
  isHi,
}: {
  spec: PanditSpecialization;
  isHi: boolean;
}) {
  return (
    <div
      key={spec.id}
      className="anim-stage-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8"
    >
      <div className="lg:col-span-7 space-y-5 relative">
        <div className="flex items-baseline gap-4">
          <span
            aria-hidden="true"
            className="font-heading text-4xl sm:text-5xl font-extrabold text-gold/45 leading-none select-none"
          >
            {spec.numeral}
          </span>
          <div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {spec.title}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-saffron mt-0.5">
              {spec.subtitle}
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-ink/90 leading-[1.8]">
          {spec.summary}
        </p>

        <ol className="space-y-3 pt-2 border-t border-border-subtle">
          {spec.methods.map((method, idx) => (
            <li
              key={method}
              className="flex items-baseline gap-3 text-sm text-ink font-medium"
            >
              <span className="font-heading text-xs font-extrabold text-saffron tabular-nums">
                0{idx + 1}.
              </span>
              <span>{method}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:col-span-5 lg:border-l lg:border-border-warm lg:pl-8 space-y-5">
        <div className="space-y-2.5">
          <span className="block text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
            {isHi ? "किन स्थितियों में मार्गदर्शन लें" : "When to Consult"}
          </span>
          <div className="flex flex-wrap gap-2">
            {spec.symptoms.map((symptom) => (
              <span
                key={symptom}
                className="rounded-full bg-surface-warm border border-border-warm px-3.5 py-1.5 text-xs font-bold text-brand"
              >
                {symptom}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <Link
            href={buildBookingHref(spec.linkedRitualId)}
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-6 py-3 shadow-sm"
          >
            <span>{spec.linkedRitualLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PanditJiPageClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const content = PANDIT_PAGE_DATA[lang];
  const [selectedSpecId, setSelectedSpecId] = useState(
    content.specializations[0].id
  );

  const activeSpec =
    content.specializations.find((s) => s.id === selectedSpecId) ??
    content.specializations[0];

  return (
    <div className="w-full">
      {/* 1. Bespoke Ivory Editorial Split Opening */}
      <section className="relative w-full bg-surface pt-6 sm:pt-9 pb-8 sm:pb-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-surface-warm opacity-85 blur-3xl"
        />

        <div className="relative z-10 site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 min-w-0 anim-pose-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-saffron">
              <span>ॐ</span>
              <span>{content.eyebrow}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-brand leading-[1.1] tracking-tight">
                {content.heading}
              </h1>
              <svg
                viewBox="0 0 280 10"
                fill="none"
                className="w-52 sm:w-64 h-2.5"
                aria-hidden="true"
              >
                <path
                  d="M2 8C75 1 205 1 278 8"
                  stroke="#E2A23B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-2xl">
              {content.subHeading}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-brand border-y border-border-subtle py-3">
              {content.stats.map((stat) => (
                <span key={stat.label} className="inline-flex items-baseline gap-1.5">
                  <span className="font-heading font-extrabold text-saffron">
                    {stat.value}
                  </span>
                  <span className="text-ink-muted">{stat.label}</span>
                </span>
              ))}
            </div>

            <div className="pt-1">
              <AboutVoicePlayer />
            </div>
          </div>

          <div className="lg:col-span-5 anim-pose-2">
            <div className="relative mx-auto max-w-[390px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-tl-[130px] rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl bg-surface-tint"
              />
              <div className="relative aspect-[4/5] w-full rounded-tl-[130px] rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-lg bg-surface-warm">
                <Image
                  src="/images/pandit-about.jpg"
                  alt={content.heading}
                  fill
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-cover object-[62%_top]"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gold-light">
                    {content.lineageBadge}
                  </span>
                  <p className="font-heading text-lg font-extrabold">
                    {content.heading}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unboxed Magazine Narrative + Pull Quote */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-y border-border-subtle">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {content.introHeading}
            </h2>
            <div className="space-y-4 text-sm sm:text-[15.5px] text-ink/90 leading-[1.85]">
              {content.introParagraphs.map((para, idx) => (
                <p
                  key={para.slice(0, 28)}
                  className={
                    idx === 0
                      ? "first-letter:font-heading first-letter:text-4xl first-letter:font-extrabold first-letter:text-brand first-letter:mr-1.5"
                      : ""
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-12">
            <blockquote className="pl-6 border-l-[3px] border-saffron space-y-3">
              <Quote className="w-6 h-6 text-gold" aria-hidden="true" />
              <p className="font-heading text-lg sm:text-xl font-bold text-brand leading-relaxed">
                {content.quote}
              </p>
              <footer className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                — {content.heading}
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Hairline Segmented Mastery Explorer */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container space-y-4">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
              {content.masteryEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {content.masteryHeading}
            </h2>
            <p className="text-sm text-ink-muted">{content.masterySub}</p>
          </div>

          <div
            role="tablist"
            aria-label={content.masteryHeading}
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-border-warm pt-4"
          >
            {content.specializations.map((spec) => {
              const isActive = spec.id === activeSpec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSpecId(spec.id)}
                  className={`relative text-left px-3 sm:px-4 py-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? "text-brand"
                      : "text-ink-muted hover:text-brand"
                  }`}
                >
                  <span
                    className={`block font-heading text-[11px] font-extrabold ${
                      isActive ? "text-saffron" : "text-ink-muted/70"
                    }`}
                  >
                    {spec.numeral}
                  </span>
                  <span className="block font-heading text-sm sm:text-base font-bold mt-0.5 truncate">
                    {spec.tabTitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-opacity duration-300 ${
                      isActive
                        ? "opacity-100 bg-gradient-to-r from-brand to-saffron"
                        : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <EditorialMasterySpread spec={activeSpec} isHi={isHi} />
        </div>
      </section>

      {/* 4. Horizontal 4-Station Sankalp Path + Direct Action Strip */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-t border-border-subtle">
        <div className="site-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
                {content.workflowEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
                {content.workflowHeading}
              </h2>
              <p className="text-sm text-ink-muted">{content.workflowSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={buildBookingHref()}
                className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm"
              >
                <span>{content.bookBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildDirectCallHref()}
                className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-brand text-brand hover:bg-brand hover:text-white font-bold text-xs sm:text-sm px-4 py-2.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{content.callBtn}</span>
              </a>
              <a
                href={COMMON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-border-warm bg-white text-brand hover:border-brand font-bold text-xs sm:text-sm px-4 py-2.5"
              >
                <InstagramGlyph className="w-3.5 h-3.5 text-saffron shrink-0" />
                <span>{COMMON_INFO.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${COMMON_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ink-muted hover:text-brand underline decoration-gold underline-offset-4 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-saffron shrink-0" />
                <span>{COMMON_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-4 left-4 right-4 h-[2px] bg-gradient-to-r from-brand/30 via-gold to-brand/30"
            />

            {content.workflowSteps.map((step) => (
              <div key={step.stepNo} className="relative space-y-3 pt-0.5">
                <span className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand text-gold-light font-heading text-xs font-extrabold ring-4 ring-surface-warm">
                  {step.stepNo}
                </span>
                <h3 className="font-heading text-base font-bold text-brand">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-4 border-t border-border-warm/80">
            <div className="md:col-span-5 relative aspect-[16/9] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/gal-pandit-vedic.jpg"
                alt={isHi ? "वैदिक हवन मार्गदर्शन" : "Vedic Havan Guidance"}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            <div className="md:col-span-7 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-brand">
                {content.sankalpTitle}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed max-w-xl">
                {content.sankalpDesc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
