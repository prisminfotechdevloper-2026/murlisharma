"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { RitualCatalogItem } from "@/data/havanPujaContent";

export interface ArcFlightState {
  id: number;
  ritual: RitualCatalogItem;
  width: number;
  height: number;
  pathD: string;
  startX: number;
  startY: number;
  c1x: number;
  c1y: number;
  c2x: number;
  c2y: number;
  endX: number;
  endY: number;
  targetKind: "navbar" | "inline";
}

interface UseMovingInArcsOptions {
  onArrive: (ritualId: string, targetKind: "navbar" | "inline") => void;
  resolveTargetEl?: (fallbackEl: HTMLElement | null) => HTMLElement | null;
}

/**
 * Animates the entire clicked Havan/Puja pill along a viewport-fixed Cubic
 * Bezier arc directly into the active booking button (mobile floating bottom
 * navbar CTA, visible desktop navbar CTA, or inline CTA fallback).
 */
export function useMovingInArcs({
  onArrive,
  resolveTargetEl,
}: UseMovingInArcsOptions) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLAnchorElement | null>(null);
  const sourceRefs = useRef<Record<string, HTMLElement | null>>({});
  const flyingOrbRef = useRef<HTMLDivElement | null>(null);
  const trailPathRef = useRef<SVGPathElement | null>(null);
  const flightSeqRef = useRef(0);

  const [arcFlight, setArcFlight] = useState<ArcFlightState | null>(null);

  const notifyArrive = useEffectEvent(
    (ritualId: string, targetKind: "navbar" | "inline") => {
      onArrive(ritualId, targetKind);
    }
  );

  useEffect(() => {
    if (!arcFlight) return;

    let rafId = 0;
    let startTime: number | null = null;
    const durationMs = 820;
    const {
      startX,
      startY,
      c1x,
      c1y,
      c2x,
      c2y,
      endX,
      endY,
      ritual,
      targetKind,
    } = arcFlight;

    const totalDx = endX - startX;
    const baseTiltSign = totalDx >= 0 ? 1 : -1;

    const stepFrame = (now: number) => {
      if (startTime === null) startTime = now;
      const rawT = Math.min(1, (now - startTime) / durationMs);

      // Smooth ease-in-out curve for natural launch and crisp tuck-in landing
      const t =
        rawT < 0.5
          ? 2 * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const inv = 1 - t;
      const inv2 = inv * inv;
      const t2 = t * t;

      // Cubic Bezier position B(t)
      const x =
        inv2 * inv * startX +
        3 * inv2 * t * c1x +
        3 * inv * t2 * c2x +
        t2 * t * endX;
      const y =
        inv2 * inv * startY +
        3 * inv2 * t * c1y +
        3 * inv * t2 * c2y +
        t2 * t * endY;

      // Lift slightly right after click, then smoothly shrink into the booking button
      const liftBump = Math.sin(Math.min(1, t / 0.45) * Math.PI) * 0.08;
      const shrinkProgress = Math.pow(t, 1.35);
      const pillScale = Math.max(0.28, 1 + liftBump - shrinkProgress * 0.72);

      // Subtle banking tilt so the pill text stays readable during flight
      const tiltDeg = Math.sin(t * Math.PI) * 9 * baseTiltSign;

      const opacity =
        rawT > 0.84 ? Math.max(0, (1 - rawT) / 0.16) : 1;

      if (flyingOrbRef.current) {
        flyingOrbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${pillScale}) rotate(${tiltDeg}deg)`;
        flyingOrbRef.current.style.opacity = `${opacity}`;
      }

      if (trailPathRef.current) {
        const len = trailPathRef.current.getTotalLength();
        trailPathRef.current.style.strokeDasharray = `${len}`;
        trailPathRef.current.style.strokeDashoffset = `${len * (1 - t)}`;
        trailPathRef.current.style.opacity = `${
          rawT > 0.78 ? ((1 - rawT) / 0.22) * 0.9 : 0.9
        }`;
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(stepFrame);
      } else {
        setArcFlight(null);
        notifyArrive(ritual.id, targetKind);
      }
    };

    rafId = requestAnimationFrame(stepFrame);
    return () => cancelAnimationFrame(rafId);
  }, [arcFlight]);

  const launchArc = (ritual: RitualCatalogItem) => {
    const fallbackEl = targetRef.current;
    const targetEl = resolveTargetEl
      ? resolveTargetEl(fallbackEl)
      : fallbackEl;
    const targetKind: "navbar" | "inline" =
      targetEl && targetEl !== fallbackEl ? "navbar" : "inline";

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onArrive(ritual.id, targetKind);
      return;
    }

    const sourceEl = sourceRefs.current[ritual.id];
    if (!sourceEl || !targetEl) {
      onArrive(ritual.id, targetKind);
      return;
    }

    const sRect = sourceEl.getBoundingClientRect();
    const eRect = targetEl.getBoundingClientRect();

    const startX = sRect.left + sRect.width / 2;
    const startY = sRect.top + sRect.height / 2;
    const endX = eRect.left + eRect.width / 2;
    const endY = eRect.top + eRect.height / 2;

    const dx = endX - startX;
    const dy = endY - startY;

    let c1x: number;
    let c1y: number;
    let c2x: number;
    let c2y: number;

    if (dy >= 0) {
      // Toss upward first, then sweep down in a graceful parabolic arc into the bottom booking button
      const arcLift = Math.min(110, Math.max(58, dy * 0.28));
      const sideSwing =
        Math.abs(dx) < 36 ? (startX < window.innerWidth / 2 ? -64 : 64) : dx * 0.22;
      c1x = Math.min(
        window.innerWidth - 20,
        Math.max(20, startX + sideSwing)
      );
      c1y = Math.max(24, startY - arcLift);
      c2x = endX + (startX - endX) * 0.16;
      c2y = startY + dy * 0.56;
    } else {
      // Smooth sweeping arc upward toward the desktop top navbar booking button
      const upwardLift = Math.min(120, Math.max(54, Math.abs(dy) * 0.3));
      c1x = Math.min(
        window.innerWidth - 24,
        Math.max(24, startX + dx * 0.32)
      );
      c1y = Math.max(24, startY - upwardLift);
      c2x = endX - Math.sign(dx || 1) * 32;
      c2y = endY + Math.max(56, Math.abs(dy) * 0.36);
    }

    const pathD = `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;

    flightSeqRef.current += 1;
    setArcFlight({
      id: flightSeqRef.current,
      ritual,
      width: sRect.width,
      height: sRect.height,
      pathD,
      startX,
      startY,
      c1x,
      c1y,
      c2x,
      c2y,
      endX,
      endY,
      targetKind,
    });
  };

  return {
    arcFlight,
    stageRef,
    targetRef,
    sourceRefs,
    flyingOrbRef,
    trailPathRef,
    launchArc,
  };
}
