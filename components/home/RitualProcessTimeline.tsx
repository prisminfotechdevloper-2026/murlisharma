"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { HavanProcessStep } from "@/data/havanPujaContent";

interface RitualProcessTimelineProps {
  heading: string;
  steps: HavanProcessStep[];
  activeStepIdx: number;
  onSelectStep: (idx: number) => void;
}

export default function RitualProcessTimeline({
  heading,
  steps,
  activeStepIdx,
  onSelectStep,
}: RitualProcessTimelineProps) {
  const stepCount = steps.length;
  const stepProgressPercent = ((activeStepIdx + 1) / stepCount) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h5 className="font-heading text-base sm:text-lg font-bold text-brand">
          {heading}
        </h5>

        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectStep(Math.max(0, activeStepIdx - 1))}
            disabled={activeStepIdx === 0}
            aria-label="Previous step"
            className="w-7 h-7 rounded-full border border-border-warm bg-white flex items-center justify-center text-brand hover:bg-surface-warm disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-heading text-xs font-bold text-brand tabular-nums px-1">
            {steps[activeStepIdx]?.stepNo ?? "01"} / 0{stepCount}
          </span>
          <button
            type="button"
            onClick={() =>
              onSelectStep(Math.min(stepCount - 1, activeStepIdx + 1))
            }
            disabled={activeStepIdx === stepCount - 1}
            aria-label="Next step"
            className="w-7 h-7 rounded-full border border-border-warm bg-white flex items-center justify-center text-brand hover:bg-surface-warm disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative pl-7 sm:pl-8">
        <span
          aria-hidden="true"
          className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-border-warm/60"
        />
        <span
          aria-hidden="true"
          className="absolute left-2.5 top-3 w-[2px] bg-gradient-to-b from-brand via-saffron to-gold transition-[height] duration-500 ease-out"
          style={{ height: `calc(${stepProgressPercent}% - 20px)` }}
        />

        <div className="divide-y divide-border-subtle">
          {steps.map((step, idx) => {
            const isCurrent = idx === activeStepIdx;
            const isPassed = idx < activeStepIdx;

            return (
              <button
                key={step.stepNo}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`relative w-full text-left py-2.5 first:pt-1 transition-colors duration-300 cursor-pointer group ${
                  isCurrent ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 sm:-left-8 top-3.5 flex items-center justify-center w-5 h-5 rounded-full border-2 transition-[transform,background-color,border-color,box-shadow] duration-300 ${
                    isCurrent
                      ? "bg-brand border-gold shadow-[0_0_0_4px_rgba(226,162,59,0.28)] scale-110"
                      : isPassed
                      ? "bg-saffron border-saffron"
                      : "bg-white border-border-warm group-hover:border-brand"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isCurrent || isPassed ? "bg-white" : "bg-brand/40"
                    }`}
                  />
                </span>

                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-heading text-xs sm:text-sm font-extrabold transition-colors shrink-0 ${
                      isCurrent ? "text-saffron" : "text-brand/70"
                    }`}
                  >
                    {step.stepNo}
                  </span>
                  <span
                    className={`font-heading text-sm sm:text-base font-bold transition-colors ${
                      isCurrent
                        ? "text-brand"
                        : "text-ink/85 group-hover:text-brand"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>

                <p
                  className={`text-xs sm:text-[13.5px] leading-relaxed pl-6 sm:pl-7 mt-0.5 transition-colors ${
                    isCurrent
                      ? "text-ink font-medium"
                      : "text-ink-muted/85"
                  }`}
                >
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
