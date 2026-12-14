"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

const GALLERY_ITEMS = [
  { src: "/images/mandir-nalkheda.jpg", label: "Mandir Nalkheda" },
  { src: "/images/havan-samanya.jpg", label: "Samanya Havan" },
  { src: "/images/havan-vishesh.jpg", label: "Vishesh Havan" },
  { src: "/images/havan-mahavishesh.jpg", label: "Mahavishesh Havan" },
];

export default function GalleryReviews() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [reviewIdx, setReviewIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const reviews = content.galleryReviews.reviews;
  const currentReview = reviews[reviewIdx] || reviews[0];

  const prevReview = () => {
    setReviewIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setReviewIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="bg-[#FFF9EE] py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Cols: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#5A1405]">
              {content.galleryReviews.galleryHeading}
            </h2>
            <a
              href="#havan"
              className="text-xs sm:text-sm font-bold text-[#B45309] hover:text-[#7A1C08]"
            >
              {content.galleryReviews.viewAllPhotos}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-xl overflow-hidden border border-[#E2BA78] bg-[#FDF5E6] shadow-xs"
              >
                {!imgErrors[idx] ? (
                  <img
                    src={item.src}
                    alt={item.label}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [idx]: true }))
                    }
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center text-[#7C4A21]">
                    <span className="text-2xl mb-1">🪔</span>
                    <span className="text-[11px] font-semibold">{item.label}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Devotee Reviews */}
        <div id="reviews" className="lg:col-span-5 space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#5A1405]">
            {content.galleryReviews.reviewsHeading}
          </h2>

          <div className="bg-[#FFFDF9] border border-[#E2BA78] rounded-2xl p-5 shadow-sm relative">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FEF3C7] border border-[#D4A359] flex items-center justify-center font-bold text-[#7A1C08] text-lg shrink-0">
                  {currentReview.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm sm:text-base text-[#3B1206]">
                    {currentReview.name}
                  </p>
                  <p className="text-xs text-[#8C4A19]">{currentReview.city}</p>
                  <div className="flex items-center gap-0.5 mt-0.5 text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B]" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevReview}
                  className="p-1.5 rounded-full border border-[#E2BA78] hover:bg-[#FDF5E6] text-[#5A1405] cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  className="p-1.5 rounded-full border border-[#E2BA78] hover:bg-[#FDF5E6] text-[#5A1405] cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#4A1808] italic leading-relaxed">
              &ldquo;{currentReview.text}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}