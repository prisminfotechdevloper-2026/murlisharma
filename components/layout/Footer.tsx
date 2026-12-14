"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

export default function Footer() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  const mapsHref =
    COMMON_INFO.mapUrl ||
    "https://maps.google.com/?q=Maa+Baglamukhi+Mandir+Nalkheda";

  const emailAddress = COMMON_INFO.email || "contact@prisminfotechsolution.com";

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/pandit-ji", label: "Pandit ji" },
    { href: "/mandir", label: "Mandir" },
    { href: "/puja-havan", label: "Puja Havan" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <footer className="mt-12 bg-gradient-to-br from-[#B43703] via-[#EA580C] to-[#9A3412] text-white border-t-4 border-[#F59E0B]">
      {/* Main Footer Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Left: Brand, Call/WhatsApp/Email, Address */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand-logo.png"
              alt="पंडित मुरली शर्मा जी"
              className="w-12 h-12 rounded-full object-cover bg-[#FFF8EB] p-0.5 border-2 border-[#FDE68A] shadow-md shrink-0"
            />
            <div>
              <h3 className="font-heading text-xl font-bold text-white leading-tight">
                {lang === "hi"
                  ? "पंडित मुरली शर्मा जी"
                  : "Pandit Murli Sharma Ji"}
              </h3>
              <p className="text-xs sm:text-sm text-[#FEF3C7] font-medium">
                {lang === "hi"
                  ? "माँ बगलामुखी हवन पूजा, नलखेड़ा"
                  : "Maa Baglamukhi Havan Puja, Nalkheda"}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${COMMON_INFO.phone}`}
              className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#C2410C] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <Phone className="w-3.5 h-3.5 fill-[#EA580C] text-[#EA580C]" />
              <span>{lang === "hi" ? "कॉल करें" : "Call Now"}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>{content.whatsappLabel || "WhatsApp"}</span>
            </a>

            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#D97706] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Email</span>
            </a>
          </div>

          {/* Location Bar */}
          <div className="bg-[#7C2D12]/65 border border-[#FDE68A]/35 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#FFFBEB]">
              <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>
                {lang === "hi"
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
              Google Maps →
            </a>
          </div>
        </div>

        {/* Middle: Quick Links */}
        <div className="md:pl-8 space-y-3">
          <h4 className="font-heading text-lg font-bold text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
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

        {/* Right: Follow Us & Mantra */}
        <div className="space-y-4 md:text-right">
          <h4 className="font-heading text-lg font-bold text-white">
            Follow Us
          </h4>
          <div className="flex md:justify-end items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-xl bg-[#1877F2] hover:opacity-90 text-white font-bold flex items-center justify-center shadow-md transition"
            >
              f
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white font-bold flex items-center justify-center shadow-md transition"
            >
              ◎
            </a>
          </div>

          <div className="pt-2 space-y-1">
            <p className="font-heading text-lg font-bold text-[#FDE68A]">
              || जय माँ बगलामुखी ||
            </p>
            <p className="text-sm font-semibold text-white">
              धर्म ही जीवन है
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#451404] text-center py-3.5 px-4 text-xs sm:text-sm text-[#FFFBEB]/95 border-t border-[#FDE68A]/20">
        <p>
          © {new Date().getFullYear()} Pandit Murli Sharma Ji. All Rights
          Reserved. | Designed with devotion ♥
        </p>
        <p className="text-xs text-[#FDE68A] mt-0.5">
          Design &amp; Developed by{" "}
          <span className="underline font-semibold">Prism Infotech</span>
        </p>
      </div>
    </footer>
  );
}