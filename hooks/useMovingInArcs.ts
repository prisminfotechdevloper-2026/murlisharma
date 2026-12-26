"use client";

import { useEffect, useRef, useState } from "react";
import type {
  RitualCatalogItem,
  RitualIconKey,
} from "@/data/havanPujaContent";

export interface ArcFlightState {
  id: number;
  iconKey: RitualIconKey;
  title: string;
  pathD: string;
  startX: number;
  startY: number;
}

/**
 * Animates a ritual pill along a slow-in slow-out quadratic Bezier curve
 * directly onto a target CTA element when a new ritual is selected.
 */
export function useMovingInArcs(onArrive: (ritualId: string) => void) {
  const targetRef = useRef<HTMLAnchorElement | null>(null);
  const sourceRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const flyingOrbRef = useRef<HTMLDivElement | null>(null);
  const trailPathRef = useRef<SVGPathElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const flightSeqRef = useRef(0);

  const [arcFlight, setArcFlight] = useState<ArcFlightState | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const launchArc = (ritual: RitualCatalogItem) => {
    const sourceEl = sourceRefs.current[ritual.id];
    const targetEl = targetRef.current;
    if (!sourceEl || !targetEl) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const sRect = sourceEl.getBoundingClientRect();
    const eRect = targetEl.getBoundingClientRect();

    const startX = sRect.left + Math.min(26, sRect.width / 2);
    const startY = sRect.top + sRect.height / 2;
    const endX = eRect.left + eRect.width / 2;
    const endY = eRect.top + eRect.height / 2;

    const midX = (startX + endX) / 2;
    const ctrlX = midX + (startX <= endX ? 80 : -50);
    const ctrlY = Math.min(startY, endY) - 85;
    const pathD = `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;

    flightSeqRef.current += 1;
    setArcFlight({
      id: flightSeqRef.current,
      iconKey: ritual.iconKey,
      title: ritual.title,
      pathD,
      startX,
      startY,
    });

    const durationMs = 1350;
    let startTime: number | null = null;

    const stepFrame = (now: number) => {
      if (startTime === null) startTime = now;
      const rawT = Math.min(1, (now - startTime) / durationMs);
      const t = 0.5 * (1 - Math.cos(Math.PI * rawT));

      const inv = 1 - t;
      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
      const arcScale = 0.9 + Math.sin(t * Math.PI) * 0.22;
      const opacity =
        rawT < 0.08 ? rawT / 0.08 : rawT > 0.85 ? (1 - rawT) / 0.15 : 1;

      if (flyingOrbRef.current) {
        flyingOrbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${arcScale})`;
        flyingOrbRef.current.style.opacity = `${Math.max(0, opacity)}`;
      }

      if (trailPathRef.current) {
        const len = trailPathRef.current.getTotalLength();
        trailPathRef.current.style.strokeDasharray = `${len}`;
        trailPathRef.current.style.strokeDashoffset = `${len * (1 - t)}`;
        trailPathRef.current.style.opacity = `${
          rawT > 0.82 ? ((1 - rawT) / 0.18) * 0.85 : 0.85
        }`;
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(stepFrame);
      } else {
        rafRef.current = null;
        setArcFlight(null);
        onArrive(ritual.id);
      }
    };

    rafRef.current = requestAnimationFrame(stepFrame);
  };

  return {
    arcFlight,
    targetRef,
    sourceRefs,
    flyingOrbRef,
    trailPathRef,
    launchArc,
  };
}
