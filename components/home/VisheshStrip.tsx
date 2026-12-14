"use client";

import React from "react";
import {
  BookOpen,
  Hand,
  ScanFace,
  ShieldAlert,
  Scale,
  Landmark,
  Coins,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Hand,
  ScanFace,
  ShieldAlert,
  Scale,
  Landmark,
  Coins,
};

interface VisheshStripProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function VisheshStrip({ onSelectService }: VisheshStripProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  return (
    <section className="bg-[#FDF5E6] py-7 px-4 border-b border-[#E5C28A]/60">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-heading text-lg sm:text-xl font-bold text-[#6E1706] mb-5">
          {content.visheshTitle}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {content.visheshServices.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || BookOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService && onSelectService(item.title)}
                className="group bg-[#FFFDF9] hover:bg-[#FFF6E5] border border-[#E2BA78] hover:border-[#C86D09] rounded-xl p-3.5 flex flex-col items-center justify-center text-center gap-2 shadow-xs hover:shadow-md transition cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] group-hover:bg-[#FDE68A] flex items-center justify-center text-[#9A3412] transition">
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#3B1206] leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}