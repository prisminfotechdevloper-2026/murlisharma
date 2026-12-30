"use client";

import { useState } from "react";
import {
  Car,
  Clock,   
  Compass,
  Lightbulb,
  MapPin,
  Navigation,
  Plane,
  TrainFront,
} from "lucide-react";
import type { ContactPageContent, TravelModeId } from "@/data/contactContent";
import { COMMON_INFO } from "@/data/siteData";

interface TravelGuideSectionProps {
  content: ContactPageContent;
  isHi: boolean;
}

function TravelModeIcon({
  mode,
  className = "w-4 h-4",
}: {
  mode: TravelModeId;
  className?: string;
}) {
  switch (mode) {
    case "road":
      return <Car className={className} />;
    case "train":
      return <TrainFront className={className} />;
    case "air":
      return <Plane className={className} />;
    case "timings":
      return <Clock className={className} />;
  }
}

export default function TravelGuideSection({
  content,
  isHi,
}: TravelGuideSectionProps) {
  const [activeModeId, setActiveModeId] = useState<TravelModeId>("road");
  const [selectedRouteId, setSelectedRouteId] = useState<string>(
    content.travelModes[0]?.routes[0]?.id ?? ""
  );

  const activeMode =
    content.travelModes.find((m) => m.id === activeModeId) ??
    content.travelModes[0];

  const activeRoute =
    activeMode.routes.find((r) => r.id === selectedRouteId) ??
    activeMode.routes[0];

  const handleModeSwitch = (nextModeId: TravelModeId) => {
    setActiveModeId(nextModeId);
    const modeObj = content.travelModes.find((m) => m.id === nextModeId);
    if (modeObj?.routes[0]) {
      setSelectedRouteId(modeObj.routes[0].id);
    }
  };

  return (
    <section
      aria-labelledby="travel-guide-heading"
      className="relative w-full bg-surface py-10 sm:py-12 lg:py-14 overflow-hidden"
    >
      <div className="site-container space-y-8">
        {/* Top Heading + Google Maps Quick Pill */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-saffron">
              <Compass className="w-4 h-4 text-brand shrink-0" />
              <span>{content.travelEyebrow}</span>
            </span>
            <h2
              id="travel-guide-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-brand leading-tight"
            >
              {content.travelHeading}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {content.travelSub}
            </p>
          </div>

          <a
            href={COMMON_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-5 py-2.5 shadow-sm transition-colors shrink-0 self-start md:self-auto"
          >
            <Navigation className="w-4 h-4 text-gold-light" />
            <span>{isHi ? "Google Maps रूट खोलें" : "Open Live Route Map"}</span>
          </a>
        </div>

        {/* Mode Switcher Tabs (Road | Train | Air | Timings) */}
        <div
          role="tablist"
          aria-label={isHi ? "यात्रा के साधन" : "Travel modes"}
          className="flex flex-wrap items-center gap-2 sm:gap-3"
        >
          {content.travelModes.map((mode) => {
            const isSelected = mode.id === activeMode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleModeSwitch(mode.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-[background-color,color,border-color,box-shadow,transform] duration-300 active:scale-95 cursor-pointer border ${
                  isSelected
                    ? "bg-gradient-to-r from-brand-deep via-brand to-brand-bright text-white border-brand shadow-md"
                    : "bg-surface-soft hover:bg-surface-warm text-ink border-border-warm hover:border-brand"
                }`}
              >
                <TravelModeIcon
                  mode={mode.id}
                  className={`w-4 h-4 ${
                    isSelected ? "text-gold-light" : "text-brand"
                  }`}
                />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Animated Route Visualizer + Route Cards */}
        <div
          key={activeMode.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start anim-stage-reveal"
        >
          {/* Left (5 cols): Live Animated Journey Visualizer Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#5A0404] via-brand to-[#440303] text-white p-6 sm:p-7 shadow-xl space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold/15 blur-2xl anim-ember-glow"
            />

            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                {activeMode.label}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                {activeMode.headline}
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {activeMode.summary}
              </p>
            </div>

            {/* Animated Route Line Between Origin & Maa Baglamukhi Mandir */}
            {activeRoute && (
              <div
                key={activeRoute.id}
                className="rounded-2xl bg-black/25 border border-gold/45 p-4 sm:p-5 space-y-4 anim-panel-fade relative z-10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-gold-light/85 font-bold">
                      {isHi ? "प्रस्थान बिंदु" : "Starting Point"}
                    </span>
                    <span className="font-heading text-sm sm:text-base font-extrabold text-white">
                      {activeRoute.origin}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="block text-[10px] uppercase tracking-wider text-gold-light/85 font-bold">
                      {isHi ? "गंतव्य" : "Destination"}
                    </span>
                    <span className="font-heading text-sm sm:text-base font-extrabold text-gold-light">
                      {isHi ? "नलखेड़ा धाम" : "Nalkheda Dham"}
                    </span>
                  </div>
                </div>

                {/* Animated Flowing Dotted Route Line + Moving Icon */}
                <div className="relative flex items-center gap-2 py-1">
                  <span className="w-3 h-3 rounded-full bg-gold-light ring-4 ring-gold/25 shrink-0" />
                  <div className="relative flex-1 h-6 flex items-center">
                    <svg
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      className="w-full h-3"
                      aria-hidden="true"
                    >
                      <line
                        x1="2"
                        y1="6"
                        x2="198"
                        y2="6"
                        stroke="#FCD34D"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="anim-route-dash"
                      />
                    </svg>
                    <span className="absolute left-1/2 -translate-x-1/2 bg-brand-deep border border-gold-light/80 rounded-full px-3 py-0.5 text-[11px] font-extrabold text-gold-light inline-flex items-center gap-1.5 shadow-sm whitespace-nowrap">
                      <TravelModeIcon mode={activeMode.id} className="w-3.5 h-3.5" />
                      <span>{activeRoute.distanceKm}</span>
                    </span>
                  </div>
                  <MapPin className="w-4 h-4 text-gold-light shrink-0" />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1 border-t border-white/15 text-xs">
                  <div>
                    <span className="block text-[10px] text-white/65 uppercase font-bold">
                      {isHi ? "अनुमानित समय" : "Estimated Time"}
                    </span>
                    <span className="font-bold text-gold-light">
                      {activeRoute.duration}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/65 uppercase font-bold">
                      {isHi ? "मार्ग" : "Route / Via"}
                    </span>
                    <span className="font-medium text-white/95">
                      {activeRoute.via}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-white/85 leading-relaxed bg-white/10 rounded-xl px-3 py-2">
                  {activeRoute.tip}
                </p>
              </div>
            )}
          </div>

          {/* Right (7 cols): Selectable Route Ledger + Pilgrim Suggestions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeMode.routes.map((route) => {
                const isSelected = route.id === activeRoute?.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRouteId(route.id)}
                    className={`text-left rounded-2xl p-4 transition-[background-color,border-color,box-shadow,transform] duration-300 cursor-pointer border ${
                      isSelected
                        ? "bg-surface-warm border-brand shadow-sm -translate-y-0.5"
                        : "bg-white hover:bg-surface-soft border-border-warm/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-heading text-sm sm:text-base font-extrabold text-brand">
                        {route.origin}
                      </span>
                      <span className="rounded-full bg-brand text-gold-light px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                        {route.distanceKm}
                      </span>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-saffron">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{route.duration}</span>
                    </p>
                    <p className="mt-1.5 text-xs text-ink-muted leading-snug">
                      {route.via}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Important Pilgrim Tips Grid */}
            <div className="space-y-3 pt-1">
              <h3 className="inline-flex items-center gap-2 font-heading text-base sm:text-lg font-extrabold text-brand">
                <Lightbulb className="w-4 h-4 text-saffron shrink-0" />
                <span>{content.suggestionsHeading}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {content.suggestions.map((tip) => (
                  <div
                    key={tip.id}
                    className="border-l-2 border-gold pl-3.5 py-0.5 space-y-1"
                  >
                    <h4 className="font-heading text-sm font-bold text-brand">
                      {tip.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-ink/85 leading-relaxed">
                      {tip.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
