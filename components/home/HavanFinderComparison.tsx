"use client";

import React, { useState } from "react";
import { Compass, Flame, CheckCircle2, Sparkles, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

interface HavanFinderComparisonProps {
  onOpenBooking: (selectedHavan?: string) => void;
}

const GOALS = {
  hi: [
    {
      id: "peace",
      label: "घर की सुख-शांति एवं शुभ आरंभ",
      recommended: "सामान्य हवन (Samanya Havan)",
      dakshina: "₹2,850",
      reason: "शांति, सकारात्मक ऊर्जा और आशीर्वाद के लिए लगभग 1 घंटे का वैदिक हवन।",
    },
    {
      id: "work",
      label: "रुके कार्य सिद्धि एवं बाधा निवारण",
      recommended: "विशेष हवन (Vishesh Havan)",
      dakshina: "₹5,600",
      reason: "कार्य सिद्धि, उन्नति और बाधा निवारण हेतु लगभग 1.5 घंटे का विशेष अनुष्ठान।",
    },
    {
      id: "victory",
      label: "शत्रु बाधा / कोर्ट विजय / बड़े ग्रह दोष",
      recommended: "महाविशेष हवन (41 औषधीय जड़ी-बूटी)",
      dakshina: "₹11,700",
      reason: "41 औषधीय जड़ी-बूटियों के साथ 2 घंटे का महाविशेष हवन विशेष उद्देश्यों के लिए।",
    },
  ],
  en: [
    {
      id: "peace",
      label: "Family Peace & Auspicious Start",
      recommended: "Samanya Havan",
      dakshina: "₹2,850",
      reason: "Approx. 1-hour Vedic Havan for peace, positive energy, and blessings.",
    },
    {
      id: "work",
      label: "Stalled Work & Obstacle Removal",
      recommended: "Vishesh Havan",
      dakshina: "₹5,600",
      reason: "Approx. 1.5-hour special ritual for task progress and obstacle removal.",
    },
    {
      id: "victory",
      label: "Enemy Protection / Court Case / Major Doshas",
      recommended: "Mahavishesh Havan (41 Medicinal Herbs)",
      dakshina: "₹11,700",
      reason: "2-hour grand Havan with 41 medicinal herbs for major intentions.",
    },
  ],
};

const DAYS = {
  hi: ["मंगलवार", "शुक्रवार", "नवरात्रि / विशेष तिथि"],
  en: ["Tuesday", "Friday", "Navratri / Special Tithi"],
};

export default function HavanFinderComparison({
  onOpenBooking,
}: HavanFinderComparisonProps) {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const goalList = GOALS[lang];
  const dayList = DAYS[lang];

  const [selectedGoalId, setSelectedGoalId] = useState(goalList[1].id);
  const [selectedDay, setSelectedDay] = useState(dayList[0]);

  const currentGoal =
    goalList.find((g) => g.id === selectedGoalId) || goalList[0];

  return (
    <section className="py-8 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8] border-t border-[#F5D09A]">
      <div className="max-w-7xl mx-auto space-y-9">
        {/* Part A: Interactive Havan Finder */}
        <div className="bg-gradient-to-br from-[#FFFDF9] to-[#FFF4E0] border-2 border-[#E6A145] rounded-2xl p-4 sm:p-7 shadow-md">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#C2410C]">
                ✦ {lang === "hi" ? "स्मार्ट अनुष्ठान मार्गदर्शक" : "INTERACTIVE HAVAN GUIDE"} ✦
              </p>
              <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#7C2D12] leading-snug">
                {lang === "hi"
                  ? "अपना उद्देश्य चुनें और सही हवन जानें"
                  : "Choose Your Intention & Find The Right Havan"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left 7 Cols: Goal + Day Selector */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-[#3B1206]">
                  1. {lang === "hi" ? "मुख्य उद्देश्य चुनें:" : "Select Purpose:"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {goalList.map((g) => {
                    const active = g.id === selectedGoalId;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedGoalId(g.id)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#EA580C] text-white border-[#9A3412] shadow-sm"
                            : "bg-white text-[#3B1206] border-[#E6A145] hover:bg-[#FFF7ED]"
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-extrabold text-[#3B1206]">
                  2. {lang === "hi" ? "संभावित शुभ दिन चुनें:" : "Select Preferred Day:"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {dayList.map((d) => {
                    const active = d === selectedDay;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                          active
                            ? "bg-[#7C2D12] text-[#FDE68A] border-[#7C2D12]"
                            : "bg-white text-[#4A1808] border-[#E6A145] hover:bg-[#FFF7ED]"
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Recommendation Box */}
            <div
              key={`${currentGoal.id}-${selectedDay}`}
              className="lg:col-span-5 bg-white border-2 border-[#F59E0B] rounded-2xl p-4 sm:p-5 shadow-sm animate-slide-fade space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 bg-[#FFEDD5] text-[#C2410C] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {selectedDay}
                </span>
                <span className="text-lg font-extrabold text-[#7C2D12]">
                  {currentGoal.dakshina}
                </span>
              </div>

              <h3 className="font-heading text-base sm:text-xl font-bold text-[#3B1206] flex items-start gap-2 leading-snug">
                <Flame className="w-5 h-5 text-[#EA580C] anim-flame shrink-0 mt-0.5" />
                <span>{currentGoal.recommended}</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#4A1808] leading-relaxed">
                {currentGoal.reason}
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    `${currentGoal.recommended} (${currentGoal.dakshina}) - ${selectedDay}`
                  )
                }
                className="w-full bg-orange-cta hover:opacity-95 text-white font-bold text-xs sm:text-sm py-2.5 rounded-xl shadow transition active:scale-95 cursor-pointer"
              >
                {content.havanSection.bookBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Part B: Mobile Cards (< md) + Desktop Table (>= md) */}
        <div className="space-y-4">
          <h2 className="text-center font-heading text-lg sm:text-2xl font-bold text-[#7C2D12]">
            ✦{" "}
            {lang === "hi"
              ? "हवन अनुष्ठान तुलना तालिका (दक्षिणा एवं समय)"
              : "Havan Packages Comparison"}{" "}
            ✦
          </h2>

          {/* Mobile Clean Stacked Cards */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {content.havanSection.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white border border-[#E6A145] rounded-2xl p-4 shadow-2xs space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-[#3B1206] leading-snug">
                    {pkg.title}
                  </h3>
                  <span className="text-base font-extrabold text-[#C2410C] shrink-0">
                    {pkg.dakshina}
                  </span>
                </div>

                <p className="text-xs text-[#4A1808] leading-relaxed">
                  {pkg.subtitle}
                </p>

                <div className="flex items-center justify-between pt-1 gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7C2D12] bg-[#FFF4E0] px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>{pkg.duration}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(`${pkg.title} (${pkg.dakshina})`)}
                    className="bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs px-4 py-2 rounded-lg transition cursor-pointer"
                  >
                    {content.havanSection.bookBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Full Table */}
          <div className="hidden md:block overflow-x-auto bg-white border border-[#E6A145] rounded-2xl shadow-2xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FFF4E0] text-[#7C2D12] border-b border-[#E6A145]">
                  <th className="py-3 px-4 font-extrabold">
                    {lang === "hi" ? "हवन का प्रकार" : "Package"}
                  </th>
                  <th className="py-3 px-4 font-extrabold">
                    {content.havanSection.dakshinaLabel}
                  </th>
                  <th className="py-3 px-4 font-extrabold">
                    {content.havanSection.timeLabel}
                  </th>
                  <th className="py-3 px-4 font-extrabold">
                    {lang === "hi" ? "मुख्य उद्देश्य" : "Primary Focus"}
                  </th>
                  <th className="py-3 px-4 font-extrabold text-right">
                    {lang === "hi" ? "बुकिंग" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFF1D6]">
                {content.havanSection.packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-[#FFFDF8]">
                    <td className="py-3.5 px-4 font-bold text-[#3B1206]">
                      {pkg.title}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-[#C2410C]">
                      {pkg.dakshina}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#4A1808]">
                      {pkg.duration}
                    </td>
                    <td className="py-3.5 px-4 text-[#4A1808]">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>{pkg.subtitle}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(`${pkg.title} (${pkg.dakshina})`)}
                        className="bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs px-3.5 py-1.5 rounded-lg transition cursor-pointer"
                      >
                        {content.havanSection.bookBtn}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}