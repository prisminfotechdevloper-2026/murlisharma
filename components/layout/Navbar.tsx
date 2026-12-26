"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Home, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  overlay?: boolean;
}

export default function Navbar({ overlay = false }: NavbarProps) {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pendingNav, setPendingNav] = useState<{
    fromPath: string;
    href: string;
  } | null>(null);
  const [arcPulseKey, setArcPulseKey] = useState(0);
  const [ctaSweepKey, setCtaSweepKey] = useState(0);
  const [menuBurstKey, setMenuBurstKey] = useState(0);
  const [logoBurstKey, setLogoBurstKey] = useState(0);

  const navContainerRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const activePillRef = useRef<HTMLDivElement | null>(null);
  const activePillInnerRef = useRef<HTMLDivElement | null>(null);
  const prevHrefRef = useRef<string | null>(null);

  const isHi = lang === "hi";

  const navLinks = [
    { href: "/", label: isHi ? "होम" : "Home", isHome: true },
    { href: "/puja-havan", label: isHi ? "पूजा और हवन" : "Puja & Havan" },
    { href: "/#havan", label: isHi ? "अनुष्ठान" : "Anushthan" },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Anubhav" },
    { href: "/contact", label: isHi ? "संपर्क" : "Contact" },
  ];

  const activeHref =
    pendingNav && pendingNav.fromPath === pathname ? pendingNav.href : pathname;

  useEffect(() => {
    const syncActivePill = () => {
      const pill = activePillRef.current;
      const targetEl = linkRefs.current[activeHref];
      if (!pill || !targetEl) {
        if (pill) pill.style.opacity = "0";
        return;
      }

      pill.style.width = `${targetEl.offsetWidth}px`;
      pill.style.height = `${targetEl.offsetHeight}px`;
      pill.style.transform = `translate3d(${targetEl.offsetLeft}px, 0, 0)`;
      pill.style.opacity = "1";

      // Trigger parabolic arc hop whenever active tab changes
      if (prevHrefRef.current && prevHrefRef.current !== activeHref) {
        const inner = activePillInnerRef.current;
        if (inner) {
          inner.classList.remove("anim-nav-arc-hop");
          void inner.offsetWidth;
          inner.classList.add("anim-nav-arc-hop");
        }
      }
      prevHrefRef.current = activeHref;
    };

    syncActivePill();

    const navEl = navContainerRef.current;
    if (!navEl || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncActivePill);
      return () => window.removeEventListener("resize", syncActivePill);
    }

    const observer = new ResizeObserver(syncActivePill);
    observer.observe(navEl);
    window.addEventListener("resize", syncActivePill);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncActivePill);
    };
  }, [activeHref, lang]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setPendingNav({ fromPath: pathname, href });
    setArcPulseKey((k) => k + 1);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    setCtaSweepKey((k) => k + 1);
    setPendingNav({ fromPath: pathname, href: "/contact" });
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    setLogoBurstKey((k) => k + 1);
    setPendingNav({ fromPath: pathname, href: "/" });
  };

  const handleMenuToggle = () => {
    setMenuBurstKey((k) => k + 1);
    setMobileOpen((prev) => !prev);
  };

  const headerPositionClass = overlay
    ? "relative md:absolute md:top-0 md:inset-x-0 z-40 bg-surface-tint border-b border-border-subtle md:bg-transparent md:border-b-0"
    : "sticky top-0 z-40 bg-surface-tint/95 backdrop-blur-xs border-b border-border-subtle";

  return (
    <header className={`w-full ${headerPositionClass}`}>
      <div className="site-container h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Om Logo | Brand Name | Translucent Arc-Animated Nav Pill Bar */}
        <div className="flex items-center min-w-0">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group relative flex items-center gap-2.5 sm:gap-3 shrink-0 active:scale-95 transition-transform"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/om-logo.png"
                alt={isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
                width={48}
                height={44}
                priority
                className="w-10 h-10 md:w-11 md:h-11 object-contain shrink-0 transition-transform duration-500 group-hover:rotate-12"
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
              className="hidden md:block h-5 w-[1.5px] bg-brand/45 shrink-0"
            />
            <span className="font-heading text-lg sm:text-xl md:text-[22px] font-bold text-brand tracking-tight whitespace-nowrap">
              {isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
            </span>
          </Link>

          <span
            aria-hidden="true"
            className="hidden lg:block h-5 w-[1.5px] bg-ink-muted/40 mx-4 xl:mx-5 shrink-0"
          />

          {/* Desktop Translucent Pill Bar with Gliding Arc Indicator */}
          <nav
            ref={navContainerRef}
            aria-label="Primary navigation"
            className="relative hidden md:flex items-center gap-1 lg:gap-1.5 bg-white/45 backdrop-blur-md border border-white/55 rounded-full p-1 shadow-2xs md:ml-3 lg:ml-0"
          >
            {/* Moving Gliding Arc Pill */}
            <div
              ref={activePillRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1 opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div
                ref={activePillInnerRef}
                className="relative w-full h-full rounded-full bg-gradient-to-r from-brand-bright to-brand shadow-xs"
              >
                {/* Sweeping golden arc trace on click */}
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
                    linkRefs.current[item.href] = el;
                  }}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-1.5 rounded-full text-sm lg:text-[15px] whitespace-nowrap transition-all duration-300 active:scale-95 ${
                    isActive
                      ? "text-white font-bold"
                      : "text-ink hover:text-brand font-semibold"
                  }`}
                >
                  {item.isHome && isActive && (
                    <Home className="w-3.5 h-3.5 fill-white text-white shrink-0 transition-transform duration-300" />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Desktop CTA Pill with Arc Sweep + Mobile Orbital Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            onClick={handleCtaClick}
            className="group relative overflow-hidden hidden md:inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm lg:text-[15px] px-5 lg:px-6 py-2.5 rounded-full border border-white/50 shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap"
          >
            {/* Hover / Click Golden Arc Sweep */}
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

          <button
            type="button"
            onClick={handleMenuToggle}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="relative md:hidden w-11 h-11 rounded-full bg-brand hover:bg-brand-hover text-white flex items-center justify-center shadow-xs transition-all duration-200 active:scale-90 shrink-0 cursor-pointer"
          >
            {menuBurstKey > 0 && (
              <span
                key={menuBurstKey}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light anim-nav-orbital"
              />
            )}
            <span
              className={`transition-transform duration-300 ${
                mobileOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with Smooth Arc Entry */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-soft border-t border-border-subtle px-4 py-4 space-y-2 shadow-md">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navLinks.map((item) => {
              const isActive = activeHref === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative overflow-hidden flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? "bg-gradient-to-r from-brand-bright to-brand text-white shadow-xs"
                      : "text-ink hover:bg-surface-tint"
                  }`}
                >
                  {item.isHome && <Home className="w-4 h-4 shrink-0" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-border-subtle flex items-center justify-between gap-3">
            <Link
              href="/contact"
              onClick={handleCtaClick}
              className="group relative overflow-hidden flex-1 inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm px-4 py-2.5 rounded-full active:scale-95 transition-transform"
            >
              <CalendarDays className="w-4 h-4 shrink-0" />
              <span>{isHi ? "बुकिंग करें" : "Book Now"}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-border-warm bg-white p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                  isHi ? "bg-brand text-white" : "text-ink"
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                  !isHi ? "bg-brand text-white" : "text-ink"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
