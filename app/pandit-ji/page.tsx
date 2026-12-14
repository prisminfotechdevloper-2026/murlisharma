"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  Sun,
  Phone,
  MessageCircle,
  Flame,
  Award,
  MapPin,
  BookOpen,
  Compass,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const SADHANA_PILLARS = {
  hi: [
    {
      badge: "01 • शास्त्र एवं मंत्र",
      title: "वैदिक एवं तंत्रोक्त विधि",
      desc: "प्रत्येक हवन व अनुष्ठान का संपादन शास्त्रोक्त मंत्रों, शुद्ध संकल्प और पारंपरिक मर्यादा के साथ किया जाता है।",
      icon: BookOpen,
    },
    {
      badge: "02 • माँ बगलामुखी साधना",
      title: "विशेष अनुष्ठान अनुभव",
      desc: "नलखेड़ा सिद्ध पीठ की परंपरा के अनुसार शत्रु बाधा, कार्य सिद्धि, ग्रह दोष एवं विशेष कामनाओं हेतु मार्गदर्शन।",
      icon: Flame,
    },
    {
      badge: "03 • भक्त मार्गदर्शन",
      title: "सरल एवं स्पष्ट परामर्श",
      desc: "भक्तों की स्थिति, गोत्र और उद्देश्य के अनुसार सही अनुष्ठान व व्यावहारिक मार्गदर्शन प्रदान किया जाता है।",
      icon: Compass,
    },
    {
      badge: "04 • सेवा भाव",
      title: "श्रद्धा, समयबद्धता एवं गोपनीयता",
      desc: "श्रद्धालुओं के संकल्प, विवरण और समय का पूरा सम्मान रखते हुए निष्ठापूर्वक सेवा दी जाती है।",
      icon: HeartHandshake,
    },
  ],
  en: [
    {
      badge: "01 • Scriptures & Mantras",
      title: "Vedic & Tantrokta Vidhi",
      desc: "Every Havan and Anushthan is conducted with authentic mantras, pure Sankalp, and traditional discipline.",
      icon: BookOpen,
    },
    {
      badge: "02 • Maa Baglamukhi Sadhana",
      title: "Special Ritual Experience",
      desc: "Guidance for obstacle removal, stalled work, planetary doshas, and sacred intentions in Nalkheda.",
      icon: Flame,
    },
    {
      badge: "03 • Devotee Guidance",
      title: "Clear & Sincere Counsel",
      desc: "Practical guidance and suitable ritual selection based on the devotee's gotra and intention.",
      icon: Compass,
    },
    {
      badge: "04 • Service Ethos",
      title: "Devotion, Punctuality & Trust",
      desc: "Serving devotees with complete sincerity while respecting time, Sankalp, and personal privacy.",
      icon: HeartHandshake,
    },
  ],
};

export default function PanditJiPage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [panditImgErr, setPanditImgErr] = useState(false);
  const [activePillar, setActivePillar] = useState(0);

  const pillars = SADHANA_PILLARS[lang];

  const openBooking = (srv?: string) => {
    setSelectedService(srv || "");
    setBookingOpen(true);
  };

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पंडित मुरली शर्मा जी से पूजा / हवन के लिए संपर्क करना है।"
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Banner with Mandir Nalkheda Background */}
        <section className="relative overflow-hidden text-white py-11 sm:py-16 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[360px] sm:min-h-[430px] flex items-center bg-saffron-hero">
          <img
            src="/images/mandir-nalkheda.jpg"
            alt={content.subBrand}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#2E0B02]/55 via-[#4A1806]/35 to-[#2E0B02]/70" />

          <div className="relative z-10 max-w-4xl mx-auto w-full text-center space-y-2.5 sm:space-y-3 anim-enter">
            <p className="text-[11px] sm:text-sm font-bold tracking-wider text-[#FDE68A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] anim-float">
              ✦ {content.mantraTop} ✦
            </p>

            <h1 className="font-heading text-2xl sm:text-5xl font-bold text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]">
              {content.panditPage.badge} • {content.panditName}
            </h1>

            <p className="text-xs sm:text-sm font-bold text-[#FFFBEB] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.fatherName} • {content.title} • {content.shortLocation}
            </p>

            <div className="anim-shimmer-wrap inline-block bg-[#EA580C]/95 border border-[#FDE68A]/80 text-white font-bold text-xs sm:text-base px-4 sm:px-5 py-1.5 rounded-full shadow-lg">
              {content.subBrand}
            </div>

            <p className="text-xs sm:text-base italic text-[#FFFBEB] max-w-2xl mx-auto pt-1 leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.panditPage.quote}
            </p>

            <div className="pt-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 max-w-xl mx-auto px-2">
              <a
                href={`tel:${COMMON_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-[#7C2D12]/95 hover:bg-[#5A1E0A] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full border border-[#FDE68A]/60 shadow-lg transition hover:-translate-y-0.5 active:scale-95"
              >
                <Phone className="w-4 h-4 fill-white shrink-0" />
                <span>{COMMON_INFO.phone}</span>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition hover:-translate-y-0.5 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                <span>{content.whatsappLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => openBooking()}
                className="anim-shimmer-wrap inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#FFF7ED] text-[#C2410C] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0 anim-flame" />
                <span>{content.nav.bookBtn}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. Pandit Ji Profile Card + Bio + Specialties */}
        <section className="py-9 sm:py-11 px-3 sm:px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start anim-enter">
            {/* Left 4 Cols: Pandit Ji Portrait Card */}
            <div className="lg:col-span-4 bg-white border-2 border-[#E6A145] rounded-2xl p-4 shadow-md flex flex-col items-center text-center space-y-3">
              <div className="w-full max-w-[260px] aspect-[4/5] rounded-xl overflow-hidden border border-[#F59E0B] bg-gradient-to-b from-[#FFF4E0] to-[#FFEDD5] anim-float">
                {!panditImgErr ? (
                  <img
                    src="/images/pandit-ji.png"
                    alt={content.panditName}
                    onError={() => setPanditImgErr(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-[#7C2D12] space-y-2">
                    <span className="text-5xl">ॐ</span>
                    <p className="font-heading font-bold text-base">
                      {content.panditName}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="font-heading text-xl font-bold text-[#7C2D12]">
                  {content.panditName}
                </h2>
                <p className="text-xs font-bold text-[#C2410C]">{content.title}</p>
                <p className="text-xs text-[#4A1808] flex items-center justify-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>{content.fullLocation}</span>
                </p>
              </div>

              <div className="w-full pt-1 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1 bg-[#FFF4E0] text-[#7C2D12] border border-[#E6A145] text-[11px] font-bold px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5 text-[#EA580C] anim-flame" />
                  <span>{content.pillarsLine}</span>
                </span>
              </div>
            </div>

            {/* Right 8 Cols: Bio + Specialties */}
            <div className="lg:col-span-8 space-y-5">
              <div className="bg-white border border-[#F3C98B] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-3">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12] border-b border-[#FFEDD5] pb-2">
                  ✦ {content.panditPage.bioTitle} ✦
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-[#3B1206] leading-relaxed">
                  {content.panditPage.bioText}
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#C2410C] bg-[#FFF4E0] px-4 py-2.5 rounded-xl border border-[#F3C98B]">
                  {content.panditPage.bioFooter}
                </p>
              </div>

              <div className="bg-white border border-[#F3C98B] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-3.5">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12] border-b border-[#FFEDD5] pb-2">
                  ✦ {content.panditPage.qualitiesTitle} ✦
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-[#3B1206]">
                  {content.panditPage.qualities.map((q, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 bg-[#FFFDF8] border border-[#FFF1D6] hover:border-[#EA580C] p-3 rounded-xl transition hover:-translate-y-0.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Sadhana & Seva Pillars */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A]">
          <div className="max-w-7xl mx-auto space-y-5">
            <div className="text-center">
              <p className="text-xs font-bold text-[#C2410C] tracking-wider">
                ✦ {lang === "hi" ? "अनुष्ठान एवं साधना दृष्टि" : "SADHANA & SERVICE APPROACH"} ✦
              </p>
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-[#7C2D12] mt-0.5">
                ✦{" "}
                {lang === "hi"
                  ? "पंडित जी की सेवा एवं मार्गदर्शन शैली"
                  : "How Pandit Ji Guides & Performs Rituals"}{" "}
                ✦
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pillars.map((item, idx) => {
                const IconComp = item.icon;
                const isSelected = activePillar === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`text-left rounded-2xl p-5 border transition hover:-translate-y-1 cursor-pointer ${
                      isSelected
                        ? "bg-white border-2 border-[#EA580C] shadow-md"
                        : "bg-white/90 border-[#E6A145] hover:bg-white shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[11px] font-extrabold text-[#C2410C] bg-[#FFEDD5] px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#FFF4E0] text-[#EA580C] flex items-center justify-center">
                        <IconComp className="w-4 h-4 anim-flame" />
                      </div>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#3B1206]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A1808] mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Sankalp + 4 Core Values */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="bg-white border border-[#E6A145] rounded-2xl p-5 sm:p-7 shadow-2xs space-y-4">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                ✦ {content.panditPage.sankalpTitle} ✦
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#3B1206] leading-relaxed">
                {content.panditPage.sankalpText}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[Sparkles, HeartHandshake, ShieldCheck, Sun].map((IconComp, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFDF8] border border-[#F3C98B] rounded-xl p-3.5 flex flex-col items-center text-center gap-1.5 shadow-2xs hover:shadow-md transition hover:-translate-y-0.5"
                  >
                    <IconComp className="w-5 h-5 text-[#EA580C] anim-flame" />
                    <span className="text-xs sm:text-sm font-bold text-[#3B1206]">
                      {content.panditPage.values[i]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="anim-shimmer-wrap bg-orange-cta text-white font-bold text-xs sm:text-sm px-4 py-3.5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
                <span className="text-center sm:text-left">
                  {content.panditPage.sankalpBanner}
                </span>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="bg-white text-[#C2410C] px-4 py-2 rounded-lg text-xs font-extrabold shrink-0 cursor-pointer active:scale-95 transition"
                >
                  {content.nav.bookBtn}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Quick Puja Sevaayein Links */}
        <section className="py-9 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-t border-[#F5D09A]">
          <div className="max-w-7xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                ✦ {content.homeServicesHeading} ✦
              </h2>
              <Link
                href="/puja-havan"
                className="bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg"
              >
                {content.nav.pujaHavan} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {content.homeServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => openBooking(srv.title)}
                  className="bg-white hover:bg-[#FFF7ED] border border-[#F3C98B] hover:border-[#EA580C] rounded-xl p-3.5 flex items-center gap-3 text-left shadow-2xs hover:shadow-md transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <Flame className="w-4 h-4 text-[#EA580C] anim-flame shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-[#3B1206] leading-snug">
                    {srv.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileActionBar onOpenBooking={() => openBooking()} />
      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}