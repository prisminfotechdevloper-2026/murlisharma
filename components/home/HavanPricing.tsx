"use client";

import React, { useState } from "react";
import { Clock, Flame, X, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, HavanPackage } from "@/data/siteData";

interface HavanPricingProps {
  onOpenBooking: (selectedHavan?: string) => void;
}

export default function HavanPricing({ onOpenBooking }: HavanPricingProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [selectedDetail, setSelectedDetail] = useState<HavanPackage | null>(null);

  return (
    <section id="havan" className="bg-[#FFF9EE] py-12 px-4 border-b border-[#E5C28A]/60">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-1.5 mb-9">
          <p className="text-xs sm:text-sm font-bold text-[#B45309]">
            {content.havanSection.topTag}
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#5A1405] inline-flex items-center justify-center gap-2">
            <span>🔥</span>
            <span>{content.havanSection.heading}</span>
            <span>🔥</span>
          </h2>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.havanSection.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-[#FFFDF9] border border-[#E2BA78] hover:border-[#C86D09] rounded-2xl p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                {/* Badge + Flame Icon */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block bg-[#FEF3C7] text-[#9A3412] border border-[#F59E0B]/40 text-xs font-bold px-3 py-1 rounded-full">
                    {pkg.badge}
                  </span>
                  <Flame className="w-4 h-4 text-[#EA580C]" />
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-heading text-xl font-bold text-[#3B1206] leading-snug">
                  {pkg.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#7C4A21] mt-1.5 min-h-[40px]">
                  {pkg.subtitle}
                </p>

                {/* Dakshina & Duration Box */}
                <div className="mt-4 bg-[#FDF5E6] border border-[#EAD0A1] rounded-xl p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#8C4A19]">
                      {content.havanSection.dakshinaLabel}
                    </p>
                    <p className="text-2xl font-extrabold text-[#5A1405]">
                      {pkg.dakshina}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-[#8C4A19] inline-flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3 text-[#D97706]" />
                      <span>{content.havanSection.timeLabel}</span>
                    </p>
                    <p className="text-sm font-bold text-[#3B1206]">
                      {pkg.duration}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking(pkg.title)}
                  className="bg-gradient-to-b from-[#E68A1E] to-[#B85D06] hover:from-[#D97706] hover:to-[#9A4B04] text-white font-bold text-sm py-2.5 px-3 rounded-xl shadow transition cursor-pointer"
                >
                  {content.havanSection.bookBtn}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedDetail(pkg)}
                  className="bg-white hover:bg-[#FDF5E6] text-[#5A1405] font-bold text-sm py-2.5 px-3 rounded-xl border border-[#D4A359] transition cursor-pointer"
                >
                  {content.havanSection.detailsBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border-2 border-[#D4A359] rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setSelectedDetail(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#F3E2C3] text-[#5A1405] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block bg-[#FEF3C7] text-[#9A3412] text-xs font-bold px-3 py-1 rounded-full">
              {selectedDetail.badge}
            </span>

            <h3 className="font-heading text-2xl font-bold text-[#5A1405]">
              {selectedDetail.title}
            </h3>

            <div className="flex items-center justify-between bg-[#FDF5E6] px-4 py-2.5 rounded-xl border border-[#EAD0A1] text-sm font-bold">
              <span>
                {content.havanSection.dakshinaLabel}:{" "}
                <strong className="text-[#9A3412] text-base">{selectedDetail.dakshina}</strong>
              </span>
              <span>{selectedDetail.duration}</span>
            </div>

            <ul className="space-y-2 text-sm text-[#3B1206]">
              {selectedDetail.details.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                const title = selectedDetail.title;
                setSelectedDetail(null);
                onOpenBooking(title);
              }}
              className="w-full bg-gradient-to-b from-[#E68A1E] to-[#B85D06] text-white font-bold py-3 rounded-xl shadow cursor-pointer"
            >
              {content.havanSection.bookBtn}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}