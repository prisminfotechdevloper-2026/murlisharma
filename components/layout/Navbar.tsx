"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";
import BookingModal from "@/components/booking/BookingModal";

export default function Navbar() {
  const { lang, setLanguage } = useLanguage();
  const content = SITE_DATA[lang];
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [logoErr, setLogoErr] = useState(false);

  const navItems = [
    { href: "/", label: content.nav.home },
    { href: "/pandit-ji", label: content.nav.panditJi },
    { href: "/mandir", label: content.nav.mandir },
    { href: "/puja-havan", label: content.nav.pujaHavan },
    { href: "/gallery", label: content.nav.gallery },
    { href: "/contact", label: content.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#F3C98B] shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo + Name */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#EA580C] bg-[#FFF4E0] flex items-center justify-center shadow-xs group-hover:scale-105 transition">
              {!logoErr ? (
                <img
                  src="/images/brand-logo.png"
                  alt={content.subBrand}
                  onError={() => setLogoErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-heading font-bold text-xl text-[#EA580C]">
                  ॐ
                </span>
              )}
            </div>
            <div className="leading-tight">
              <p className="font-heading font-bold text-sm sm:text-base text-[#3B1206]">
                {content.panditShort}
              </p>
              <p className="text-[10px] sm:text-[11px] font-semibold text-[#9A3412] truncate max-w-[175px] sm:max-w-none">
                {content.subBrand}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-bold transition ${
                    active
                      ? "bg-[#EA580C] text-white shadow-2xs"
                      : "text-[#3B1206] hover:bg-[#FFF4E0] hover:text-[#C2410C]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Toggle + Book CTA + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center bg-[#FFF4E0] border border-[#E6A145] rounded-full p-0.5 text-[11px] font-extrabold">
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === "hi"
                    ? "bg-[#EA580C] text-white"
                    : "text-[#7C2D12] hover:text-[#EA580C]"
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === "en"
                    ? "bg-[#EA580C] text-white"
                    : "text-[#7C2D12] hover:text-[#EA580C]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 bg-orange-cta text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs hover:opacity-95 transition active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{content.nav.bookBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#E6A145] bg-[#FFF8EB] text-[#7C2D12] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFDF8] border-t border-[#F3C98B] px-4 py-3 space-y-1.5 shadow-lg">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3.5 py-2 rounded-xl text-sm font-bold ${
                    active
                      ? "bg-[#EA580C] text-white"
                      : "text-[#3B1206] hover:bg-[#FFF4E0]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}