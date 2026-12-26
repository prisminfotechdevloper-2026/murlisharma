"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Keeps a gliding pill indicator synced cleanly to the active nav target.
 * Uses transition:none on first paint to avoid slide-in glitches across routes.
 */
export function useGlidingNavPill<T extends HTMLElement>(
  activeHref: string,
  lang: string
) {
  const containerRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, T | null>>({});
  const pillRef = useRef<HTMLDivElement | null>(null);
  const pillInnerRef = useRef<HTMLDivElement | null>(null);
  const hasPositionedRef = useRef(false);
  const prevHrefRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const containerEl = containerRef.current;

    const syncPill = () => {
      const pill = pillRef.current;
      const targetEl = itemRefs.current[activeHref];
      if (!pill || !targetEl || !containerEl) {
        if (pill) pill.style.opacity = "0";
        if (containerEl) containerEl.dataset.pillReady = "false";
        return;
      }

      const containerRect = containerEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const offsetX = targetRect.left - containerRect.left;
      const offsetY = targetRect.top - containerRect.top;

      const isInitialMeasure = !hasPositionedRef.current;
      if (isInitialMeasure) {
        pill.style.transition = "none";
      }

      pill.style.width = `${targetRect.width}px`;
      pill.style.height = `${targetRect.height}px`;
      pill.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      pill.style.opacity = "1";
      containerEl.dataset.pillReady = "true";

      if (isInitialMeasure) {
        hasPositionedRef.current = true;
        void pill.offsetWidth;
        requestAnimationFrame(() => {
          if (pillRef.current) {
            pillRef.current.style.transition = "";
          }
        });
      } else if (prevHrefRef.current && prevHrefRef.current !== activeHref) {
        const inner = pillInnerRef.current;
        if (inner) {
          inner.classList.remove("anim-nav-arc-hop");
          void inner.offsetWidth;
          inner.classList.add("anim-nav-arc-hop");
        }
      }

      prevHrefRef.current = activeHref;
    };

    syncPill();

    if (!containerEl || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncPill);
      return () => window.removeEventListener("resize", syncPill);
    }

    const observer = new ResizeObserver(syncPill);
    observer.observe(containerEl);
    window.addEventListener("resize", syncPill);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncPill);
    };
  }, [activeHref, lang]);

  return { containerRef, itemRefs, pillRef, pillInnerRef };
}
