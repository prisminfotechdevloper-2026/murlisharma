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

interface HeroDesktopProps {
  waHref: string;
  activeSlide: number;
}

const DESKTOP_SLIDES = [
  {
    src: "/images/hero-temple-bg.jpg",
    width: 1671,
    height: 941,
    altHi: "माँ बगलामुखी मंदिर नलखेड़ा धाम एवं वैदिक हवन",
    altEn: "Maa Baglamukhi Mandir Nalkheda Dham & Vedic Havan",
    posClass: "object-bottom lg:object-right-bottom",
  },
  {
    src: "/images/hero-havan-1.jpg",
    width: 1280,
    height: 960,
    altHi: "पंडित मुरली मनोहर शर्मा जी द्वारा वैदिक हवन एवं संकल्प पूजन",
    altEn: "Vedic Havan and Sankalp Puja by Pandit Murli Manohar Sharma Ji",
    posClass: "object-[center_40%]",
  },
  {
    src: "/images/hero-havan-2.jpg",
    width: 1280,
    height: 960,
    altHi: "माँ बगलामुखी धाम में विशेष हवन आहुति अनुष्ठान",
    altEn: "Special Havan Ahuti Anushthan at Maa Baglamukhi Dham",
    posClass: "object-[center_40%]",
  },
];

function LotusIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 5c-2.6 3.5-3.9 7.2-3.7 10.7 1.2-.8 2.5-1.2 3.7-1.2s2.5.4 3.7 1.2C19.9 12.2 18.6 8.5 16 5zm-6.4 4.1c-1.5 3.6-1.5 7.4-.1 10.5 1.3-1.4 2.7-2.3 4.2-2.7-1.2-3-2.5-5.6-4.1-7.8zm12.8 0c-1.6 2.2-2.9 4.8-4.1 7.8 1.5.4 2.9 1.3 4.2 2.7 1.4-3.1 1.4-6.9-.1-10.5zM5.2 14.5c.3 3.8 2.4 7.1 5.9 9 .6-1.6 1.7-2.9 3.1-3.8-2.9-2.2-5.9-3.9-9-5.2zm21.6 0c-3.1 1.3-6.1 3-9 5.2 1.4.9 2.5 2.2 3.1 3.8 3.5-1.9 5.6-5.2 5.9-9zM8.5 25.2c2.3.9 4.9 1.3 7.5 1.3s5.2-.4 7.5-1.3c-1.9-1.7-4.6-2.7-7.5-2.7s-5.6 1-7.5 2.7z" />
    </svg>
  );
}

function WhatsAppCircleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#25D366] text-white shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="w-[62%] h-[62%]">
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.354.614 4.651 1.78 6.675L2.56 29.333l6.824-1.79a13.276 13.276 0 0 0 6.62 1.79h.006c7.363 0 13.337-5.974 13.337-13.337 0-3.562-1.388-6.91-3.908-9.428a13.247 13.247 0 0 0-9.431-3.901zm7.78 18.963c-.325.915-1.883 1.748-2.63 1.86-.67.1-1.519.142-2.452-.155-.565-.18-1.29-.419-2.22-.819-3.906-1.686-6.458-5.616-6.654-5.876-.195-.26-1.588-2.112-1.588-4.028 0-1.917 1.004-2.86 1.361-3.25.357-.39.778-.487 1.038-.487.26 0 .52.003.747.014.24.012.56-.091.876.669.325.78 1.103 2.691 1.2 2.886.098.195.163.422.033.682-.13.26-.195.422-.39.65-.195.227-.41.507-.585.682-.195.195-.398.406-.171.796.227.39 1.009 1.664 2.167 2.695 1.488 1.326 2.743 1.737 3.133 1.932.39.195.617.163.844-.098.227-.26.974-1.136 1.234-1.526.26-.39.52-.325.876-.195.357.13 2.273 1.072 2.663 1.267.39.195.65.292.747.455.098.163.098.942-.227 1.857z" />
      </svg>
    </span>
  );
}

export default function HeroDesktop({
  waHref,
  activeSlide,
}: HeroDesktopProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const content = SITE_DATA[lang];

  const pillFeatures = isHi
    ? [
        { type: "lotus" as const, line1: "वैदिक विधि", line2: "से पूजा" },
        { type: "om" as const, line1: "अनुभवी", line2: "पंडित जी" },
        { type: "shield" as const, line1: "विश्वसनीय", line2: "सेवा" },
      ]
    : [
        { type: "lotus" as const, line1: "Vedic Vidhi", line2: "Puja" },
        { type: "om" as const, line1: "Experienced", line2: "Pandit Ji" },
        { type: "shield" as const, line1: "Trusted", line2: "Service" },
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

  return (
    <div className="hidden md:flex relative w-full h-[100dvh] min-h-[540px] flex-col justify-between bg-surface-warm overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-surface-warm overflow-hidden pointer-events-none"
      >
        {DESKTOP_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={isHi ? slide.altHi : slide.altEn}
              width={slide.width}
              height={slide.height}
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 75vw"
              className={`h-full w-full lg:w-auto lg:min-w-[72%] lg:ml-auto object-cover ${slide.posClass}`}
            />
          </div>
        ))}

        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 52% 72% at 22% 50%, rgba(253, 241, 227, 0.94) 0%, rgba(253, 241, 227, 0.62) 54%, rgba(253, 241, 227, 0) 80%)",
              "linear-gradient(90deg, rgba(253, 241, 227, 1) 0%, rgba(253, 241, 227, 1) 30%, rgba(252, 236, 218, 0.95) 38%, rgba(252, 234, 214, 0.76) 48%, rgba(252, 234, 214, 0.28) 62%, rgba(252, 234, 214, 0) 76%)",
              "linear-gradient(180deg, rgba(253, 241, 227, 0.78) 0%, rgba(253, 241, 227, 0.28) 14%, rgba(253, 241, 227, 0) 28%)",
            ].join(", "),
          }}
        />
      </div>

      {/* Left Centered Editorial Hero Content */}
      <div className="relative z-10 site-container flex-1 flex items-center pt-[76px] pb-2">
        <div className="w-full max-w-[520px] xl:max-w-[580px] flex flex-col items-center text-center space-y-3 xl:space-y-3.5">
          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm font-bold text-brand tracking-wide w-full">
            <span className="h-px flex-1 max-w-[85px] bg-ink-muted/60" />
            <span className="w-1.5 h-1.5 rotate-45 border border-ink-muted bg-gold/40 shrink-0" />
            <span className="whitespace-nowrap">
              {isHi ? "॥ श्री गणेशाय नमः ॥" : "|| Shri Ganeshaya Namah ||"}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 border border-ink-muted bg-gold/40 shrink-0" />
            <span className="h-px flex-1 max-w-[85px] bg-ink-muted/60" />
          </div>

          <div className="flex flex-col items-center">
            <h1 className="font-heading text-4xl lg:text-[2.75rem] xl:text-[3.4rem] font-extrabold text-brand leading-[1.08] tracking-tight">
              {content.panditName}
            </h1>
            <svg
              viewBox="0 0 380 14"
              fill="none"
              className="w-full max-w-[330px] xl:max-w-[360px] h-2.5 mt-0.5"
              aria-hidden="true"
            >
              <path
                d="M4 11C100 2 280 2 376 11"
                stroke="url(#heroTitleArc)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="heroTitleArc"
                  x1="4"
                  y1="7"
                  x2="376"
                  y2="7"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#F59E0B" stopOpacity="0.12" />
                  <stop offset="0.5" stopColor="#EA8A15" />
                  <stop offset="1" stopColor="#F59E0B" stopOpacity="0.12" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="inline-block bg-gradient-to-r from-brand-bright via-brand to-brand-bright text-white font-heading font-bold text-base lg:text-lg xl:text-xl px-7 py-1.5 rounded-full shadow-sm">
            {content.title}
          </div>

          <p className="text-sm xl:text-[15px] text-ink font-medium leading-relaxed max-w-md lg:max-w-lg">
            {isHi
              ? "नलखेड़ा धाम में शास्त्रोक्त विधि से हवन, विशेष अनुष्ठान एवं ऑनलाइन संकल्प सेवा।"
              : "Authentic Havan, Special Anushthan, and Online Sankalp rituals at Nalkheda Dham."}
          </p>

          <div className="w-full bg-surface-warm/92 backdrop-blur-xs border border-border-warm rounded-full px-5 py-2 shadow-xs grid grid-cols-3 divide-x divide-border-warm">
            {pillFeatures.map((feat) => (
              <div
                key={feat.line1}
                className="flex items-center justify-center text-left gap-2 px-2.5 first:pl-0 last:pr-0"
              >
                {feat.type === "lotus" && (
                  <LotusIcon className="w-6 h-6 text-brand-bright shrink-0" />
                )}
                {feat.type === "om" && (
                  <span
                    aria-hidden="true"
                    className="font-heading text-xl font-extrabold text-brand-bright leading-none shrink-0"
                  >
                    ॐ
                  </span>
                )}
                {feat.type === "shield" && (
                  <ShieldCheck className="w-6 h-6 text-brand-bright shrink-0" />
                )}
                <div className="text-xs font-bold text-ink leading-tight">
                  <p>{feat.line1}</p>
                  <p>{feat.line2}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full flex flex-wrap items-center justify-center gap-3 pt-0.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm xl:text-[15px] px-6 py-2.5 lg:py-3 rounded-full border border-white/45 shadow-md transition-colors"
            >
              <CalendarDays className="w-4 h-4 shrink-0" />
              <span>{isHi ? "पूजा / हवन बुक करें" : "Book Puja / Havan"}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-surface-soft hover:bg-white text-ink font-bold text-sm xl:text-[15px] px-6 py-2.5 lg:py-3 rounded-full border border-border-warm shadow-sm transition-colors"
            >
              <WhatsAppCircleIcon className="w-5 h-5" />
              <span>
                {isHi ? "WhatsApp पर संपर्क करें" : "Contact on WhatsApp"}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Asymmetric Sweeping Wave Bar */}
      <div className="relative z-10 w-full shrink-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block w-full h-[72px] lg:h-[82px]"
          aria-hidden="true"
        >
          <path
            d="M0 12 C160 -2, 320 10, 460 18 L0 32 Z"
            fill="#D97706"
            fillOpacity="0.85"
          />
          <path
            d="M0 20 C220 4, 480 12, 740 38 C1020 64, 1250 70, 1440 46 L1440 100 L0 100 Z"
            fill="#630606"
          />
          <path
            d="M0 20 C220 4, 480 12, 740 38 C1020 64, 1250 70, 1440 46"
            fill="none"
            stroke="#E2A23B"
            strokeWidth="3.5"
          />
        </svg>

        <div className="absolute inset-x-0 bottom-0 h-[58px] lg:h-[66px] flex items-center pointer-events-auto">
          <div className="site-container flex items-center">
            <div className="flex items-center divide-x divide-white/25">
              {bottomTrustItems.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.line1}
                    className={`flex items-center gap-2.5 lg:gap-3 ${
                      idx === 0
                        ? "pr-5 lg:pr-7"
                        : idx === 1
                        ? "px-5 lg:px-7"
                        : "pl-5 lg:pl-7"
                    }`}
                  >
                    <IconComp className="w-5 h-5 lg:w-6 lg:h-6 text-gold-light shrink-0" />
                    <div className="text-xs lg:text-[13px] leading-snug">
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
    </div>
  );
}
