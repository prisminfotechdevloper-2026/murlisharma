"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

export default function Footer() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  const navLinks = [
    { href: "/", label: lang === "hi" ? "मुख्य पृष्ठ" : "Home" },
    { href: "/pandit-ji", label: lang === "hi" ? "पंडित जी" : "Pandit Ji" },
    { href: "/mandir", label: lang === "hi" ? "माँ बगलामुखी धाम" : "Mandir" },
    { href: "/puja-havan", label: lang === "hi" ? "पूजा एवं हवन" : "Puja & Havan" },
    { href: "/gallery", label: lang === "hi" ? "गैलरी" : "Gallery" },
    { href: "/contact", label: lang === "hi" ? "संपर्क करें" : "Contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#9A3412] via-[#C2410C] to-[#7C2D12] text-[#FFFBEB] border-t-2 border-[#FBBF24]/70 mt-12 overflow-hidden">
      {/* Top Kesariya Highlight Strip */}
      <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] border-b border-[#FDE68A]/30">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#FEF3C7]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#FDE68A]" />
            <span>{content.mantraTop || "|| जय माँ बगलामुखी ||"}</span>
          </span>
          <span>
            {lang === "hi"
              ? "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (म.प्र.)"
              : "Maa Baglamukhi Dham, Nalkheda (M.P.)"}
          </span>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Brand & Intro */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand-logo.png"
              alt="पंडित मुरली शर्मा जी"
              className="w-12 h-12 rounded-full object-cover bg-[#FFF8EB] p-1 border-2 border-[#FDE68A] shadow-md shrink-0"
            />
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                {lang === "hi"
                  ? "पंडित मुरली शर्मा जी"
                  : "Pandit Murli Sharma Ji"}
              </h3>
              <p className="text-xs text-[#FDE68A] font-medium">
                {lang === "hi"
                  ? "माँ बगलामुखी हवन एवं पूजा सेवा, नलखेड़ा"
                  : "Maa Baglamukhi Havan & Puja, Nalkheda"}
              </p>
            </div>
          </div>
          <p className="text-sm text-[#FFEDD5]/95 leading-relaxed">
            {lang === "hi"
              ? "वैदिक एवं तंत्रोक्त विधि से विशेष हवन, अनुष्ठान, ग्रह शांति एवं ऑनलाइन संकल्प की सुविधा के लिए संपर्क करें।"
              : "Contact for authentic Vedic and Tantrik havan, special rituals, and online sankalp booking."}
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-heading text-base font-bold text-[#FDE68A] tracking-wide">
            {lang === "hi" ? "त्वरित लिंक" : "Quick Links"}
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-[#FFFBEB] hover:text-[#FDE68A] transition font-medium"
                >
                  <span className="text-[#FBBF24]">✦</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Action Buttons */}
        <div className="space-y-3">
          <h4 className="font-heading text-base font-bold text-[#FDE68A] tracking-wide">
            {lang === "hi" ? "संपर्क विवरण" : "Contact Details"}
          </h4>
          <div className="space-y-2.5 text-sm text-[#FFFBEB]">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FDE68A] mt-0.5 shrink-0" />
              <span>
                {lang === "hi"
                  ? "माँ बगलामुखी मंदिर परिसर के पास, नलखेड़ा, जिला आगर मालवा (म.प्र.)"
                  : "Near Maa Baglamukhi Temple, Nalkheda, Agar Malwa (M.P.)"}
              </span>
            </p>
            <a
              href={`tel:${COMMON_INFO.phone}`}
              className="flex items-center gap-2 font-bold text-white hover:text-[#FDE68A] transition"
            >
              <Phone className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>{COMMON_INFO.phoneFormatted}</span>
            </a>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${COMMON_INFO.phone}`}
              className="inline-flex items-center gap-1.5 bg-[#F59E0B] hover:bg-[#D97706] text-[#2E0B02] font-bold px-3.5 py-2 rounded-full text-xs sm:text-sm shadow-sm transition"
            >
              <Phone className="w-3.5 h-3.5 fill-[#2E0B02]" />
              <span>{lang === "hi" ? "कॉल करें" : "Call Now"}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-3.5 py-2 rounded-full text-xs sm:text-sm shadow-sm transition"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>{content.whatsappLabel || "WhatsApp करें"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#4A1806]/85 border-t border-[#FDE68A]/25">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FDE68A]/90">
          <p>
            © {new Date().getFullYear()}{" "}
            {lang === "hi"
              ? "पंडित मुरली शर्मा जी। सर्वाधिकार सुरक्षित।"
              : "Pandit Murli Sharma Ji. All rights reserved."}
          </p>
          <p className="font-medium text-[#FFFBEB]/90">
            || जय माँ बगलामुखी ||
          </p>
        </div>
      </div>
    </footer>
  );
}