"use client";

import React from "react";
import {
  ShieldAlert,
  Scale,
  Flag,
  BadgeIndianRupee,
  Coins,
  Home,
  Flame,
  Orbit,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

const ANUSHTHAN_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldAlert,
  Scale,
  Flag,
  BadgeIndianRupee,
  Coins,
  Home,
  Flame,
  Orbit,
  Sparkles,
};

interface VisheshAnushthanProps {
  onOpenBooking: (selectedHavan?: string) => void;
}

export default function VisheshAnushthan({ onOpenBooking }: VisheshAnushthanProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  return (
    <section className="bg-[#FDF5E6] py-10 px-4 border-b border-[#E5C28A]/60">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-heading text-2xl sm:text-3xl font-bold text-[#5A1405] mb-7">
          {content.anushthanSection.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8 Cols: 9 Anushthan Items */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {content.anushthanSection.items.map((item, idx) => {
              const IconComp = ANUSHTHAN_ICONS[item.icon] || Sparkles;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onOpenBooking(item.title)}
                  className="bg-[#FFFDF9] hover:bg-[#FFF6E5] border border-[#E2BA78] hover:border-[#C86D09] rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 shadow-xs hover:shadow-md transition cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#9A3412]">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#3B1206]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 4 Cols: Golden/Maroon CTA Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] rounded-2xl p-6 border-2 border-[#B45309] shadow-lg flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#6A1806] text-[#FDE047] flex items-center justify-center text-3xl shadow-md">
              🔥
            </div>
            <p className="font-heading text-lg sm:text-xl font-bold text-[#3B1206] leading-snug">
              {content.anushthanSection.bannerText}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="bg-[#6A1806] hover:bg-[#4A1104] text-[#FFFBEB] font-bold text-sm px-6 py-3 rounded-xl shadow-md transition cursor-pointer"
            >
              {content.anushthanSection.bannerBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}