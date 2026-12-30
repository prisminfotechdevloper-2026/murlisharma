"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useBooking } from "@/context/BookingContext";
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
  const { bookingHref, arrivalSeq, desktopTargetRef } =
    useBooking();
  const [prevPath, setPrevPath] = useState(pathname);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [sheenKey, setSheenKey] = useState(0);
  const [ctaSweepKey, setCtaSweepKey] = useState(0);
  const [logoBurstKey, setLogoBurstKey] = useState(0);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setPendingHref(null);
  }

  const isHi = lang === "hi";
  const navLinks = getNavLinks(isHi);
  const activeHref = pendingHref ?? pathname;

  const { containerRef, itemRefs, pillRef, pillInnerRef } =
    useGlidingNavPill<HTMLAnchorElement>(activeHref, lang);

  const handleNavClick = (href: string) => {
    if (href !== activeHref) {
      setPendingHref(href);
      setSheenKey((k) => k + 1);
    }
  };

  const handleCtaClick = () => {
    setCtaSweepKey((k) => k + 1);
    if (activeHref !== "/contact") {
      setPendingHref("/contact");
      setSheenKey((k) => k + 1);
    }
  };

  const handleLogoClick = () => {
    setLogoBurstKey((k) => k + 1);
    if (activeHref !== "/") {
      setPendingHref("/");
      setSheenKey((k) => k + 1);
    }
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
                alt={isHi ? "पंडित मुरली मनोहर शर्मा जी" : "Pandit Murli Manohar Sharma Ji"}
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
              {isHi ? "पंडित मुरली मनोहर शर्मा जी" : "Pandit Murli Manohar Sharma Ji"}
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
            className="group/nav relative hidden lg:flex items-center gap-1 bg-white/55 backdrop-blur-md border border-white/65 rounded-full p-1 shadow-2xs lg:ml-3 xl:ml-0"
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
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 rounded-full text-sm xl:text-[15px] whitespace-nowrap transition-[color,background-color] duration-250 ${
                    isActive
                      ? "text-white font-bold group-data-[pill-ready=false]/nav:bg-gradient-to-r group-data-[pill-ready=false]/nav:from-brand-bright group-data-[pill-ready=false]/nav:to-brand group-data-[pill-ready=false]/nav:shadow-xs"
                      : "text-ink hover:text-brand hover:bg-surface-warm/75 font-semibold"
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
            ref={desktopTargetRef}
            href={bookingHref}
            onClick={handleCtaClick}
            className="anim-cta-windup group relative hidden lg:inline-flex rounded-full"
          >
            <span
              key={arrivalSeq > 0 ? `desk-arrive-${arrivalSeq}` : "desk-cta-idle"}
              className={`relative overflow-visible inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm xl:text-[15px] px-4 xl:px-5 py-2.5 rounded-full border border-white/50 shadow-sm whitespace-nowrap ${
                arrivalSeq > 0 ? "anim-booking-arrive" : ""
              }`}
            >
              {arrivalSeq > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full border-2 border-gold-light anim-nav-orbital"
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
              >
                <span
                  key={ctaSweepKey}
                  className={`block w-full h-full bg-gradient-to-r from-transparent via-gold-light/40 to-transparent opacity-0 nav-cta-sweep-hover ${
                    ctaSweepKey > 0 || arrivalSeq > 0 ? "anim-nav-cta-sweep" : ""
                  }`}
                />
              </span>
              <CalendarDays className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
              <span className="relative z-10">
                {isHi ? "बुकिंग करें" : "Book Now"}
              </span>
              <ArrowRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
