"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, Landmark, Radio } from "lucide-react";
import type { HavanPujaSectionData } from "@/data/havanPujaContent";

interface HavanIntroPartProps {
  data: HavanPujaSectionData;
}

function LotusMotif({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 5c-2.6 3.5-3.9 7.2-3.7 10.7 1.2-.8 2.5-1.2 3.7-1.2s2.5.4 3.7 1.2C19.9 12.2 18.6 8.5 16 5zm-6.4 4.1c-1.5 3.6-1.5 7.4-.1 10.5 1.3-1.4 2.7-2.3 4.2-2.7-1.2-3-2.5-5.6-4.1-7.8zm12.8 0c-1.6 2.2-2.9 4.8-4.1 7.8 1.5.4 2.9 1.3 4.2 2.7 1.4-3.1 1.4-6.9-.1-10.5zM5.2 14.5c.3 3.8 2.4 7.1 5.9 9 .6-1.6 1.7-2.9 3.1-3.8-2.9-2.2-5.9-3.9-9-5.2zm21.6 0c-3.1 1.3-6.1 3-9 5.2 1.4.9 2.5 2.2 3.1 3.8 3.5-1.9 5.6-5.2 5.9-9zM8.5 25.2c2.3.9 4.9 1.3 7.5 1.3s5.2-.4 7.5-1.3c-1.9-1.7-4.6-2.7-7.5-2.7s-5.6 1-7.5 2.7z" />
    </svg>
  );
}

function HangingBell({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  const gradId = side === "left" ? "brassBellLeft" : "brassBellRight";
  const rimGradId = side === "left" ? "brassRimLeft" : "brassRimRight";
  const swayClass =
    side === "left" ? "anim-bell-sway-left" : "anim-bell-sway-right";

  return (
    <svg
      viewBox="0 0 64 116"
      fill="none"
      aria-hidden="true"
      className={`${swayClass} ${className}`}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="14"
          y1="42"
          x2="52"
          y2="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9A5B0C" />
          <stop offset="28%" stopColor="#FDE68A" />
          <stop offset="56%" stopColor="#E2A23B" />
          <stop offset="85%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient
          id={rimGradId}
          x1="10"
          y1="92"
          x2="54"
          y2="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="50%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      {/* Authentic Chain Links from Top */}
      <ellipse cx="32" cy="5" rx="2.6" ry="4.5" stroke="#FCD34D" strokeWidth="1.7" />
      <ellipse cx="32" cy="13" rx="2" ry="4.2" stroke="#E2A23B" strokeWidth="1.6" />
      <ellipse cx="32" cy="21" rx="2.6" ry="4.5" stroke="#FCD34D" strokeWidth="1.7" />
      <ellipse cx="32" cy="29" rx="2" ry="4.2" stroke="#E2A23B" strokeWidth="1.6" />
      <circle cx="32" cy="36.5" r="3.6" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />

      {/* Ornate Crown / Kalash Handle */}
      <path
        d="M27.5 40.5C27.5 38.5 29.5 37 32 37C34.5 37 36.5 38.5 36.5 40.5L35.5 44.5H28.5L27.5 40.5Z"
        fill="#E2A23B"
        stroke="#FDE68A"
        strokeWidth="1"
      />

      {/* Swinging Brass Clapper (Lattu) */}
      <g className="anim-bell-clapper">
        <line x1="32" y1="84" x2="32" y2="98" stroke="#D97706" strokeWidth="2.2" />
        <circle
          cx="32"
          cy="101.5"
          r="4.5"
          fill="#FDE68A"
          stroke="#92400E"
          strokeWidth="1.2"
        />
      </g>

      {/* Sculpted Temple Brass Bell Body */}
      <path
        d="M24 44.5C24 44.5 18 52 17 69C16.2 80 12.2 87 8.5 91.5C7.6 92.6 8.3 94.2 9.8 94.2H54.2C55.7 94.2 56.4 92.6 55.5 91.5C51.8 87 47.8 80 47 69C46 52 40 44.5 40 44.5H24Z"
        fill={`url(#${gradId})`}
        stroke="#FDE68A"
        strokeWidth="1.2"
      />

      {/* Specular Curved Shine Strip */}
      <path
        d="M24.5 49C22.5 57 21.5 72 17.5 85"
        stroke="#FFFBEB"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Engraved Temple Ring Bands */}
      <path
        d="M19.5 64C27 65.8 37 65.8 44.5 64"
        stroke="#78350F"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M15.2 81.5C25.5 84 38.5 84 48.8 81.5"
        stroke="#78350F"
        strokeWidth="1.4"
        opacity="0.6"
      />

      {/* Concave Hollow Mouth Shadow */}
      <ellipse
        cx="32"
        cy="93.8"
        rx="21.5"
        ry="3.4"
        fill={`url(#${rimGradId})`}
        stroke="#FCD34D"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function HavanIntroPart({ data }: HavanIntroPartProps) {
  const [activeTabId, setActiveTabId] = useState<"what" | "why" | "solution">(
    "what"
  );

  const activeTab =
    data.introTabs.find((t) => t.id === activeTabId) ?? data.introTabs[0];

  const [firstWord, ...restWords] = data.heading.split(" ");
  const restHeading = restWords.join(" ");

  const highlightIcons = [
    <Radio key="r" className="w-4 h-4 text-gold-light" />,
    <Compass key="c" className="w-4 h-4 text-gold-light" />,
    <Landmark key="l" className="w-4 h-4 text-gold-light" />,
  ];

  return (
    <div className="relative w-full bg-gradient-to-br from-[#5A0404] via-brand to-[#440303] text-white pt-6 sm:pt-7 lg:pt-8 pb-12 sm:pb-14 overflow-hidden">
      {/* Subtle Temple Silhouette Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/images/hero-temple-bg.jpg')] bg-cover bg-center opacity-[0.07] mix-blend-luminosity"
      />

      {/* Ambient Firelight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/3 w-[380px] h-[380px] rounded-full bg-saffron/15 blur-3xl anim-ember-glow"
      />

      {/* Decorative Swinging Mandir Brass Bells (Clear of Header Text) */}
      <HangingBell
        side="left"
        className="hidden xl:block pointer-events-none absolute top-0 left-1.5 2xl:left-3 w-9 2xl:w-11 h-20 2xl:h-24 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
      />
      <HangingBell
        side="right"
        className="hidden xl:block pointer-events-none absolute top-0 right-1.5 2xl:right-3 w-9 2xl:w-11 h-20 2xl:h-24 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
      />

      <div className="relative z-10 site-container space-y-5 lg:space-y-6">
        {/* Top Bar: Left Title with Om & Lotus | Top-Right Circular Chapter Index (padded clear of side bells on xl) */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 xl:px-10 2xl:px-6">
          <div className="max-w-2xl space-y-1.5 text-left">
            <div className="flex items-center justify-start gap-3">
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent to-gold-light" />
              <span className="font-heading text-lg font-bold text-gold-light leading-none">
                ॐ
              </span>
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent to-gold-light" />
            </div>

            <h2
              id="havan-puja-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.12] tracking-tight"
            >
              <span className="text-white">{firstWord} </span>
              <span className="text-gold-light">{restHeading}</span>
            </h2>

            <p className="font-heading italic text-xs sm:text-sm lg:text-[15px] text-gold-light/95">
              {data.subHeading}
            </p>

            <div className="flex items-center justify-start gap-2.5 pt-0.5">
              <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold/80" />
              <LotusMotif className="w-4 h-4 text-gold-light" />
              <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold/80" />
            </div>
          </div>

          {/* Top-Right Chapter Tabs (01 What Is It | 02 Why Perform | 03 Solutions) */}
          <div
            role="tablist"
            aria-label="Havan introduction chapters"
            className="flex items-center justify-start lg:justify-end gap-3 sm:gap-5 shrink-0 overflow-x-auto pb-1"
          >
            {data.introTabs.map((tab, i) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <div key={tab.id} className="flex items-center gap-3 sm:gap-5">
                  {i > 0 && (
                    <span aria-hidden="true" className="h-5 w-[1px] bg-white/25" />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`group relative pb-2 inline-flex items-center gap-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "text-white"
                        : "text-white/75 hover:text-gold-light"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-extrabold border transition-colors ${
                        isSelected
                          ? "bg-gold text-ink border-gold-light"
                          : "bg-white/10 text-gold-light border-gold/60 group-hover:border-gold-light"
                      }`}
                    >
                      {tab.numeral}
                    </span>
                    <span>{tab.tabLabel}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full transition-transform duration-300 origin-left ${
                        isSelected
                          ? "bg-gold-light scale-x-100"
                          : "bg-gold/50 scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Two-Column Content: Narrative + Icons on Left | Gold Jharokha Arch Photo on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <div key={activeTab.id} className="space-y-4 anim-stage-reveal">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-surface-warm text-brand border-2 border-gold font-heading text-sm sm:text-base font-extrabold shadow-xs shrink-0">
                  {activeTab.numeral}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                  {activeTab.title}
                </h3>
              </div>

              <p className="text-sm sm:text-[15.5px] text-white/90 leading-[1.7]">
                {activeTab.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold/30 pt-1">
                {activeTab.highlights.map((point, idx) => (
                  <div
                    key={point}
                    className="flex flex-row items-center sm:flex-col sm:items-start text-left gap-3 sm:gap-2 py-2.5 sm:py-0 sm:px-3.5 first:sm:pl-0 last:sm:pr-0"
                  >
                    <span className="w-9 h-9 rounded-full bg-white/10 border border-gold/65 flex items-center justify-center shrink-0">
                      {highlightIcons[idx]}
                    </span>
                    <p className="text-xs sm:text-[13px] text-white/90 leading-snug font-medium">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto lg:mx-0 max-w-[400px] lg:max-w-none pb-4">
              <div className="relative w-full aspect-[16/11] rounded-t-[170px] rounded-b-2xl overflow-hidden border-2 border-gold/85 bg-brand-hover shadow-2xl">
                <Image
                  key={activeTab.image}
                  src={activeTab.image}
                  alt={activeTab.imageCaption}
                  fill
                  sizes="(max-width: 1024px) 92vw, 36vw"
                  className="object-cover anim-ken-burns"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent"
                />
              </div>

              <div className="relative -mt-6 mx-auto w-[86%] rounded-xl bg-gradient-to-r from-[#540505] via-brand-deep to-[#540505] border border-gold/80 px-4 py-2 text-center shadow-lg">
                <p className="font-heading text-xs sm:text-[13px] font-bold text-gold-light leading-snug">
                  {activeTab.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping Gold-Trimmed Curve seamlessly flowing into Unified Parchment Ritual Zone */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
        <svg
          viewBox="0 0 1440 54"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-7 sm:h-9 lg:h-11 block"
        >
          <path d="M0 10 Q720 62 1440 10 L1440 54 L0 54 Z" fill="#FFF5E6" />
          <path
            d="M0 10 Q720 62 1440 10"
            stroke="#E2A23B"
            strokeWidth="4"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
