"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown } from "lucide-react";
import type { HavanProcessStep } from "@/data/havanPujaContent";

interface RitualProcessTimelineProps {
  heading: string;
  steps: HavanProcessStep[];
  activeStepIdx: number;
  onSelectStep: (idx: number) => void;
}

interface VerticalStepControlsProps {
  steps: HavanProcessStep[];
  activeStepIdx: number;
  onStepChange: (nextIdx: number) => void;
}

function VerticalStepControls({
  steps,
  activeStepIdx,
  onStepChange,
}: VerticalStepControlsProps) {
  const stepCount = steps.length;
  const isFirst = activeStepIdx === 0;
  const isLast = activeStepIdx === stepCount - 1;

  return (
    <div
      className="flex flex-col items-center justify-between py-1 shrink-0 select-none"
      aria-label="Step navigation"
    >
      <button
        type="button"
        onClick={() => onStepChange(Math.max(0, activeStepIdx - 1))}
        disabled={isFirst}
        aria-label="Previous step"
        className="w-8 h-8 rounded-full border border-border-warm bg-white shadow-[0_2px_8px_rgba(122,15,24,0.06)] flex items-center justify-center text-brand hover:border-brand hover:bg-surface-warm hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-border-warm disabled:hover:bg-white transition-[transform,background-color,border-color,opacity] duration-200 cursor-pointer disabled:cursor-default"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>

      <div className="my-2 flex flex-col items-center gap-1.5">
        {steps.map((step, idx) => {
          const isActive = idx === activeStepIdx;
          return (
            <button
              key={step.stepNo}
              type="button"
              onClick={() => onStepChange(idx)}
              aria-label={`Step ${step.stepNo}: ${step.title}`}
              aria-current={isActive ? "step" : undefined}
              className={`rounded-full transition-[height,width,background-color] duration-300 cursor-pointer ${
                isActive
                  ? "w-2 h-5 bg-gradient-to-b from-brand to-saffron"
                  : idx < activeStepIdx
                  ? "w-1.5 h-1.5 bg-saffron/75 hover:bg-brand"
                  : "w-1.5 h-1.5 bg-border-warm hover:bg-brand/60"
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onStepChange(Math.min(stepCount - 1, activeStepIdx + 1))}
        disabled={isLast}
        aria-label="Next step"
        className="w-8 h-8 rounded-full border border-border-warm bg-white shadow-[0_2px_8px_rgba(122,15,24,0.06)] flex items-center justify-center text-brand hover:border-brand hover:bg-surface-warm hover:translate-y-0.5 active:translate-y-0 disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-border-warm disabled:hover:bg-white transition-[transform,background-color,border-color,opacity] duration-200 cursor-pointer disabled:cursor-default"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

interface TimelineStepRowProps {
  step: HavanProcessStep;
  isCurrent: boolean;
  isPassed: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}

function TimelineStepRow({
  step,
  isCurrent,
  isPassed,
  isExpanded,
  onToggle,
}: TimelineStepRowProps) {
  return (
    <div className="relative py-2 first:pt-0.5 last:pb-0.5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="relative w-full text-left flex items-center justify-between gap-2 py-1 cursor-pointer group"
      >
        <span
          aria-hidden="true"
          className={`absolute -left-7 sm:-left-8 top-1.5 flex items-center justify-center w-5 h-5 rounded-full border-2 transition-[transform,background-color,border-color,box-shadow] duration-300 ${
            isCurrent
              ? "bg-brand border-gold shadow-[0_0_0_4px_rgba(226,162,59,0.26)] scale-110"
              : isPassed
              ? "bg-saffron border-saffron"
              : "bg-white border-border-warm group-hover:border-brand"
          }`}
        >
          {isPassed && !isCurrent ? (
            <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
          ) : (
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isCurrent ? "bg-white" : "bg-brand/40"
              }`}
            />
          )}
        </span>

        <div className="flex items-baseline gap-2.5 min-w-0">
          <span
            className={`font-heading text-xs sm:text-sm font-extrabold tabular-nums transition-colors duration-200 shrink-0 ${
              isCurrent
                ? "text-saffron"
                : isPassed
                ? "text-brand/85"
                : "text-brand/55 group-hover:text-brand"
            }`}
          >
            {step.stepNo}
          </span>
          <span
            className={`font-heading text-sm sm:text-[15.5px] font-bold truncate transition-colors duration-200 ${
              isCurrent
                ? "text-brand"
                : "text-ink/80 group-hover:text-brand"
            }`}
          >
            {step.title}
          </span>
        </div>

        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 shrink-0 transition-[transform,color] duration-300 ${
            isExpanded
              ? "rotate-180 text-saffron"
              : "rotate-0 text-ink-muted/60 group-hover:text-brand"
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`mt-1.5 mb-1 ml-6 sm:ml-7 rounded-xl bg-white/95 border border-gold/30 border-l-2 border-l-saffron px-3.5 py-2.5 shadow-[0_6px_16px_-10px_rgba(122,15,24,0.18)] ${
              isExpanded ? "anim-step-reveal" : ""
            }`}
          >
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-ink font-medium">
              {step.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RitualProcessTimeline({
  heading,
  steps,
  activeStepIdx,
  onSelectStep,
}: RitualProcessTimelineProps) {
  const [hiddenStepKey, setHiddenStepKey] = useState<string | null>(null);
  const stepCount = steps.length;
  const ritualSignature = steps[0]?.title ?? "";
  const activeKey = `${ritualSignature}-${activeStepIdx}`;

  const progressRatio =
    stepCount > 1 ? activeStepIdx / (stepCount - 1) : 1;

  const handleStepChange = (nextIdx: number) => {
    setHiddenStepKey(null);
    onSelectStep(nextIdx);
  };

  const handleRowToggle = (idx: number) => {
    if (idx === activeStepIdx) {
      setHiddenStepKey((prev) => (prev === activeKey ? null : activeKey));
      return;
    }
    setHiddenStepKey(null);
    onSelectStep(idx);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h5 className="font-heading text-base sm:text-lg font-bold text-brand">
          {heading}
        </h5>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-warm border border-border-warm px-2.5 py-0.5 font-heading text-xs font-bold text-brand tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-saffron" />
          {steps[activeStepIdx]?.stepNo ?? "01"} / 0{stepCount}
        </span>
      </div>

      <div className="flex items-stretch gap-3 sm:gap-4">
        <div className="relative flex-1 min-w-0 pl-7 sm:pl-8">
          <span
            aria-hidden="true"
            className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-border-warm/65 rounded-full"
          />
          <span
            aria-hidden="true"
            className="absolute left-2.5 top-3 w-[2px] bg-gradient-to-b from-brand via-saffron to-gold rounded-full transition-[height] duration-500 ease-out"
            style={{
              height: `calc((100% - 24px) * ${progressRatio})`,
            }}
          />

          <div className="divide-y divide-border-subtle">
            {steps.map((step, idx) => {
              const isCurrent = idx === activeStepIdx;
              const isPassed = idx < activeStepIdx;
              const isExpanded = isCurrent && hiddenStepKey !== activeKey;

              return (
                <TimelineStepRow
                  key={step.stepNo}
                  step={step}
                  isCurrent={isCurrent}
                  isPassed={isPassed}
                  isExpanded={isExpanded}
                  onToggle={() => handleRowToggle(idx)}
                />
              );
            })}
          </div>
        </div>

        <VerticalStepControls
          steps={steps}
          activeStepIdx={activeStepIdx}
          onStepChange={handleStepChange}
        />
      </div>
    </div>
  );
}
