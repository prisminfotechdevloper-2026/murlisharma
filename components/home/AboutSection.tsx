"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ABOUT_SECTION_DATA } from "@/data/aboutContent";
import AboutVoicePlayer from "@/components/home/AboutVoicePlayer";

export default function AboutSection() {
  const { lang } = useLanguage();
  const data = ABOUT_SECTION_DATA[lang];
  const [speakingParaIdx, setSpeakingParaIdx] = useState<number | null>(null);

  const isObjectiveSpeaking = speakingParaIdx === data.paragraphs.length;

  return (
    <section
      id="about-pandit-ji"
      aria-labelledby="about-pandit-heading"
      className="relative w-full bg-surface py-4 sm:py-5 lg:py-6 overflow-hidden below-fold-section"
    >
      {/* Soft ambient radial warmth (zero box borders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-surface-warm opacity-80 blur-3xl"
      />

      <div className="relative z-10 site-container grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto] gap-y-5 lg:gap-y-5 lg:gap-x-10 xl:gap-x-14 items-start">
        {/* 1. Mobile Top & Desktop Left-Top: Heading + Voice Control + Intro Summary */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-4">
          {/* Heading Block */}
          <div className="space-y-2 text-left">
            <h2
              id="about-pandit-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-brand leading-[1.12] tracking-tight"
            >
              {data.heading}
            </h2>

            <svg
              viewBox="0 0 280 10"
              fill="none"
              className="w-48 sm:w-60 h-2.5"
              aria-hidden="true"
            >
              <path
                d="M2 8C75 1 205 1 278 8"
                stroke="#E2A23B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <p className="font-heading text-base sm:text-lg lg:text-xl font-bold text-brand-bright pt-1">
              {data.subHeading}
            </p>

            {/* Voice Narration Control (Hindi & Indian English) */}
            <div className="pt-2">
              <AboutVoicePlayer onActiveParagraphChange={setSpeakingParaIdx} />
            </div>
          </div>

          {/* Flowing Unboxed Narrative Paragraphs */}
          <div className="space-y-3 text-sm sm:text-base lg:text-[16px] text-ink/90 leading-[1.75]">
            {data.paragraphs.map((para, idx) => (
              <p
                key={para}
                className={`transition-colors duration-300 rounded-xl ${
                  speakingParaIdx === idx
                    ? "bg-surface-warm/75 px-3 py-2 -mx-3 text-ink"
                    : ""
                } ${
                  idx === 0
                    ? "first-letter:font-heading first-letter:text-3xl first-letter:font-bold first-letter:text-brand first-letter:mr-1"
                    : ""
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* 2. Mobile Middle & Desktop Right Column: Arch Portrait + Objective Pull-Quote */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center space-y-7">
          <div className="relative mx-auto lg:mx-0 max-w-[390px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-tl-[130px] rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl bg-surface-tint"
            />

            <div className="relative w-full aspect-[4/5] rounded-tl-[130px] rounded-br-[64px] rounded-tr-2xl rounded-bl-2xl overflow-hidden bg-surface-warm shadow-lg">
              <Image
                src="/images/pandit-about.jpg"
                alt={`${data.name} — ${data.subHeading}`}
                fill
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover object-[62%_top]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="font-heading text-lg sm:text-xl font-bold leading-snug">
                  {data.name}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-gold-light font-medium">
                  {data.location}
                </p>
              </div>
            </div>
          </div>

          <blockquote
            className={`mx-auto lg:mx-0 max-w-[390px] lg:max-w-none pl-5 relative transition-colors duration-300 rounded-r-xl ${
              isObjectiveSpeaking ? "bg-surface-warm/75 py-2 pr-3" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-gradient-to-b from-gold via-brand-bright to-gold/30"
            />
            <span className="block text-xs font-bold tracking-wider uppercase text-brand-bright mb-1">
              {data.objectiveLabel}
            </span>
            <p className="font-heading text-base sm:text-lg text-ink leading-relaxed">
              “{data.objectiveText}”
            </p>
          </blockquote>
        </div>

        {/* 3. Mobile Bottom & Desktop Left-Bottom: Typographic Highlights + Action Row */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 space-y-6">
          {/* Borderless 3-Column Typographic Highlights using Devanagari Numerals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {data.pillars.map((pillar) => (
              <div key={pillar.numeral} className="space-y-1.5">
                <span className="font-heading text-2xl sm:text-[1.75rem] font-bold text-gold leading-none block">
                  {pillar.numeral}
                </span>
                <h3 className="font-heading text-base font-bold text-brand leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Action Row */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <Link
              href="/pandit-ji"
              className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-sm sm:text-base px-7 py-3 shadow-sm transition-[transform,background-color] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-gold-light/40 to-transparent opacity-0 nav-cta-sweep-hover"
              />
              <span className="relative z-10">{data.moreBtn}</span>
              <span
                aria-hidden="true"
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <Link
              href="/contact"
              className="font-bold text-sm sm:text-base text-brand hover:text-brand-hover underline decoration-gold decoration-2 underline-offset-8 transition-colors"
            >
              {data.contactBtn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
