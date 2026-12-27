"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";
import { HavanKundIcon } from "@/components/home/RitualBadgeIcon";
import type { HavanTierItem, PujaPageContent } from "@/data/pujaPageContent";
import { buildBookingHref, buildRitualWhatsAppHref } from "@/lib/rituals";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";

interface TierShowcaseBandProps {
  content: PujaPageContent;
  isHi: boolean;
}

function TierSpreadPanel({
  tier,
  content,
  isHi,
}: {
  tier: HavanTierItem;
  content: PujaPageContent;
  isHi: boolean;
}) {
  const lang = isHi ? "hi" : "en";

  return (
    <div
      key={tier.id}
      className="anim-stage-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-8 border-t border-border-warm"
    >
      <div className="lg:col-span-7 space-y-5">
        <div className="space-y-1.5">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-saffron">
            {tier.tierLabel}
          </span>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {tier.name}
            </h3>
            <span className="font-heading text-2xl sm:text-3xl font-extrabold text-saffron tabular-nums">
              {tier.dakshina}
            </span>
          </div>
          <p className="text-sm sm:text-base text-ink-muted font-medium">
            {tier.bestFor}
          </p>
        </div>

        <ol className="space-y-2.5 pt-2">
          {tier.highlights.map((item, idx) => (
            <li
              key={item}
              className="flex items-baseline gap-3 text-sm text-ink font-medium"
            >
              <span className="font-heading text-xs font-extrabold text-gold tabular-nums">
                0{idx + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:col-span-5 lg:border-l lg:border-border-warm lg:pl-8 space-y-5">
        <dl className="divide-y divide-border-subtle text-sm">
          <div className="py-2.5 flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 text-ink-muted font-medium">
              <Users className="w-4 h-4 text-brand" />
              <span>{content.panditsLabel}</span>
            </dt>
            <dd className="font-heading font-extrabold text-brand">
              {tier.pandits}
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 text-ink-muted font-medium">
              <Clock className="w-4 h-4 text-brand" />
              <span>{content.durationLabel}</span>
            </dt>
            <dd className="font-heading font-extrabold text-brand">
              {tier.duration}
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-3">
            <dt className="inline-flex items-center gap-2 text-ink-muted font-medium">
              <HavanKundIcon className="w-4 h-4 text-saffron shrink-0" />
              <span>{content.mantraLabel}</span>
            </dt>
            <dd className="font-heading font-extrabold text-brand">
              {tier.mantraCount}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={buildRitualWhatsAppHref(lang, tier.name, tier.dakshina)}
            target="_blank"
            rel="noopener noreferrer"
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm hover:brightness-105"
          >
            <WhatsAppBrandGlyph className="w-4 h-4 shrink-0" />
            <span>{isHi ? "WhatsApp से बुक करें" : "Book via WhatsApp"}</span>
          </a>

          <Link
            href={buildBookingHref(tier.linkedRitualId)}
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-brand text-brand hover:bg-brand hover:text-white font-bold text-xs sm:text-sm px-5 py-2.5"
          >
            <span>{content.bookBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function TierShowcaseBand({
  content,
  isHi,
}: TierShowcaseBandProps) {
  const defaultIdx = Math.max(
    0,
    content.tiers.findIndex((t) => t.featured)
  );
  const [activeIdx, setActiveIdx] = useState(defaultIdx);

  const activeTier = content.tiers[activeIdx] ?? content.tiers[0];
  const fillPercent =
    content.tiers.length > 1
      ? (activeIdx / (content.tiers.length - 1)) * 100
      : 100;

  return (
    <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-y border-border-subtle">
      <div className="site-container space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
            {content.tiersEyebrow}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
            {content.tiersHeading}
          </h2>
          <p className="text-sm text-ink-muted">{content.tiersSub}</p>
        </div>

        {/* 6-Station Horizontal Intensity Meter */}
        <div className="relative pt-4">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-8 right-8 h-[2px] bg-border-warm"
          >
            <span
              className="block h-full bg-gradient-to-r from-brand via-saffron to-gold transition-[width] duration-300 ease-out"
              style={{ width: `${fillPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label={content.tiersHeading}
            className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
          >
            {content.tiers.map((tier, idx) => {
              const isSelected = idx === activeIdx;
              const isPassed = idx < activeIdx;

              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`group rounded-2xl border px-3.5 py-3 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-brand text-white border-brand shadow-md -translate-y-0.5"
                      : isPassed
                      ? "bg-white border-saffron/45 text-brand hover:border-brand"
                      : "bg-white/85 border-border-warm text-ink hover:border-brand/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-heading text-sm sm:text-base font-extrabold tabular-nums ${
                        isSelected ? "text-gold-light" : "text-saffron"
                      }`}
                    >
                      {tier.dakshina}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-gold-light"
                          : isPassed
                          ? "bg-saffron"
                          : "bg-border-warm group-hover:bg-brand/50"
                      }`}
                    />
                  </div>
                  <p
                    className={`font-heading text-xs sm:text-[13px] font-bold mt-1 truncate ${
                      isSelected ? "text-white" : "text-brand"
                    }`}
                  >
                    {tier.name}
                  </p>
                  <p
                    className={`text-[10px] mt-0.5 truncate ${
                      isSelected ? "text-white/80" : "text-ink-muted"
                    }`}
                  >
                    {tier.pandits}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <TierSpreadPanel tier={activeTier} content={content} isHi={isHi} />
      </div>
    </section>
  );
}
