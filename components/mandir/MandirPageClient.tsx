"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Compass, Landmark } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MANDIR_PAGE_DATA, type MandirChapter } from "@/data/mandirContent";
import { buildBookingHref } from "@/lib/rituals";

function HeritageBroadsheet({ chapter }: { chapter: MandirChapter }) {
  return (
    <div
      key={chapter.id}
      className="anim-stage-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8"
    >
      <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md border border-gold/40">
        <Image
          src="/images/dham-shikhara-view.jpg"
          alt={chapter.title}
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-7 space-y-5">
        <div className="flex items-baseline gap-4">
          <span
            aria-hidden="true"
            className="font-heading text-4xl sm:text-5xl font-extrabold text-gold/50 leading-none select-none"
          >
            {chapter.numeral}
          </span>
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-saffron">
              {chapter.eraTag}
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand mt-0.5">
              {chapter.title}
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-base text-ink/90 leading-[1.8]">
          {chapter.description}
        </p>

        <ol className="space-y-2.5 pt-2 border-t border-border-subtle">
          {chapter.points.map((pt, idx) => (
            <li
              key={pt}
              className="flex items-baseline gap-3 text-sm text-ink font-medium"
            >
              <span className="font-heading text-xs font-extrabold text-saffron tabular-nums">
                0{idx + 1}.
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function MandirPageClient() {
  const { lang } = useLanguage();
  const content = MANDIR_PAGE_DATA[lang];

  const [activeChapterId, setActiveChapterId] = useState(
    content.chapters[0].id
  );
  const [activeSpotId, setActiveSpotId] = useState(content.campusSpots[0].id);

  const activeChapter =
    content.chapters.find((c) => c.id === activeChapterId) ??
    content.chapters[0];
  const activeSpot =
    content.campusSpots.find((s) => s.id === activeSpotId) ??
    content.campusSpots[0];

  return (
    <div className="w-full">
      {/* 1. Full-Bleed Atmospheric Temple Hero */}
      <section className="relative w-full h-[360px] sm:h-[430px] lg:h-[470px] overflow-hidden bg-[#1D0708]">
        <Image
          src="/images/dham-hero-nalkheda.jpg"
          alt={content.heading}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1D0708] via-[#1D0708]/55 to-black/25"
        />

        <div className="relative z-10 h-full site-container flex flex-col justify-end pb-8 sm:pb-12 space-y-4">
          <div className="max-w-3xl space-y-2.5 anim-stage-reveal text-white">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gold-light">
              <Landmark className="w-3.5 h-3.5 shrink-0" />
              <span>{content.eyebrow}</span>
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
              {content.heading}
            </h1>
            <p className="text-xs sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {content.subHeading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-white/20 text-xs sm:text-sm font-semibold text-gold-light">
            {content.quickFacts.map((fact) => (
              <span key={fact} className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>{fact}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Horizontal Tabbed Temple Heritage Broadsheet */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container space-y-4">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
              {content.chaptersEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {content.chaptersHeading}
            </h2>
            <p className="text-sm text-ink-muted">{content.chaptersSub}</p>
          </div>

          <div
            role="tablist"
            aria-label={content.chaptersHeading}
            className="grid grid-cols-1 sm:grid-cols-3 border-b border-border-warm pt-4"
          >
            {content.chapters.map((ch) => {
              const isActive = ch.id === activeChapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`relative text-left px-3 py-3.5 transition-colors cursor-pointer ${
                    isActive ? "text-brand" : "text-ink-muted hover:text-brand"
                  }`}
                >
                  <span
                    className={`block font-heading text-[11px] font-extrabold ${
                      isActive ? "text-saffron" : "text-ink-muted/70"
                    }`}
                  >
                    {ch.numeral} • {ch.eraTag}
                  </span>
                  <span className="block font-heading text-base font-bold mt-0.5">
                    {ch.tabLabel}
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

          <HeritageBroadsheet chapter={activeChapter} />
        </div>
      </section>

      {/* 3. Interactive Campus Panorama + Horizontal Filmstrip Dock */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12 border-y border-border-subtle">
        <div className="site-container space-y-5">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
              {content.campusEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
              {content.campusHeading}
            </h2>
            <p className="text-sm text-ink-muted">{content.campusSub}</p>
          </div>

          <div
            key={activeSpot.id}
            className="anim-stage-reveal relative w-full h-[280px] sm:h-[400px] lg:h-[430px] rounded-3xl overflow-hidden shadow-lg bg-black border border-gold/45"
          >
            <Image
              src={activeSpot.image}
              alt={activeSpot.title}
              fill
              sizes="(max-width: 1024px) 100vw, 85vw"
              className={`object-cover ${
                activeSpot.id === "garbhagriha" ? "object-[center_20%]" : "object-center"
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-5 sm:inset-x-8 bottom-5 sm:bottom-7 text-white max-w-2xl space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-gold-light">
                {activeSpot.subtitle}
              </span>
              <h3 className="font-heading text-xl sm:text-3xl font-extrabold">
                {activeSpot.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/88 leading-relaxed">
                {activeSpot.detail}
              </p>
            </div>
          </div>

          {/* 4-Column Filmstrip Thumbnails */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {content.campusSpots.map((spot, idx) => {
              const isSelected = spot.id === activeSpot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpotId(spot.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl overflow-hidden border transition-[border-color,transform,box-shadow] duration-200 cursor-pointer ${
                    isSelected
                      ? "border-brand shadow-md -translate-y-0.5 bg-brand text-white"
                      : "border-border-warm bg-white text-ink hover:border-brand/60"
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={spot.image}
                      alt={spot.title}
                      fill
                      sizes="(max-width: 1024px) 48vw, 22vw"
                      className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                        spot.id === "garbhagriha" ? "object-[center_20%]" : "object-center"
                      }`}
                    />
                  </div>
                  <div className="p-3">
                    <span
                      className={`block font-heading text-[10px] font-extrabold ${
                        isSelected ? "text-gold-light" : "text-saffron"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <p className="font-heading text-xs sm:text-sm font-bold truncate mt-0.5">
                      {spot.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Unboxed Darshan Timetable Ledger + Etiquette & Travel Bridge */}
      <section className="w-full bg-surface py-8 sm:py-10 lg:py-12">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-saffron">
                {content.timingsEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand">
                {content.timingsHeading}
              </h2>
            </div>

            <div className="divide-y divide-border-warm border-y border-border-warm">
              {content.timings.map((slot) => (
                <div
                  key={slot.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="space-y-0.5">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-brand">
                      {slot.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted">
                      {slot.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold text-saffron shrink-0 tabular-nums">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{slot.windowLabel}</span>
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-ink-muted italic">{content.timingsNote}</p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-border-warm lg:pl-8 space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-lg font-extrabold text-brand">
                {content.etiquetteTitle}
              </h3>
              <ol className="space-y-2.5">
                {content.etiquetteList.map((note, idx) => (
                  <li
                    key={note}
                    className="flex items-baseline gap-2.5 text-xs sm:text-sm text-ink/90 leading-relaxed"
                  >
                    <span className="font-heading text-xs font-extrabold text-saffron tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-3">
              <p className="font-heading text-base font-bold text-brand">
                {content.bookCtaTitle}
              </p>
              <p className="text-xs text-ink-muted leading-relaxed">
                {content.bookCtaSub}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={buildBookingHref()}
                  className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm"
                >
                  <span>{content.bookBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact#travel-guide-heading"
                  className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand hover:text-saffron underline decoration-gold underline-offset-4 transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>{content.travelBtn}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
