"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const waHref = `https://wa.me/${
    COMMON_INFO.whatsapp || "919993438840"
  }?text=${encodeURIComponent(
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
        <div className="md:col-span-5 space-y-4 min-w-0">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand-logo.png"
              alt="पंडित मुरली शर्मा जी"
              className="w-12 h-12 rounded-full object-cover bg-[#FFF8EB] p-0.5 border-2 border-[#FDE68A] shadow-md shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-bold text-white leading-tight truncate">
                {isHi ? "पंडित मुरली शर्मा जी" : "Pandit Murli Sharma Ji"}
              </h3>
              <p className="text-xs sm:text-sm text-[#FEF3C7] font-medium truncate">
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
            <div className="flex items-center gap-2 text-[#FFFBEB] min-w-0">
              <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span className="truncate">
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

        <div className="md:col-span-3 space-y-3 min-w-0">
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

        <div className="md:col-span-4 bg-[#7C2D12]/45 border border-[#FDE68A]/25 rounded-2xl p-5 space-y-4 min-w-0">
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