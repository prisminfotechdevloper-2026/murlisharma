"use client";

import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

export default function HeroSection() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [panditImgErr, setPanditImgErr] = useState(false);
  const [deviImgErr, setDeviImgErr] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#6A1806] via-[#8F240A] to-[#4A1104] text-white border-b-4 border-[#D97706]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.22),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-3 flex justify-center">
          <div className="relative w-52 h-60 sm:w-60 sm:h-72 rounded-2xl overflow-hidden border-2 border-[#FBBF24]/70 bg-[#3E0D03] shadow-2xl">
            {!panditImgErr ? (
              <img
                src="/images/pandit-ji.png"
                alt={content.panditName}
                onError={() => setPanditImgErr(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#FFE8A3]">
                <span className="text-4xl mb-2">ॐ</span>
                <p className="text-xs opacity-90">
                  Add <code>public/images/pandit-ji.png</code>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 text-center space-y-2.5">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#FDE68A]">
            {content.mantraCenter}
          </p>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFFBEB] drop-shadow">
            {content.panditName}
          </h1>

          <p className="text-xs sm:text-sm font-medium text-[#FCD34D]">
            {content.fatherName}
          </p>

          <div className="inline-flex items-center gap-1.5 bg-[#3D0D03]/80 border border-[#F59E0B]/50 px-3.5 py-1 rounded-full text-sm font-semibold text-[#FEF3C7]">
            <MapPin className="w-4 h-4 text-[#FBBF24]" />
            <span>{content.city}</span>
          </div>

          <p className="text-sm sm:text-base font-medium text-[#FFEDD5] pt-1">
            {content.title}
          </p>
          <p className="text-base sm:text-lg font-bold text-[#FDE047]">
            {content.temple}
          </p>

          <div className="pt-1">
            <a
              href={`tel:${COMMON_INFO.phone}`}
              className="inline-flex items-center gap-2.5 bg-gradient-to-b from-[#9A240A] to-[#5E1203] hover:from-[#B42B0D] hover:to-[#741704] text-[#FFFBEB] font-bold text-lg sm:text-xl px-6 py-2.5 rounded-full border-2 border-[#FBBF24] shadow-lg transition"
            >
              <Phone className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]" />
              <span>{COMMON_INFO.phone}</span>
            </a>
          </div>

          <p className="font-heading text-base sm:text-lg text-[#FDE68A] pt-1 italic">
            &ldquo;{content.tagline}&rdquo;
          </p>
        </div>

        <div className="lg:col-span-3 flex justify-center">
          <div className="relative w-52 h-60 sm:w-60 sm:h-72 rounded-2xl overflow-hidden border-2 border-[#FBBF24]/70 bg-[#3E0D03] shadow-2xl">
            {!deviImgErr ? (
              <img
                src="/images/maa-baglamukhi.png"
                alt={`${content.temple} ${content.city}`}
                onError={() => setDeviImgErr(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#FFE8A3]">
                <span className="text-4xl mb-2">🪷</span>
                <p className="text-xs opacity-90">
                  Add <code>public/images/maa-baglamukhi.png</code>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}