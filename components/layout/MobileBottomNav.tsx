"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  CalendarDays,
  Flame,
  Home,
  Landmark,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useGlidingNavPill } from "@/hooks/useGlidingNavPill";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [pendingNav, setPendingNav] = useState<{
    fromPath: string;
    href: string;
  } | null>(null);
  const [arcPulseKey, setArcPulseKey] = useState(0);

  const items = [
    { href: "/", label: isHi ? "होम" : "Home", icon: Home },
    { href: "/puja-havan", label: isHi ? "पूजा हवन" : "Puja", icon: Flame },
    { href: "/mandir", label: isHi ? "मंदिर" : "Mandir", icon: Landmark },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Reviews", icon: BadgeCheck },
    { href: "/contact", label: isHi ? "बुकिंग" : "Book", icon: CalendarDays },
  ];

  const activeHref =
    pendingNav && pendingNav.fromPath === pathname ? pendingNav.href : pathname;

  const { containerRef, itemRefs, pillRef, pillInnerRef } =
    useGlidingNavPill<HTMLSpanElement>(activeHref, lang);

  const handleTabClick = (href: string) => {
    setPendingNav({ fromPath: pathname, href });
    setArcPulseKey((k) => k + 1);
  };

  return (
    <nav
      aria-label={isHi ? "मोबाइल नेविगेशन" : "Mobile bottom navigation"}
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-surface/95 backdrop-blur-md border-t border-border-warm/80 shadow-[0_-6px_22px_rgba(43,13,3,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div
        ref={(el) => {
          containerRef.current = el;
        }}
        data-pill-ready="false"
        className="group/mnav relative grid grid-cols-5 h-16 max-w-xl mx-auto px-1"
      >
        <div
          ref={pillRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div
            ref={pillInnerRef}
            className="relative w-full h-full rounded-full bg-gradient-to-r from-brand-bright to-brand shadow-xs"
          >
            {arcPulseKey > 0 && (
              <>
                <span
                  key={`burst-${arcPulseKey}`}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light anim-nav-orbital"
                />
                <svg
                  key={`arc-${arcPulseKey}`}
                  viewBox="0 0 64 28"
                  preserveAspectRatio="none"
                  className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] overflow-visible"
                >
                  <path
                    d="M6 24 Q32 -12 58 24"
                    fill="none"
                    stroke="#FCD34D"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="anim-nav-arc-stroke"
                  />
                </svg>
              </>
            )}
          </div>
        </div>

        {items.map((item) => {
          const isActive = activeHref === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => handleTabClick(item.href)}
              aria-current={isActive ? "page" : undefined}
              className="group relative z-10 flex flex-col items-center justify-center gap-0.5 py-1.5 transition-transform duration-150 active:scale-90"
            >
              <span
                ref={(el) => {
                  itemRefs.current[item.href] = el;
                }}
                className={`inline-flex items-center justify-center rounded-full px-3.5 py-1 transition-colors duration-300 ${
                  isActive
                    ? "text-gold-light group-data-[pill-ready=false]/mnav:bg-gradient-to-r group-data-[pill-ready=false]/mnav:from-brand-bright group-data-[pill-ready=false]/mnav:to-brand group-data-[pill-ready=false]/mnav:shadow-xs"
                    : "text-ink-muted group-hover:text-brand"
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
              </span>

              <span
                className={`text-[10px] sm:text-[11px] leading-tight whitespace-nowrap transition-colors ${
                  isActive
                    ? "font-extrabold text-brand"
                    : "font-semibold text-ink-muted group-hover:text-brand"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
