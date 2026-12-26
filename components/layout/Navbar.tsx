"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useGlidingNavPill } from "@/hooks/useGlidingNavPill";

interface NavbarProps {
  overlay?: boolean;
}

function getNavLinks(isHi: boolean) {
  return [
    { href: "/", label: isHi ? "होम" : "Home", isHome: true },
    { href: "/puja-havan", label: isHi ? "पूजा और हवन" : "Puja & Havan" },
    { href: "/mandir", label: isHi ? "मंदिर" : "Mandir" },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Anubhav" },
    { href: "/contact", label: isHi ? "संपर्क" : "Contact" },
  ];
}

export default function Navbar({ overlay = false }: NavbarProps) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [pendingNav, setPendingNav] = useState<{
    fromPath: string;
    href: string;
  } | null>(null);
  const [arcPulseKey, setArcPulseKey] = useState(0);
  const [ctaSweepKey, setCtaSweepKey] = useState(0);
  const [logoBurstKey, setLogoBurstKey] = useState(0);

  const isHi = lang === "hi";
  const navLinks = getNavLinks(isHi);
  const activeHref =
    pendingNav && pendingNav.fromPath === pathname ? pendingNav.href : pathname;

  const { containerRef, itemRefs, pillRef, pillInnerRef } =
    useGlidingNavPill<HTMLAnchorElement>(activeHref, lang);

  const handleNavClick = (href: string) => {
    setPendingNav({ fromPath: pathname, href });
    setArcPulseKey((k) => k + 1);
  };

  const handleCtaClick = () => {
    setCtaSweepKey((k) => k + 1);
    setPendingNav({ fromPath: pathname, href: "/contact" });
  };

  const handleLogoClick = () => {
    setLogoBurstKey((k) => k + 1);
    setPendingNav({ fromPath: pathname, href: "/" });
  };

  const headerPositionClass = overlay
    ? "relative md:absolute md:top-0 md:inset-x-0 z-40 bg-surface-tint border-b border-border-subtle md:bg-transparent md:border-b-0"
    : "sticky top-0 z-40 bg-surface-tint/95 backdrop-blur-xs border-b border-border-subtle";

  return (
    <header className={`w-full ${headerPositionClass}`}>
      <div className="site-container h-16 md:h-[72px] flex items-center justify-between gap-2 sm:gap-3 lg:gap-4">
        <div className="flex items-center min-w-0">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group relative flex items-center gap-2 sm:gap-2.5 shrink-0 active:scale-95 transition-transform"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/om-logo.png"
                alt={isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
                width={48}
                height={44}
                priority
                className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 object-contain shrink-0 transition-transform duration-500 group-hover:rotate-12"
              />
              {logoBurstKey > 0 && (
                <span
                  key={logoBurstKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold anim-nav-orbital"
                />
              )}
            </div>
            <span
              aria-hidden="true"
              className="hidden lg:block h-5 w-[1.5px] bg-brand/45 shrink-0"
            />
            <span className="font-heading text-[16px] sm:text-lg lg:text-xl xl:text-[22px] font-bold text-brand tracking-tight whitespace-nowrap">
              {isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
            </span>
          </Link>

          <span
            aria-hidden="true"
            className="hidden xl:block h-5 w-[1.5px] bg-ink-muted/40 mx-4 shrink-0"
          />

          <nav
            ref={containerRef}
            data-pill-ready="false"
            aria-label="Primary navigation"
            className="group/nav relative hidden lg:flex items-center gap-1 bg-white/50 backdrop-blur-md border border-white/60 rounded-full p-1 shadow-2xs lg:ml-3 xl:ml-0"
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
                  <svg
                    key={arcPulseKey}
                    viewBox="0 0 120 36"
                    preserveAspectRatio="none"
                    className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] overflow-visible"
                  >
                    <path
                      d="M10 30 Q60 -8 110 30"
                      fill="none"
                      stroke="#FCD34D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="anim-nav-arc-stroke"
                    />
                  </svg>
                )}
              </div>
            </div>

            {navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    itemRefs.current[item.href] = el;
                  }}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative z-10 inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 rounded-full text-sm xl:text-[15px] whitespace-nowrap transition-colors duration-300 active:scale-95 ${
                    isActive
                      ? "text-white font-bold group-data-[pill-ready=false]/nav:bg-gradient-to-r group-data-[pill-ready=false]/nav:from-brand-bright group-data-[pill-ready=false]/nav:to-brand group-data-[pill-ready=false]/nav:shadow-xs"
                      : "text-ink hover:text-brand font-semibold"
                  }`}
                >
                  {item.isHome && (
                    <Home
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${
                        isActive ? "fill-white text-white" : ""
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={isHi ? "भाषा चुनें" : "Switch language"}
            className="inline-flex items-center rounded-full bg-white/75 backdrop-blur-md border border-border-warm/80 p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={isHi}
              className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-[transform,background-color,color,box-shadow] duration-200 active:scale-95 cursor-pointer ${
                isHi
                  ? "bg-brand text-white shadow-2xs"
                  : "text-ink hover:text-brand"
              }`}
            >
              <span className="sm:hidden">हि</span>
              <span className="hidden sm:inline">हिन्दी</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={!isHi}
              className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-[transform,background-color,color,box-shadow] duration-200 active:scale-95 cursor-pointer ${
                !isHi
                  ? "bg-brand text-white shadow-2xs"
                  : "text-ink hover:text-brand"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/contact"
            onClick={handleCtaClick}
            className="group relative overflow-hidden hidden lg:inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm xl:text-[15px] px-4 xl:px-5 py-2.5 rounded-full border border-white/50 shadow-sm transition-[transform,background-color] duration-200 active:scale-95 whitespace-nowrap"
          >
            <span
              key={ctaSweepKey}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-gold-light/40 to-transparent opacity-0 nav-cta-sweep-hover ${
                ctaSweepKey > 0 ? "anim-nav-cta-sweep" : ""
              }`}
            />
            <CalendarDays className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="relative z-10">
              {isHi ? "बुकिंग करें" : "Book Now"}
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </header>
  );
}
