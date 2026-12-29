"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Headset,
  Landmark,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA } from "@/data/siteData";

interface HeroMobileProps {
  waHref: string;
  activeSlide: number;
}

const MOBILE_SLIDES = [
  {
    src: "/images/hero-temple-mobile.jpg",
    altHi: "माँ बगलामुखी मंदिर एवं वैदिक हवन",
    altEn: "Maa Baglamukhi Mandir and Vedic Havan",
    posClass: "object-[center_86%]",
  },
  {
    src: "/images/hero-havan-1.jpg",
    altHi: "पंडित मुरली मनोहर शर्मा जी द्वारा वैदिक हवन एवं संकल्प पूजन",
    altEn: "Vedic Havan and Sankalp Puja by Pandit Murli Manohar Sharma Ji",
    posClass: "object-[center_58%]",
  },
  {
    src: "/images/hero-havan-2.jpg",
    altHi: "माँ बगलामुखी धाम में विशेष हवन आहुति अनुष्ठान",
    altEn: "Special Havan Ahuti Anushthan at Maa Baglamukhi Dham",
    posClass: "object-[65%_52%]",
  },
];

const WA_PATH =
  "M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1 0 16 3zm7.6 18.4c-.3.9-1.900 1.800-2.600 1.900-.7.100-1.500.100-2.500-.2-.6-.2-1.300-.4-2.200-.8-3.900-1.700-6.400-5.600-6.600-5.900-.2-.3-1.600-2.100-1.600-4s1-2.900 1.400-3.300c.4-.4.800-.5 1-.5h.7c.2 0 .6-.1.9.7l1.200 2.900c.1.2.2.4 0 .7-.4.800-.9 1.200-.7 1.600 1 1.800 2.600 3.200 4.500 4.100.4.2.600.2.8-.1l1.200-1.500c.3-.4.5-.3.9-.2l2.700 1.300c.4.2.6.3.7.5.1.2.1 1-.2 1.900z";

const WaIcon = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d={WA_PATH} />
  </svg>
);

const LotusIcon = () => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M16 5c-3 4-4 8-3.500 12 1-.8 2.300-1.200 3.500-1.200s2.500.4 3.500 1.200C20 13 19 9 16 5zM8 10c-1.500 4-1 8 1 11 1-1.500 2-2 3-2.500C11.500 15 10 12 8 10zm16 0c-2 2-3.500 5-4 8.500 1 .5 2 1 3 2.500 2-3 2.500-7 1-11zM3 16c.5 5 4 9 10 10 0-4-4-9-10-10zm26 0c-6 1-10 6-10 10 6-1 9.500-5 10-10z" />
  </svg>
);

export default function HeroMobile({
  waHref,
  activeSlide,
}: HeroMobileProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const content = SITE_DATA[lang];

  const features = [
    {
      icon: <LotusIcon />,
      text: isHi ? ["वैदिक विधि", "से पूजा"] : ["Vedic Vidhi", "Puja"],
    },
    {
      icon: (
        <span
          aria-hidden="true"
          className="text-lg font-extrabold leading-none"
        >
          ॐ
        </span>
      ),
      text: isHi ? ["अनुभवी", "पंडित जी"] : ["Experienced", "Pandit Ji"],
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      text: isHi ? ["विश्वसनीय", "सेवा"] : ["Trusted", "Service"],
    },
  ];

  const bottomTrustItems = isHi
    ? [
        { icon: Landmark, line1: "नलखेड़ा धाम", line2: "में विशेष पूजा" },
        { icon: ThumbsUp, line1: "हजारों भक्तों", line2: "का विश्वास" },
        { icon: Headset, line1: "24×7", line2: "सहायता" },
      ]
    : [
        { icon: Landmark, line1: "Nalkheda Dham", line2: "Special Puja" },
        { icon: ThumbsUp, line1: "Thousands of", line2: "Devotees Trust" },
        { icon: Headset, line1: "24×7", line2: "Support" },
      ];

  const topScrim =
    activeSlide === 0
      ? "linear-gradient(180deg, rgba(253, 241, 227, 0.78) 0%, rgba(253, 241, 227, 0.56) 24%, rgba(253, 241, 227, 0.12) 42%, rgba(253, 241, 227, 0) 56%)"
      : "linear-gradient(180deg, rgba(253, 241, 227, 0.9) 0%, rgba(253, 241, 227, 0.74) 26%, rgba(253, 241, 227, 0.25) 44%, rgba(253, 241, 227, 0) 58%)";

  return (
    <div className="md:hidden flex flex-col bg-surface-warm overflow-hidden">
      {/* 1. Upper Hero Image Canvas with 3-Image Crossfade */}
      <div className="relative w-full h-[400px] sm:h-[450px] overflow-hidden">
        {MOBILE_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={isHi ? slide.altHi : slide.altEn}
              fill
              priority={idx === 0}
              sizes="(max-width: 767px) 100vw, 1px"
              className={`object-cover ${slide.posClass}`}
            />
          </div>
        ))}

        {/* Gentle top-only veil behind heading */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-[background,opacity] duration-700"
          style={{ background: topScrim }}
        />

        {/* Compact Top Heading */}
        <div className="relative z-10 px-4 pt-3.5 text-center">
          <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-brand">
            <span className="h-px w-8 bg-ink-muted/65" />
            <span>
              {isHi ? "॥ श्री गणेशाय नमः ॥" : "|| Shri Ganeshaya Namah ||"}
            </span>
            <span className="h-px w-8 bg-ink-muted/65" />
          </div>

          <h1 className="font-heading mt-1 text-[2rem] sm:text-4xl font-extrabold leading-[1.08] text-brand [text-shadow:0_1px_8px_rgba(255,248,238,0.85)]">
            {content.panditName}
          </h1>

          <p className="font-heading mt-1 text-sm sm:text-base font-bold leading-snug text-ink">
            {isHi ? (
              <>
                ज्योतिषाचार्य एवं{" "}
                <span className="text-brand-bright">वैदिक साधक</span>
              </>
            ) : (
              content.title
            )}
          </p>

          <p className="mx-auto mt-1 max-w-[330px] text-[12px] sm:text-[13px] font-semibold leading-snug text-ink [text-shadow:0_1px_8px_rgba(255,248,238,0.95)]">
            {isHi
              ? "नलखेड़ा धाम में शास्त्रोक्त विधि से हवन, विशेष अनुष्ठान एवं ऑनलाइन संकल्प सेवा।"
              : "Authentic Havan, Special Anushthan, and Online Sankalp rituals at Nalkheda Dham."}
          </p>
        </div>
      </div>

      {/* 2. Clean Action Panel cleanly below the Havan */}
      <div className="relative z-10 bg-surface-warm border-t-2 border-gold px-3.5 pt-3 pb-2 space-y-2.5">
        <div className="grid grid-cols-3 divide-x divide-border-warm rounded-xl border border-border-warm bg-white py-2 shadow-2xs">
          {features.map((f) => (
            <div
              key={f.text[0]}
              className="flex items-center justify-center gap-1.5 px-1.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-tint text-brand-bright">
                {f.icon}
              </span>
              <span className="text-[10.5px] font-bold leading-tight text-ink">
                {f.text[0]}
                <br />
                {f.text[1]}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-brand-bright to-brand-deep py-2.5 px-3 text-xs sm:text-sm font-bold text-white shadow-sm whitespace-nowrap"
          >
            <CalendarDays className="h-4 w-4 shrink-0" />
            <span>{isHi ? "पूजा / हवन बुक करें" : "Book Puja"}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full border border-border-warm bg-white py-2.5 px-3 text-xs sm:text-sm font-bold text-ink shadow-2xs whitespace-nowrap"
          >
            <WaIcon className="h-4 w-4 text-whatsapp shrink-0" />
            <span>{isHi ? "WhatsApp संपर्क" : "WhatsApp"}</span>
          </a>
        </div>
      </div>

      {/* 3. Layered Ocean-Wave Saffron & Maroon Trust Strip */}
      <div className="relative z-10 w-full bg-surface-warm">
        <svg
          viewBox="0 0 400 48"
          preserveAspectRatio="none"
          className="-mb-px block h-8 sm:h-9 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mobileWaveGold" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Back translucent saffron crest */}
          <path
            d="M0 24 C65 4, 135 4, 205 22 C275 40, 340 38, 400 16 L400 48 L0 48 Z"
            fill="#EA8A15"
            fillOpacity="0.32"
          />
          {/* Mid golden-amber sweeping wave */}
          <path
            d="M0 16 C85 38, 165 4, 250 22 C315 36, 360 28, 400 12 L400 48 L0 48 Z"
            fill="url(#mobileWaveGold)"
          />
          {/* Front deep maroon wave */}
          <path
            d="M0 22 C95 44, 175 10, 260 28 C325 42, 365 34, 400 18 L400 48 L0 48 Z"
            fill="#630606"
          />
          {/* Crisp gold highlight edge along the maroon crest */}
          <path
            d="M0 22 C95 44, 175 10, 260 28 C325 42, 365 34, 400 18"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.75"
            strokeOpacity="0.85"
          />
        </svg>
        <div className="bg-brand-deep px-2.5 pb-3.5 pt-1">
          <div className="grid grid-cols-3 divide-x divide-white/25">
            {bottomTrustItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.line1}
                  className="flex items-center justify-center gap-1.5 px-1.5"
                >
                  <IconComp className="h-4 w-4 shrink-0 text-gold-light" />
                  <div className="text-[10px] leading-tight">
                    <p className="font-bold text-white">{item.line1}</p>
                    <p className="text-surface-tint">{item.line2}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
