"use client";

import { useEffect, useRef, useState } from "react";
import type { TransitionEvent } from "react";

interface UseInfiniteLoopSliderOptions {
  total: number;
  direction: "rtl" | "ltr";
  intervalMs?: number;
}

/**
 * Single-direction infinite loop slider hook with silent wrap resets
 * and pause-on-hover support.
 */
export function useInfiniteLoopSlider({
  total,
  direction,
  intervalMs = 4300,
}: UseInfiniteLoopSliderOptions) {
  const [activeIdx, setActiveIdx] = useState(direction === "ltr" ? total : 0);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const isResettingRef = useRef(false);
  const isInViewRef = useRef(true);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const trackEl = trackRef.current;
    let observer: IntersectionObserver | null = null;
    if (trackEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = entry?.isIntersecting ?? true;
        },
        { rootMargin: "120px 0px" }
      );
      observer.observe(trackEl);
    }

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (
        isResettingRef.current ||
        !isInViewRef.current ||
        prefersReducedMotionRef.current
      ) {
        return;
      }
      if (direction === "ltr") {
        setActiveIdx((prev) => (prev <= 0 ? total : prev - 1));
      } else {
        setActiveIdx((prev) => (prev >= total ? 0 : prev + 1));
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [direction, intervalMs, isPaused, total]);

  const snapSilentlyTo = (targetIdx: number, nextAfterFrame?: number) => {
    if (!trackRef.current) return;
    isResettingRef.current = true;
    trackRef.current.style.transition = "none";
    setActiveIdx(targetIdx);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.transition = "";
        }
        isResettingRef.current = false;
        if (typeof nextAfterFrame === "number") {
          setActiveIdx(nextAfterFrame);
        }
      });
    });
  };

  const handleTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;

    if (direction === "ltr") {
      if (activeIdx <= 0) {
        snapSilentlyTo(total);
      } else if (activeIdx >= total * 2 - 3) {
        snapSilentlyTo(activeIdx - total);
      }
      return;
    }

    if (activeIdx >= total) {
      snapSilentlyTo(activeIdx % total);
    }
  };

  const stepForward = () => {
    if (isResettingRef.current) return;
    if (direction === "ltr") {
      if (activeIdx <= 0) {
        snapSilentlyTo(total, total - 1);
        return;
      }
      setActiveIdx((prev) => prev - 1);
      return;
    }
    setActiveIdx((prev) => (prev >= total ? 0 : prev + 1));
  };

  const stepBackward = () => {
    if (isResettingRef.current) return;
    if (direction === "ltr") {
      if (activeIdx >= total) {
        snapSilentlyTo(0, 1);
        return;
      }
      setActiveIdx((prev) => prev + 1);
      return;
    }
    if (activeIdx <= 0) {
      snapSilentlyTo(total, total - 1);
      return;
    }
    setActiveIdx((prev) => prev - 1);
  };

  const jumpTo = (idx: number) => {
    setActiveIdx(direction === "ltr" && idx === 0 ? total : idx);
  };

  const visibleDotIdx = ((activeIdx % total) + total) % total;

  return {
    activeIdx,
    visibleDotIdx,
    trackRef,
    setIsPaused,
    handleTransitionEnd,
    stepForward,
    stepBackward,
    jumpTo,
  };
}
