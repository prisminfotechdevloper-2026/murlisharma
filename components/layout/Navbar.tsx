"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHi = lang === "hi";

  const navLinks = [
    { href: "/", label: isHi ? "होम" : "Home" },
    { href: "/pandit-ji", label: isHi ? "पंडित जी" : "Pandit ji" },
    { href: "/mandir", label: isHi ? "मंदिर" : "Mandir" },
    { href: "/puja-havan", label: isHi ? "पूजा हवन" : "Puja Havan" },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Anubhav" },
    { href: "/gallery", label: isHi ? "गैलरी" : "Gallery" },
    { href: "/contact", label: isHi ? "संपर्क" : "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#F3C98B] shadow-2xs overflow-x-clip">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Left: Brand Logo + Title */}
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0 flex-1"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/images/brand-logo.png"
            alt="पंडित मुरली शर्मा"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-[#EA580C] shrink-0"
          />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-heading text-xs sm:text-base font-bold text-[#2B0D03] truncate">
              {isHi ? "पंडित मुरली शर्मा" : "Pandit Murli Sharma"}
            </p>
            <p className="text-[10px] sm:text-xs font-medium text-[#B43703] truncate">
              {isHi
                ? "माँ बगलामुखी हवन पूजा, नलखेड़ा"
                : "Maa Baglamukhi Havan Puja, Nalkheda"}
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 shrink-0">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 lg:px-3 py-1.5 rounded-full text-xs lg:text-sm font-bold transition whitespace-nowrap ${
                  active
                    ? "bg-[#EA580C] text-white"
                    : "text-[#3B1206] hover:bg-[#FFF8EB] hover:text-[#C2410C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switch + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-full border border-[#E5A95C] bg-[#FFF8EB] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold leading-none transition whitespace-nowrap cursor-pointer ${
                isHi
                  ? "bg-[#EA580C] text-white shadow-2xs"
                  : "text-[#3B1206] hover:text-[#C2410C]"
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold leading-none transition whitespace-nowrap cursor-pointer ${
                !isHi
                  ? "bg-[#EA580C] text-white shadow-2xs"
                  : "text-[#3B1206] hover:text-[#C2410C]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-[#E5A95C] bg-[#FFF8EB] text-[#7C2D12] flex items-center justify-center shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFFBF2] border-t border-[#F3C98B] px-4 py-3 space-y-1">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2 rounded-xl text-sm font-bold transition ${
                  active
                    ? "bg-[#EA580C] text-white"
                    : "text-[#3B1206] hover:bg-[#FFF8EB]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}