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

  const [prevPath, setPrevPath] = useState(pathname);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [sheenKey, setSheenKey] = useState(0);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setPendingHref(null);
  }

  const items = [
    { href: "/", label: isHi ? "होम" : "Home", icon: Home },
    { href: "/puja-havan", label: isHi ? "पूजा हवन" : "Puja", icon: Flame },
    { href: "/mandir", label: isHi ? "मंदिर" : "Mandir", icon: Landmark },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Reviews", icon: BadgeCheck },
    { href: "/contact", label: isHi ? "बुकिंग" : "Book", icon: CalendarDays },
  ];

  const activeHref = pendingHref ?? pathname;

  const { containerRef, itemRefs, pillRef, pillInnerRef } =
    useGlidingNavPill<HTMLSpanElement>(activeHref, lang);

  const handleTabClick = (href: string) => {
    if (href !== activeHref) {
      setPendingHref(href);
      setSheenKey((k) => k + 1);
    }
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
          className="pointer-events-none absolute left-0 top-0 opacity-0 transition-[transform,width,opacity] duration-[460ms] ease-[cubic-bezier(0.25,1,0.35,1)]"
        >
          <div
            ref={pillInnerRef}
            className="relative overflow-hidden w-full h-full rounded-full bg-gradient-to-r from-brand-bright to-brand shadow-[0_3px_10px_rgba(124,10,10,0.24)] ring-1 ring-gold/35"
          >
            {sheenKey > 0 && (
              <span
                key={sheenKey}
                className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-gold-light/45 to-transparent anim-nav-pill-sheen"
              />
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
              className="group relative z-10 flex flex-col items-center justify-center gap-0.5 py-1.5"
            >
              <span
                ref={(el) => {
                  itemRefs.current[item.href] = el;
                }}
                className={`inline-flex items-center justify-center rounded-full px-3.5 py-1 transition-colors duration-250 ${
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
