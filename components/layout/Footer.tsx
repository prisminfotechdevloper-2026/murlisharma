"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const FACEBOOK_URL = "https://www.facebook.com/share/1DMUhkxqth/";
const INSTAGRAM_URL =
  "https://www.instagram.com/muralisarmabagalamukhi?lqvp=MnA0dnRta3Q3YnA1";
const PRISM_URL = "https://prisminfotechsolution.com/";

function FacebookBrandIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramBrandIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [logoErr, setLogoErr] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const quickLinks = [
    { href: "/", label: content.nav.home },
    { href: "/pandit-ji", label: content.nav.panditJi },
    { href: "/mandir", label: content.nav.mandir },
    { href: "/puja-havan", label: content.nav.pujaHavan },
    { href: "/gallery", label: content.nav.gallery },
    { href: "/contact", label: content.nav.contact },
  ];

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  const handleEmailAction = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(COMMON_INFO.email).catch(() => {});
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  return (
    <footer className="bg-brown-footer text-[#3B1206] relative overflow-hidden">
      {/* Animated Golden Top Accent Strip */}
      <div className="anim-shimmer-wrap h-1.5 w-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#EA580C]" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-4 py-6 sm:py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-7 text-xs sm:text-sm anim-enter">
        {/* Column 1: Brand + Compact Contact Row + Location */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#EA580C] bg-white flex items-center justify-center shrink-0 shadow-xs anim-float">
              {!logoErr ? (
                <img
                  src="/images/brand-logo.png"
                  alt={content.subBrand}
                  onError={() => setLogoErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-heading font-bold text-lg text-[#EA580C]">
                  ॐ
                </span>
              )}
            </div>
            <div className="leading-tight">
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#7C2D12]">
                {content.panditName}
              </h3>
              <p className="text-[11px] sm:text-xs font-semibold text-[#9A3412]">
                {content.subBrand}
              </p>
            </div>
          </div>

          {/* 3-Column Compact Icon Strip */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 pt-0.5">
            <a
              href={`tel:${COMMON_INFO.phone}`}
              aria-label="Call"
              title={COMMON_INFO.phoneFormatted}
              className="group inline-flex items-center justify-center sm:justify-start gap-1.5 bg-white hover:bg-[#FFF4E0] border border-[#E6A145] hover:border-[#EA580C] px-2.5 py-1.5 rounded-xl font-bold text-[#3B1206] shadow-2xs hover:shadow-sm transition hover:-translate-y-0.5 active:scale-95"
            >
              <span className="w-6 h-6 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                <Phone className="w-3 h-3 fill-white" />
              </span>
              <span className="text-[11px] sm:text-xs">
                {lang === "hi" ? "कॉल करें" : "Call"}
              </span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title={content.whatsappLabel}
              className="group inline-flex items-center justify-center sm:justify-start gap-1.5 bg-white hover:bg-[#F0FDF4] border border-[#86EFAC] hover:border-[#22C55E] px-2.5 py-1.5 rounded-xl font-bold text-[#15803D] shadow-2xs hover:shadow-sm transition hover:-translate-y-0.5 active:scale-95"
            >
              <span className="w-6 h-6 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                <MessageCircle className="w-3 h-3 fill-white" />
              </span>
              <span className="text-[11px] sm:text-xs">WhatsApp</span>
            </a>

            <a
              href={`mailto:${COMMON_INFO.email}`}
              onClick={handleEmailAction}
              aria-label="Email"
              title={COMMON_INFO.email}
              className="group inline-flex items-center justify-center sm:justify-start gap-1.5 bg-white hover:bg-[#FFF4E0] border border-[#E6A145] hover:border-[#F59E0B] px-2.5 py-1.5 rounded-xl font-bold text-[#3B1206] shadow-2xs hover:shadow-sm transition hover:-translate-y-0.5 active:scale-95"
            >
              <span className="w-6 h-6 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                {copiedEmail ? (
                  <Check className="w-3 h-3 text-white" />
                ) : (
                  <Mail className="w-3 h-3" />
                )}
              </span>
              <span className="text-[11px] sm:text-xs">
                {copiedEmail ? (lang === "hi" ? "कॉपी हुआ" : "Copied") : "Email"}
              </span>
            </a>
          </div>

          {/* Compact Location + Maps Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white/80 border border-[#F3C98B] rounded-xl px-3 py-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#3B1206]">
              <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
              <span>{content.fullLocation}</span>
            </div>
            <a
              href={COMMON_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="anim-shimmer-wrap bg-[#EA580C] hover:bg-[#C2410C] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shrink-0 transition active:scale-95"
            >
              {content.footer.mapBtn}
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-3 space-y-2 border-t md:border-t-0 border-[#F3C98B] pt-3.5 md:pt-0">
          <h3 className="font-heading text-sm sm:text-base font-bold text-[#7C2D12]">
            {content.footer.quickLinksTitle}
          </h3>
          <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5 font-semibold text-xs sm:text-sm">
            {quickLinks.map((ql) => (
              <li key={ql.href}>
                <Link
                  href={ql.href}
                  className="group inline-flex items-center gap-1.5 hover:text-[#C2410C] transition"
                >
                  <span className="text-[#EA580C] text-[10px] group-hover:translate-x-0.5 transition">
                    ✦
                  </span>
                  <span>{ql.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Social + Mantra */}
        <div className="lg:col-span-4 border-t lg:border-t-0 border-[#F3C98B] pt-3.5 lg:pt-0 flex flex-row lg:flex-col items-center lg:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h3 className="font-heading text-sm sm:text-base font-bold text-[#7C2D12]">
              {content.footer.followTitle}
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1877F2] hover:bg-[#145DBF] text-white flex items-center justify-center shadow-xs hover:shadow-md transition hover:-translate-y-0.5 active:scale-95"
              >
                <FacebookBrandIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-95 text-white flex items-center justify-center shadow-xs hover:shadow-md transition hover:-translate-y-0.5 active:scale-95"
              >
                <InstagramBrandIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          <div className="text-right lg:text-left anim-float">
            <p className="font-heading text-sm sm:text-lg font-bold text-[#7C2D12]">
              {content.mantraCenter}
            </p>
            <p className="text-[11px] sm:text-xs font-bold text-[#C2410C]">
              {content.footer.rightTagline}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright + Prism Infotech Credit */}
      <div className="bg-[#5A1E0A] text-[#FFFBEB] py-2.5 px-3 text-center text-[11px] sm:text-xs space-y-0.5">
        <p>{content.footer.copyright}</p>
        <p className="text-[#FDE68A]">
          Design &amp; Developed by{" "}
          <a
            href={PRISM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-bold hover:text-white transition"
          >
            Prism Infotech
          </a>
        </p>
      </div>
    </footer>
  );
}