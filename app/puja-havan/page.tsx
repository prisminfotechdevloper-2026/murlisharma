"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Sparkles,
  Phone,
  MessageCircle,
  ClipboardCheck,
  Flame,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import HavanPricing from "@/components/home/HavanPricing";
import HavanFinderComparison from "@/components/home/HavanFinderComparison";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const FILTERS = {
  hi: [
    { key: "all", label: "सभी सेवाएँ" },
    { key: "havan", label: "हवन अनुष्ठान" },
    { key: "dosh", label: "नजर एवं कुंडली दोष" },
    { key: "anushthan", label: "विशेष अनुष्ठान" },
  ],
  en: [
    { key: "all", label: "All Services" },
    { key: "havan", label: "Havan Rituals" },
    { key: "dosh", label: "Nazar & Kundli Dosh" },
    { key: "anushthan", label: "Special Anushthan" },
  ],
};

const PREP_ITEMS = {
  hi: [
    "भक्त का पूरा नाम एवं गोत्र तैयार रखें",
    "संभावित शुभ दिन / तिथि स्पष्ट रखें",
    "उद्देश्य (शांति, दोष निवारण, कार्य सिद्धि या विशेष संकल्प) तय करें",
    "ऑनलाइन या नलखेड़ा में उपस्थित होकर अनुष्ठान करने का विकल्प चुनें",
  ],
  en: [
    "Keep devotee full name and gotra ready",
    "Decide preferred or auspicious date",
    "Clarify your intention (peace, dosha remedy, or special Sankalp)",
    "Choose between in-person at Nalkheda or online Sankalp guidance",
  ],
};

export default function PujaHavanPage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [checkedPrep, setCheckedPrep] = useState<Record<number, boolean>>({
    0: true,
  });
  const [imgErr, setImgErr] = useState<Record<string, boolean>>({});

  const filterList = FILTERS[lang];
  const prepList = PREP_ITEMS[lang];

  const filteredCards = content.pujaPage.cards.filter((card) => {
    if (activeFilter === "all") return true;
    return (card as { category?: string }).category === activeFilter;
  });

  const openBooking = (srv?: string) => {
    setSelectedService(srv || "");
    setBookingOpen(true);
  };

  const togglePrep = (idx: number) => {
    setCheckedPrep((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedPrep).filter(Boolean).length;

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Clean Full-Background Hero */}
        <section className="relative overflow-hidden text-white py-11 sm:py-16 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[360px] sm:min-h-[420px] flex items-center bg-saffron-hero">
          <img
            src="/images/dham-hero-nalkheda.jpg"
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
              {content.pujaPage.heroTitle} • {content.panditName}
            </h1>

            <div className="anim-shimmer-wrap inline-block bg-[#EA580C]/95 border border-[#FDE68A]/80 text-white font-bold text-xs sm:text-base px-4 sm:px-5 py-1.5 rounded-full shadow-lg">
              {content.pujaPage.heroBadge}
            </div>

            <p className="text-xs sm:text-base text-[#FFFBEB] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.pujaPage.heroDesc}
            </p>

            <div className="pt-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 max-w-xl mx-auto px-2">
              <button
                type="button"
                onClick={() => openBooking()}
                className="anim-shimmer-wrap inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FFF7ED] text-[#C2410C] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{content.pujaPage.ctaBtn}</span>
              </button>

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
            </div>
          </div>
        </section>

        {/* 2. Puja Cards Grid with Interactive Category Filter */}
        <section className="py-9 sm:py-11 px-3 sm:px-4">
          <div className="max-w-7xl mx-auto anim-enter space-y-6">
            <div className="text-center space-y-3">
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-[#7C2D12]">
                ✦ {content.pujaPage.cardsHeading} ✦
              </h2>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {filterList.map((f) => {
                  const active = activeFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer ${
                        active
                          ? "bg-[#EA580C] text-white border-[#9A3412] shadow-xs"
                          : "bg-white text-[#4A1808] border-[#E6A145] hover:bg-[#FFF7ED]"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeFilter}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 animate-slide-fade"
            >
              {filteredCards.map((card, idx) => {
                const key = `${activeFilter}-${idx}`;
                return (
                  <div
                    key={key}
                    className="bg-white border border-[#F3C98B] hover:border-[#EA580C] rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-gradient-to-br from-[#FFF4E0] to-[#FFEDD5] overflow-hidden flex items-center justify-center">
                        {!imgErr[key] ? (
                          <img
                            src={card.image}
                            alt={card.title}
                            onError={() => setImgErr((p) => ({ ...p, [key]: true }))}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center text-[#7C2D12] space-y-1.5">
                            <Sparkles className="w-7 h-7 text-[#EA580C] anim-flame" />
                            <span className="font-heading font-bold text-sm">
                              {card.title}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="bg-[#EA580C] text-white font-bold text-xs sm:text-sm px-3 py-1.5 rounded-lg inline-block shadow-2xs">
                          {card.title}
                        </div>
                        <p className="text-xs sm:text-sm text-[#4A1808] mt-2 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => openBooking(card.title)}
                        className="w-full bg-[#FFF4E0] hover:bg-[#EA580C] text-[#7C2D12] hover:text-white border border-[#E6A145] font-bold text-xs sm:text-sm py-2 rounded-lg transition active:scale-95 cursor-pointer"
                      >
                        {content.havanSection.bookBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Interactive Sankalp Preparation Checklist Prototype */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFFDF8] border-t border-[#F5D09A]">
          <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#FFFDF9] to-[#FFF4E0] border-2 border-[#E6A145] rounded-2xl p-5 sm:p-6 shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-[#EA580C] anim-flame" />
                <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#7C2D12]">
                  {lang === "hi"
                    ? "अनुष्ठान से पहले संकल्प तैयारी चेकलिस्ट (Prototype)"
                    : "Pre-Anushthan Sankalp Checklist (Prototype)"}
                </h2>
              </div>
              <span className="text-xs font-extrabold bg-white text-[#C2410C] border border-[#E6A145] px-3 py-1 rounded-full">
                {completedCount}/{prepList.length}{" "}
                {lang === "hi" ? "तैयार" : "Ready"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prepList.map((item, idx) => {
                const done = !!checkedPrep[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => togglePrep(idx)}
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                      done
                        ? "bg-white border-[#16A34A] text-[#3B1206] shadow-2xs"
                        : "bg-white/80 border-[#E6A145] text-[#4A1808] hover:bg-white"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        done ? "text-[#16A34A]" : "text-[#D97706]/50"
                      }`}
                    />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Any Sevaayein + Sankalp Quote Card */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 bg-white border border-[#F3C98B] rounded-2xl p-5 sm:p-6 shadow-2xs">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#7C2D12] mb-4">
                ✦ {content.pujaPage.otherHeading} ✦
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-[#3B1206]">
                {content.pujaPage.otherServices.map((srv, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => openBooking(srv)}
                    className="flex items-center gap-2 text-left p-2 rounded-lg hover:bg-[#FFF7ED] transition cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-[#EA580C] anim-flame shrink-0" />
                    <span>{srv}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border-2 border-[#E6A145] rounded-2xl p-5 sm:p-6 text-center space-y-4 shadow-md">
              <Sparkles className="w-7 h-7 text-[#EA580C] anim-flame mx-auto" />
              <p className="font-heading text-lg sm:text-xl font-bold text-[#3B1206]">
                {content.pujaPage.quoteBox}
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="anim-shimmer-wrap bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs cursor-pointer active:scale-95 transition"
              >
                {content.pujaPage.quoteBtn}
              </button>
            </div>
          </div>
        </section>

        {/* 5. Havan Dakshina Cards */}
        <HavanPricing onOpenBooking={openBooking} />

        {/* 6. Interactive Havan Finder & Comparison Table */}
        <HavanFinderComparison onOpenBooking={openBooking} />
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