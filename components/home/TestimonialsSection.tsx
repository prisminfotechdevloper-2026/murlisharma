"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Flame,
  Heart,
  Star,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TESTIMONIALS_DATA } from "@/data/testimonialsContent";
import { useInfiniteLoopSlider } from "@/hooks/useInfiniteLoopSlider";

const TRUST_METRICS = {
  hi: [
    { id: "exp", value: "15+", label: "वर्षों का अनुभव", Icon: Award },
    { id: "pujas", value: "10,000+", label: "संपन्न पूजा-हवन", Icon: Heart },
    { id: "devotees", value: "50K+", label: "संतुष्ट श्रद्धालु", Icon: Users },
    { id: "rating", value: "4.9★", label: "गूगल रेटिंग", Icon: Star },
  ],
  en: [
    { id: "exp", value: "15+", label: "YEARS EXPERIENCE", Icon: Award },
    { id: "pujas", value: "10,000+", label: "PUJAS PERFORMED", Icon: Heart },
    { id: "devotees", value: "50K+", label: "HAPPY DEVOTEES", Icon: Users },
    { id: "rating", value: "4.9★", label: "GOOGLE RATING", Icon: Star },
  ],
} as const;

function TrustMetricsRow({ lang }: { lang: "hi" | "en" }) {
  const stats = TRUST_METRICS[lang];
  return (
    <div className="w-full rounded-2xl bg-white border border-border-warm/90 px-2 py-3.5 sm:px-6 sm:py-5 shadow-[0_12px_30px_-18px_rgba(124,10,10,0.14)] grid grid-cols-4 divide-x divide-border-subtle">
      {stats.map(({ id, value, label, Icon }) => (
        <div
          key={id}
          className="group flex flex-col items-center justify-center text-center px-1.5 sm:px-4 space-y-1 sm:space-y-1.5"
        >
          <span className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-surface-warm border border-border-subtle flex items-center justify-center text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
            <Icon
              className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.9]"
              aria-hidden="true"
            />
          </span>
          <span className="font-heading text-base sm:text-2xl font-extrabold text-ink leading-none tracking-tight tabular-nums pt-0.5 whitespace-nowrap">
            {value}
          </span>
          <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-ink-muted leading-tight">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const { lang } = useLanguage();
  const data = TESTIMONIALS_DATA[lang];
  const isHi = lang === "hi";

  const items = data.items;
  const loopItems = [
    ...items.map((item) => ({ ...item, trackKey: `primary-${item.id}` })),
    ...items.map((item) => ({ ...item, trackKey: `clone-${item.id}` })),
  ];

  const {
    activeIdx,
    visibleDotIdx,
    trackRef,
    setIsPaused,
    handleTransitionEnd,
    stepForward,
    stepBackward,
    jumpTo,
  } = useInfiniteLoopSlider({
    total: items.length,
    direction: "ltr",
    intervalMs: 4500,
  });

  return (
    <section
      id="verified-testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full bg-surface-warm/80 py-8 sm:py-10 lg:py-12 overflow-hidden below-fold-section"
    >
      <div className="site-container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-saffron">
              <BadgeCheck className="w-4 h-4 text-brand shrink-0" />
              <span>{data.eyebrow}</span>
            </span>
            <h2
              id="testimonials-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-brand leading-tight"
            >
              {data.heading}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted max-w-2xl">
              {data.subHeading}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={stepBackward}
              aria-label={isHi ? "बाएँ स्लाइड" : "Slide left"}
              className="w-10 h-10 rounded-full border border-border-warm bg-white hover:bg-brand hover:text-white hover:border-brand text-brand flex items-center justify-center transition-[transform,background-color,color,border-color] duration-300 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={stepForward}
              aria-label={isHi ? "दाएँ स्लाइड" : "Slide right"}
              className="w-10 h-10 rounded-full border border-border-warm bg-white hover:bg-brand hover:text-white hover:border-brand text-brand flex items-center justify-center transition-[transform,background-color,color,border-color] duration-300 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <TrustMetricsRow lang={lang} />

        <div
          className="overflow-hidden -mx-2 sm:-mx-2.5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex slider-track items-stretch"
            style={{ "--slide-idx": activeIdx } as CSSProperties}
          >
            {loopItems.map((item) => (
              <div
                key={item.trackKey}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2 sm:px-2.5"
              >
                <article className="h-full flex flex-col justify-between rounded-2xl bg-white/95 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 space-y-4">
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-heading text-base sm:text-lg font-extrabold text-brand leading-snug truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-ink-muted">
                          {item.city}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-saffron shrink-0 pt-0.5">
                        <BadgeCheck className="w-3.5 h-3.5 text-brand" />
                        <span>{item.verifiedLabel}</span>
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-surface-warm px-3.5 py-1.5 max-w-full">
                      <Flame className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span className="font-heading text-xs font-extrabold text-brand truncate">
                        {item.havanPerformed}
                      </span>
                    </div>

                    <div className="space-y-3 pt-0.5">
                      <div className="space-y-0.5">
                        <span className="block text-[10px] uppercase tracking-wider font-bold text-ink-muted">
                          {data.problemLabel}
                        </span>
                        <p className="text-xs sm:text-[13.5px] text-ink/85 leading-relaxed">
                          {item.problem}
                        </p>
                      </div>

                      <div className="space-y-0.5">
                        <span className="block text-[10px] uppercase tracking-wider font-bold text-saffron">
                          {data.solutionLabel}
                        </span>
                        <p className="text-xs sm:text-[13.5px] text-ink font-medium leading-relaxed">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => {
              const isCurrent = idx === visibleDotIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={
                    isHi ? `अनुभव ${idx + 1}` : `Testimonial ${idx + 1}`
                  }
                  className={`h-2 rounded-full transition-[width,background-color] duration-500 ease-in-out cursor-pointer ${
                    isCurrent
                      ? "w-6 bg-brand"
                      : "w-2 bg-border-warm hover:bg-saffron"
                  }`}
                />
              );
            })}
          </div>

          <Link
            href="/anubhav"
            className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand hover:text-brand-hover underline decoration-gold decoration-2 underline-offset-8 transition-colors"
          >
            <span>{data.allReviewsBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
