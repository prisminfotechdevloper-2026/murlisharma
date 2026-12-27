"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useInfiniteLoopSlider } from "@/hooks/useInfiniteLoopSlider";

interface HavanSlide {
  id: string;
  src: string;
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
}

const SLIDES: HavanSlide[] = [
  {
    id: "yajman-sankalp",
    src: "/images/hero-havan-1.jpg",
    titleHi: "यजमान संकल्प एवं हवन वेदी",
    titleEn: "Yajman Sankalp & Havan Vedi",
    captionHi: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा",
    captionEn: "Maa Baglamukhi Siddha Peeth, Nalkheda",
  },
  {
    id: "maha-yajna",
    src: "/images/havan-vishesh.jpg",
    titleHi: "महा यजमान हवन अनुष्ठान",
    titleEn: "Grand Maha Havan Ceremony",
    captionHi: "वैदिक आचार्यों के साथ सामूहिक आहुति",
    captionEn: "Sacred fire ritual with Vedic priests",
  },
  {
    id: "pandit-ahuti",
    src: "/images/hero-havan-2.jpg",
    titleHi: "पंडित जी द्वारा विशेष आहुति",
    titleEn: "Special Havan by Pandit Ji",
    captionHi: "शास्त्रोक्त मंत्रोच्चार के साथ पूजन",
    captionEn: "Devotees praying with Vedic chanting",
  },
  {
    id: "yagyashala",
    src: "/images/havan-mahavishesh.jpg",
    titleHi: "यज्ञशाला विशेष हवन सत्र",
    titleEn: "Yagyashala Vishesh Havan",
    captionHi: "श्रद्धा एवं भक्तिमय अनुष्ठान वातावरण",
    captionEn: "Serene sacred fire ritual session",
  },
  {
    id: "agni-marigold",
    src: "/images/puja-karj-mukti.jpg",
    titleHi: "पुष्प-सज्जित अग्नि आहुति",
    titleEn: "Sacred Agni & Marigold Vedi",
    captionHi: "शुद्ध घी व औषधीय सामग्री समर्पण",
    captionEn: "Authentic Ahuti offerings into Agni",
  },
  {
    id: "kalash-stapan",
    src: "/images/gal-puja-anushthan.jpg",
    titleHi: "कलश स्थापना एवं वैदिक वेदी",
    titleEn: "Kalash Stapan & Altar Pujan",
    captionHi: "गणेश, नवग्रह व कलश पूजन विधि",
    captionEn: "Consecrated Kalash & Vedic setup",
  },
  {
    id: "pitambara-shringar",
    src: "/images/gallery-puja.jpg",
    titleHi: "माँ पीताम्बरा पूजन एवं श्रृंगार",
    titleEn: "Maa Pitambara Altar Worship",
    captionHi: "पुष्प, नारियल व मंगल कलश अर्पण",
    captionEn: "Auspicious Kalash & flower offerings",
  },
];

const LOOP_SLIDES = [
  ...SLIDES.map((s) => ({ ...s, trackKey: `primary-${s.id}` })),
  ...SLIDES.map((s) => ({ ...s, trackKey: `clone-${s.id}` })),
];

export default function PreviousHavanSlider() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const {
    activeIdx,
    visibleDotIdx,
    trackRef,
    setIsPaused,
    handleTransitionEnd,
    stepForward,
    stepBackward,
    jumpTo,
  } = useInfiniteLoopSlider({
    total: SLIDES.length,
    direction: "rtl",
    intervalMs: 4200,
  });

  return (
    <section
      id="previous-havan"
      aria-labelledby="previous-havan-heading"
      className="relative w-full bg-surface py-8 sm:py-10 lg:py-12 overflow-hidden below-fold-section"
    >
      <div className="site-container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <span className="inline-block text-xs font-bold tracking-wider uppercase text-saffron">
              {isHi ? "विगत हवन एवं पूजा झलकियाँ" : "Sacred Glimpses"}
            </span>
            <h2
              id="previous-havan-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-brand leading-tight"
            >
              {isHi
                ? "संपन्न हुए हवन एवं पूजा के दृश्य"
                : "Moments from Previous Havan & Puja"}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted max-w-xl">
              {isHi
                ? "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में पंडित जी द्वारा कराए गए वास्तविक हवन व अनुष्ठान।"
                : "Authentic moments of Havan and Anushthan conducted by Pandit Ji at Nalkheda Dham."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={stepBackward}
              aria-label={isHi ? "पिछली तस्वीर" : "Previous photo"}
              className="w-10 h-10 rounded-full border border-border-warm bg-surface-soft hover:bg-brand hover:text-white hover:border-brand text-brand flex items-center justify-center transition-[transform,background-color,color,border-color] duration-300 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={stepForward}
              aria-label={isHi ? "अगली तस्वीर" : "Next photo"}
              className="w-10 h-10 rounded-full border border-border-warm bg-surface-soft hover:bg-brand hover:text-white hover:border-brand text-brand flex items-center justify-center transition-[transform,background-color,color,border-color] duration-300 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden -mx-2 sm:-mx-2.5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex slider-track"
            style={{ "--slide-idx": activeIdx } as CSSProperties}
          >
            {LOOP_SLIDES.map((slide) => (
              <div
                key={slide.trackKey}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2 sm:px-2.5"
              >
                <div className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-warm shadow-sm">
                  <Image
                    src={slide.src}
                    alt={isHi ? slide.titleHi : slide.titleEn}
                    fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="font-heading text-sm sm:text-base font-bold leading-snug">
                      {isHi ? slide.titleHi : slide.titleEn}
                    </p>
                    <p className="text-[11px] sm:text-xs text-gold-light/90 mt-0.5">
                      {isHi ? slide.captionHi : slide.captionEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => {
              const isCurrent = idx === visibleDotIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={
                    isHi ? `स्लाइड ${idx + 1}` : `Go to slide ${idx + 1}`
                  }
                  className={`h-2 rounded-full transition-[width,background-color] duration-500 ease-in-out cursor-pointer ${
                    isCurrent
                      ? "w-7 bg-brand"
                      : "w-2 bg-border-warm hover:bg-saffron"
                  }`}
                />
              );
            })}
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-brand hover:text-brand-hover underline decoration-gold decoration-2 underline-offset-8 transition-colors"
          >
            <span>{isHi ? "पूरी गैलरी देखें" : "View Full Gallery"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
