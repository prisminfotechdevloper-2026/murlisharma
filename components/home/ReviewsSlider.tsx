"use client";

import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const REVIEW_AVATARS = [
  "/images/review-1.jpg",
  "/images/review-2.jpg",
  "/images/review-3.jpg",
];

export default function ReviewsSlider() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const reviews = content.galleryPage.reviews;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [avatarErr, setAvatarErr] = useState<Record<number, boolean>>({});
  const { ref, visible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, reviews.length]);

  const prev = () => {
    setActiveIdx((p) => (p === 0 ? reviews.length - 1 : p - 1));
  };

  const next = () => {
    setActiveIdx((p) => (p + 1) % reviews.length);
  };

  const current = reviews[activeIdx] || reviews[0];
  const avatarSrc = REVIEW_AVATARS[activeIdx % REVIEW_AVATARS.length];

  return (
    <section
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`py-10 sm:py-12 px-3 sm:px-4 bg-gradient-to-b from-[#FFF8EB] to-[#FFF0D1] border-t border-[#F5D09A] ${
        visible ? "reveal-shown" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-xs font-bold text-[#C2410C] tracking-wider">
            ✦ {lang === "hi" ? "सत्यापित श्रद्धालुओं के अनुभव" : "VERIFIED DEVOTEE PROFILES"} ✦
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#7C2D12] mt-0.5">
            ✦ {content.galleryPage.reviewsHeading} ✦
          </h2>
        </div>

        <div className="bg-white border-2 border-[#E6A145] rounded-2xl p-5 sm:p-8 shadow-lg relative overflow-hidden">
          <Quote className="w-12 h-12 sm:w-14 sm:h-14 text-[#FFEDD5] absolute top-4 right-5 pointer-events-none" />

          <div key={activeIdx} className="animate-slide-fade space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-0.5 bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#7C2D12] shadow-md shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF4E0] flex items-center justify-center">
                    {!avatarErr[activeIdx] ? (
                      <img
                        src={avatarSrc}
                        alt={current.name}
                        onError={() =>
                          setAvatarErr((prev) => ({ ...prev, [activeIdx]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-heading font-bold text-xl text-[#7C2D12]">
                        {current.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <span
                    title="Verified Devotee"
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow border border-[#F59E0B]"
                  >
                    <BadgeCheck className="w-4 h-4 text-[#16A34A] fill-[#DCFCE7]" />
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-bold text-base sm:text-lg text-[#3B1206]">
                      {current.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-[#86EFAC]">
                      <BadgeCheck className="w-3 h-3" />
                      {lang === "hi" ? "सत्यापित भक्त" : "Verified"}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#9A3412] mt-0.5">
                    {current.city} • {lang === "hi" ? "नलखेड़ा श्रद्धालु" : "Devotee"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#F59E0B] bg-[#FFFBEB] px-3 py-1 rounded-full border border-[#FDE68A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
                ))}
              </div>
            </div>

            <p className="font-heading text-base sm:text-xl text-[#4A1808] italic leading-relaxed bg-[#FFFDF8] p-4 rounded-xl border border-[#FFF1D6]">
              &ldquo;{current.text}&rdquo;
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#FFF4E0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIdx === idx
                      ? "w-8 bg-[#EA580C]"
                      : "w-2.5 bg-[#F3C98B] hover:bg-[#E6A145]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous Review"
                className="w-9 h-9 rounded-full bg-[#FFF4E0] hover:bg-[#FFEDD5] border border-[#E6A145] text-[#7C2D12] flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next Review"
                className="w-9 h-9 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}