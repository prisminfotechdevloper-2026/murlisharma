"use client";

import type { MutableRefObject } from "react";
import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Globe } from "lucide-react";
import type {
  HavanPujaSectionData,
  RitualCatalogItem,
} from "@/data/havanPujaContent";
import { useBooking } from "@/context/BookingContext";
import {
  useMovingInArcs,
  type ArcFlightState,
} from "@/hooks/useMovingInArcs";
import {
  RitualBadgeIcon,
  RitualLotusIcon,
  SacredRitualArrowIcon,
} from "@/components/home/RitualBadgeIcon";
import RitualProcessTimeline from "@/components/home/RitualProcessTimeline";

function ArcFlightOverlay({
  arcFlight,
  trailPathRef,
  flyingOrbRef,
}: {
  arcFlight: ArcFlightState;
  trailPathRef: MutableRefObject<SVGPathElement | null>;
  flyingOrbRef: MutableRefObject<HTMLDivElement | null>;
}) {
  const { ritual, width, height } = arcFlight;

  const overlay = (
    <div
      key={arcFlight.id}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <svg className="w-full h-full overflow-visible">
        <path
          ref={trailPathRef}
          d={arcFlight.pathD}
          fill="none"
          stroke="url(#arcTrailGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
        <defs>
          <linearGradient
            id="arcTrailGold"
            gradientUnits="userSpaceOnUse"
            x1={arcFlight.startX}
            y1={arcFlight.startY}
            x2={arcFlight.endX}
            y2={arcFlight.endY}
          >
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#E2A23B" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#7C0A0A" stopOpacity="0.98" />
          </linearGradient>
        </defs>
      </svg>

      {/* Whole flying Havan/Puja pill clone */}
      <div
        ref={flyingOrbRef}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          transform: `translate3d(${arcFlight.startX}px, ${arcFlight.startY}px, 0) translate(-50%, -50%) scale(1)`,
        }}
        className="fixed left-0 top-0 flex items-center gap-2 sm:gap-2.5 rounded-full p-1.5 pr-2 sm:pr-2.5 text-left bg-gradient-to-r from-brand-deep via-brand to-brand-bright text-white border-2 border-gold-light shadow-[0_12px_30px_rgba(124,10,10,0.45),0_0_20px_rgba(252,211,77,0.55)]"
      >
        <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 bg-black/25 border border-gold-light/70">
          <RitualBadgeIcon iconKey={ritual.iconKey} isSelected={true} />
        </span>

        <div className="min-w-0 flex-1">
          <span className="font-heading text-xs sm:text-sm font-extrabold block leading-tight truncate">
            {ritual.title}
          </span>
          <span className="block text-[10px] sm:text-[11px] font-semibold truncate text-gold-light">
            {ritual.price} • {ritual.duration}
          </span>
        </div>

        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 border bg-black/25 border-gold-light/70 text-gold-light">
          <SacredRitualArrowIcon className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(overlay, document.body);
}

interface HavanTypesStageProps {
  data: HavanPujaSectionData;
  activeRitualId: string;
  activeStepIdx: number;
  onSelectRitual: (ritualId: string) => void;
  onSelectStep: (stepIdx: number) => void;
}

export default function HavanTypesStage({
  data,
  activeRitualId,
  activeStepIdx,
  onSelectRitual,
  onSelectStep,
}: HavanTypesStageProps) {
  const activeRitual =
    data.rituals.find((r) => r.id === activeRitualId) ?? data.rituals[0];

  const {
    selectedRitualId,
    selectRitual,
    triggerArrival,
    getActiveTargetEl,
  } = useBooking();

  const [landingRitualId, setLandingRitualId] = useState<string | null>(null);
  const {
    arcFlight,
    stageRef,
    targetRef,
    sourceRefs,
    flyingOrbRef,
    trailPathRef,
    launchArc,
  } = useMovingInArcs({
    resolveTargetEl: getActiveTargetEl,
    onArrive: (ritualId, targetKind) => {
      triggerArrival(ritualId);
      if (targetKind === "inline") {
        setLandingRitualId(ritualId);
      }
    },
  });

  const handleRitualPick = (ritual: RitualCatalogItem) => {
    if (ritual.id === activeRitual.id && selectedRitualId === ritual.id) {
      return;
    }
    setLandingRitualId(null);
    onSelectRitual(ritual.id);
    selectRitual(ritual.id);
    requestAnimationFrame(() => launchArc(ritual));
  };

  return (
    <div
      ref={stageRef}
      id="havan-types-stage"
      className="relative w-full bg-[#FFF5E6] pt-2 pb-10 sm:pb-12 scroll-mt-16 overflow-x-clip"
    >
      {arcFlight && (
        <ArcFlightOverlay
          arcFlight={arcFlight}
          trailPathRef={trailPathRef}
          flyingOrbRef={flyingOrbRef}
        />
      )}

      <div className="relative z-10 site-container space-y-6">
        <div className="text-left sm:text-center space-y-2">
          <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3">
            <span className="hidden sm:block h-[1px] w-16 md:w-28 bg-gradient-to-r from-transparent to-border-warm" />
            <RitualLotusIcon className="w-5 h-5 text-brand shrink-0" />
            <h3 className="font-heading text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-brand">
              {data.catalogHeading}
            </h3>
            <RitualLotusIcon className="hidden sm:block w-5 h-5 text-brand shrink-0" />
            <span className="hidden sm:block h-[1px] w-16 md:w-28 bg-gradient-to-l from-transparent to-border-warm" />
          </div>

          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2.5 sm:gap-3">
            <p className="text-xs sm:text-sm text-ink-muted font-medium">
              {data.catalogSub}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand text-gold-light px-3 py-0.5 text-[11px] font-bold">
              <Globe className="w-3 h-3" />
              {data.onlineBannerText}
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="All Havan and Puja rituals"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          {data.rituals.map((ritual) => {
            const isSelected = ritual.id === activeRitual.id;
            const isLaunching = arcFlight?.ritual.id === ritual.id;
            return (
              <button
                key={ritual.id}
                ref={(el) => {
                  sourceRefs.current[ritual.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleRitualPick(ritual)}
                className={`group flex items-center gap-2 sm:gap-2.5 rounded-full p-1.5 pr-2 sm:pr-2.5 text-left transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 border ${
                  isLaunching
                    ? "opacity-45 scale-[0.96]"
                    : ""
                } ${
                  isSelected
                    ? "bg-gradient-to-r from-brand-deep via-brand to-brand-bright text-white border-brand shadow-md -translate-y-0.5 cursor-pointer"
                    : "bg-white/90 hover:bg-white text-ink border-gold/70 hover:border-brand shadow-2xs cursor-pointer"
                }`}
              >
                <span
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                    isSelected
                      ? "bg-black/25 border border-gold-light/70"
                      : "bg-brand border border-gold/60"
                  }`}
                >
                  <RitualBadgeIcon
                    iconKey={ritual.iconKey}
                    isSelected={isSelected}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="font-heading text-xs sm:text-sm font-extrabold block leading-tight truncate">
                    {ritual.title}
                  </span>
                  <span
                    className={`block text-[10px] sm:text-[11px] font-semibold truncate ${
                      isSelected ? "text-gold-light" : "text-saffron"
                    }`}
                  >
                    {ritual.price} • {ritual.duration}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 border transition-[transform,background-color,border-color,color] duration-300 ${
                    isSelected
                      ? "bg-black/25 border-gold-light/70 text-gold-light"
                      : "bg-surface-warm/90 border-gold/55 text-brand group-hover:bg-brand group-hover:border-brand group-hover:text-gold-light group-hover:translate-x-0.5"
                  }`}
                >
                  <SacredRitualArrowIcon className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-border-warm/80 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div
              key={activeRitual.id}
              className="space-y-4 anim-stage-reveal"
            >
              <div className="relative mx-auto lg:mx-0 max-w-[420px] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-[90px] rounded-b-2xl bg-surface-tint"
                />
                <div className="relative aspect-[16/10] w-full rounded-t-[90px] rounded-b-2xl overflow-hidden bg-surface-warm shadow-md border border-gold/60">
                  <Image
                    src={activeRitual.image}
                    alt={activeRitual.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="object-cover anim-ken-burns"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 py-3.5 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-gold-light font-bold">
                        {data.priceLabel}
                      </span>
                      <span className="font-heading text-lg sm:text-xl font-extrabold leading-none">
                        {activeRitual.price}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-white/75 font-semibold">
                        {data.durationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gold-light">
                        <Clock className="w-3.5 h-3.5" />
                        {activeRitual.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-wider uppercase text-brand-bright">
                  {data.samagriHeading}
                </p>
                <ul className="divide-y divide-border-subtle">
                  {activeRitual.samagriPoints.map((pt, idx) => (
                    <li
                      key={pt}
                      className="py-2 flex items-baseline gap-3 text-xs sm:text-sm text-ink font-medium"
                    >
                      <span className="font-heading text-xs font-bold text-brand shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                ref={targetRef}
                href={`/contact?puja=${activeRitual.id}`}
                className={`group relative overflow-visible inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-6 py-2.5 shadow-sm transition-[transform,background-color,box-shadow] active:scale-95 ${
                  landingRitualId === activeRitual.id ? "anim-booking-arrive" : ""
                }`}
              >
                {landingRitualId === activeRitual.id && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full border-2 border-gold-light anim-nav-orbital"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
                >
                  <span
                    className={`block w-full h-full bg-gradient-to-r from-transparent via-gold-light/45 to-transparent opacity-0 nav-cta-sweep-hover ${
                      landingRitualId === activeRitual.id
                        ? "anim-nav-cta-sweep"
                        : ""
                    }`}
                  />
                </span>
                <CalendarDays className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
                <span className="relative z-10">{data.bookBtn}</span>
                <ArrowRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/puja-havan"
                className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand hover:text-brand-hover underline decoration-gold decoration-2 underline-offset-8 transition-colors"
              >
                <span>{data.allPujaBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div
            key={activeRitual.id}
            className="lg:col-span-7 space-y-5 anim-stage-reveal"
          >
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-bold tracking-wider uppercase text-saffron">
                {activeRitual.badge}
              </span>
              <h4 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand leading-tight">
                {activeRitual.title}
              </h4>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                {activeRitual.tagline}
              </p>
            </div>

            <RitualProcessTimeline
              heading={data.processHeading}
              steps={activeRitual.processSteps}
              activeStepIdx={activeStepIdx}
              onSelectStep={onSelectStep}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
