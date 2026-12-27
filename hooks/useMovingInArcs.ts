"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { RitualCatalogItem } from "@/data/havanPujaContent";

export interface ArcFlightState {
  id: number;
  ritualId: string;
  pathD: string;
  startX: number;
  startY: number;
  c1x: number;
  c1y: number;
  c2x: number;
  c2y: number;
  endX: number;
  endY: number;
  startAngle: number;
}

/**
 * Animates a ritual's right-pointing arrow along a smooth Cubic Bezier curve:
 * exits straight out in the exact rightward direction the arrow points,
 * sweeps in a graceful arc, and lands smoothly onto the booking CTA button.
 */
export function useMovingInArcs(onArrive: (ritualId: string) => void) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLAnchorElement | null>(null);
  const sourceRefs = useRef<Record<string, HTMLElement | null>>({});
  const flyingOrbRef = useRef<HTMLDivElement | null>(null);
  const trailPathRef = useRef<SVGPathElement | null>(null);
  const flightSeqRef = useRef(0);

  const [arcFlight, setArcFlight] = useState<ArcFlightState | null>(null);

  const notifyArrive = useEffectEvent((ritualId: string) => {
    onArrive(ritualId);
  });

  useEffect(() => {
    if (!arcFlight) return;

    let rafId = 0;
    let startTime: number | null = null;
    const durationMs = 880;
    const {
      startX,
      startY,
      c1x,
      c1y,
      c2x,
      c2y,
      endX,
      endY,
      ritualId,
    } = arcFlight;

    const stepFrame = (now: number) => {
      if (startTime === null) startTime = now;
      const rawT = Math.min(1, (now - startTime) / durationMs);

      // Smooth quadratic slow-in, steady cruise, slow-out curve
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

      // Cubic Bezier derivative B'(t) -> exact forward nose tangent
      const vx =
        3 * inv2 * (c1x - startX) +
        6 * inv * t * (c2x - c1x) +
        3 * t2 * (endX - c2x);
      const vy =
        3 * inv2 * (c1y - startY) +
        6 * inv * t * (c2y - c1y) +
        3 * t2 * (endY - c2y);
      const angleDeg = Math.atan2(vy, vx) * (180 / Math.PI);

      const arcScale = 0.94 + Math.sin(t * Math.PI) * 0.24;
      const opacity =
        rawT < 0.06 ? rawT / 0.06 : rawT > 0.88 ? (1 - rawT) / 0.12 : 1;

      if (flyingOrbRef.current) {
        flyingOrbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${arcScale}) rotate(${angleDeg}deg)`;
        flyingOrbRef.current.style.opacity = `${Math.max(0, opacity)}`;
      }

      if (trailPathRef.current) {
        const len = trailPathRef.current.getTotalLength();
        trailPathRef.current.style.strokeDasharray = `${len}`;
        trailPathRef.current.style.strokeDashoffset = `${len * (1 - t)}`;
        trailPathRef.current.style.opacity = `${
          rawT > 0.8 ? ((1 - rawT) / 0.2) * 0.88 : 0.88
        }`;
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(stepFrame);
      } else {
        setArcFlight(null);
        notifyArrive(ritualId);
      }
    };

    rafId = requestAnimationFrame(stepFrame);
    return () => cancelAnimationFrame(rafId);
  }, [arcFlight]);

  const launchArc = (ritual: RitualCatalogItem) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onArrive(ritual.id);
      return;
    }

    const stageEl = stageRef.current;
    const sourceEl = sourceRefs.current[ritual.id];
    const targetEl = targetRef.current;
    if (!stageEl || !sourceEl || !targetEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const sRect = sourceEl.getBoundingClientRect();
    const eRect = targetEl.getBoundingClientRect();

    const startX = sRect.left - stageRect.left + sRect.width / 2;
    const startY = sRect.top - stageRect.top + sRect.height / 2;
    const endX = eRect.left - stageRect.left + eRect.width / 2;
    const endY = eRect.top - stageRect.top + eRect.height / 2;

    // P1 exits strictly RIGHTWARD from the arrow socket (matching its 0deg pointing direction)
    const availableRight = Math.max(36, stageRect.width - startX - 24);
    const exitPull = Math.min(130, availableRight);
    const c1x = startX + exitPull;
    const c1y = startY + 8;

    // P2 guides a generous smooth downward-left sweep landing cleanly on top of the booking CTA
    const midY = startY + (endY - startY) * 0.62;
    const c2x = Math.min(
      stageRect.width - 24,
      Math.max(endX + 120, (startX + endX) * 0.5 + 90)
    );
    const c2y = Math.max(startY + 40, midY);

    const pathD = `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
    const startAngle =
      Math.atan2(c1y - startY, c1x - startX) * (180 / Math.PI);

    flightSeqRef.current += 1;
    setArcFlight({
      id: flightSeqRef.current,
      ritualId: ritual.id,
      pathD,
      startX,
      startY,
      c1x,
      c1y,
      c2x,
      c2y,
      endX,
      endY,
      startAngle,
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
