"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp || "919993438840"}?text=${encodeURIComponent(
    isHi
      ? "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
      : "Jai Maa Baglamukhi! I would like to inquire about Puja / Havan booking."
  )}`;

  const mapsHref =
    COMMON_INFO.mapUrl ||
    "https://maps.google.com/?q=Maa+Baglamukhi+Mandir+Nalkheda";

  const emailAddress = COMMON_INFO.email || "Sharmamurli758@Gmail.com";

  const quickLinks = [
    { href: "/", label: isHi ? "होम" : "Home" },
    { href: "/pandit-ji", label: isHi ? "पंडित जी" : "Pandit Ji" },
    { href: "/mandir", label: isHi ? "मंदिर" : "Mandir" },
    { href: "/puja-havan", label: isHi ? "पूजा हवन" : "Puja Havan" },
    { href: "/anubhav", label: isHi ? "अनुभव" : "Anubhav" },
    { href: "/gallery", label: isHi ? "गैलरी" : "Gallery" },
    { href: "/contact", label: isHi ? "संपर्क" : "Contact" },
  ];

  return (
    <footer className="mt-12 bg-gradient-to-br from-[#B43703] via-[#EA580C] to-[#9A3412] text-white border-t-4 border-[#F59E0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Brand & Contact Actions (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand-logo.png"
              alt="पंडित मुरली शर्मा जी"
              className="w-12 h-12 rounded-full object-cover bg-[#FFF8EB] p-0.5 border-2 border-[#FDE68A] shadow-md shrink-0"
            />
            <div>
              <h3 className="font-heading text-xl font-bold text-white leading-tight">
                {isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
              </h3>
              <p className="text-xs sm:text-sm text-[#FEF3C7] font-medium">
                {isHi
                  ? "माँ बगलामुखी हवन पूजा, नलखेड़ा"
                  : "Maa Baglamukhi Havan Puja, Nalkheda"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${COMMON_INFO.phone || "9993438840"}`}
              className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#C2410C] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <Phone className="w-3.5 h-3.5 fill-[#EA580C] text-[#EA580C]" />
              <span>{isHi ? "कॉल करें" : "Call Now"}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#D97706] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Email</span>
            </a>
          </div>

          <div className="bg-[#7C2D12]/65 border border-[#FDE68A]/35 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#FFFBEB]">
              <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>
                {isHi
                  ? "माँ बगलामुखी मंदिर परिसर, नलखेड़ा, मध्य प्रदेश"
                  : "Maa Baglamukhi Temple Campus, Nalkheda, M.P."}
              </span>
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="bg-[#EA580C] hover:bg-[#C2410C] border border-[#FDE68A]/40 text-white font-bold px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition shrink-0"
            >
              Google Maps -&gt;
            </a>
          </div>
        </div>

        {/* Middle: Quick Links (3 cols) */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-heading text-lg font-bold text-white">
            {isHi ? "त्वरित लिंक" : "Quick Links"}
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-[#FFFBEB] hover:text-[#FDE68A] transition font-medium"
                >
                  <span className="text-[#FDE68A] text-xs">✦</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Follow Us & Sacred Mantra (4 cols) */}
        <div className="md:col-span-4 bg-[#7C2D12]/45 border border-[#FDE68A]/25 rounded-2xl p-5 space-y-4">
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-3">
              {isHi ? "सोशल मीडिया" : "Follow Us"}
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-[#1877F2] hover:brightness-110 text-white flex items-center justify-center shadow-md transition"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 text-white flex items-center justify-center shadow-md transition"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-[#FDE68A]/20">
            <p className="font-heading text-lg font-bold text-[#FDE68A]">
              || जय माँ बगलामुखी ||
            </p>
            <p className="text-xs text-[#FFFBEB]/90 mt-1">
              {isHi
                ? "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (म.प्र.)"
                : "Maa Baglamukhi Siddh Peeth, Nalkheda (M.P.)"}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Strip: Prism Infotech Solution first, Pandit Murli Sharma Ji below */}
      <div className="bg-[#451404] text-center py-3.5 px-4 text-xs sm:text-sm text-[#FFFBEB]/95 border-t border-[#FDE68A]/20 space-y-1">
        <p className="font-semibold text-[#FDE68A]">
          Design &amp; Developed by{" "}
          <span className="underline">Prism Infotech Solution</span>
        </p>
        <p className="text-xs text-[#FFFBEB]/90">
          © 2026 Pandit Murli Sharma Ji. All Rights Reserved. | Designed with
          devotion ♥
        </p>
      </div>
    </footer>
  );
}