"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

interface AboutMandirProps {
  onOpenBooking: (selectedHavan?: string) => void;
}

export default function AboutMandir({ onOpenBooking }: AboutMandirProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [mandirImgErr, setMandirImgErr] = useState(false);

  return (
    <section id="about" className="bg-[#FDF5E6] py-10 px-4 border-b border-[#E5C28A]/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Left: Mandir Photo */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl overflow-hidden border-2 border-[#D4A359] bg-[#FFFDF9] shadow-md aspect-[4/3]">
            {!mandirImgErr ? (
              <img
                src="/images/mandir-nalkheda.jpg"
                alt={content.aboutSection.heading}
                onError={() => setMandirImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FEF3C7] text-[#6E1706]">
                <span className="text-4xl mb-2">🛕</span>
                <p className="text-xs font-semibold">
                  Add <code>public/images/mandir-nalkheda.jpg</code>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Center: About Mandir Text */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs sm:text-sm font-bold text-[#B45309]">
            {content.aboutSection.subtitle}
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#5A1405]">
            {content.aboutSection.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#4A1808] leading-relaxed">
            {content.aboutSection.description}
          </p>
          <div className="pt-1">
            <a
              href="#havan"
              className="inline-flex items-center gap-1.5 bg-gradient-to-b from-[#E68A1E] to-[#B85D06] hover:from-[#D97706] hover:to-[#9A4B04] text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow transition"
            >
              {content.aboutSection.moreBtn}
            </a>
          </div>
        </div>

        {/* Right: "क्या आप भी चाहते हैं?" Checklist Card */}
        <div className="lg:col-span-3">
          <div className="bg-[#FFFDF9] border border-[#E2BA78] rounded-2xl p-5 shadow-md space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#6E1706] border-b border-[#F3E2C3] pb-2">
              {content.aboutSection.checklistTitle}
            </h3>

            <ul className="space-y-2.5 text-sm font-semibold text-[#3B1206]">
              {content.aboutSection.checklist.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="w-full bg-gradient-to-b from-[#E68A1E] to-[#B85D06] hover:from-[#D97706] hover:to-[#9A4B04] text-white font-bold text-sm py-2.5 rounded-lg shadow transition cursor-pointer"
            >
              {content.aboutSection.bookNowBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}