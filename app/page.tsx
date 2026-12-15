"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Flame,
  ShieldCheck,
  Coins,
  Eye,
  BadgeIndianRupee,
  Users,
  Monitor,
  CheckCircle2,
  Handshake,
  Award,
  Clock,
  Headphones,
  ChevronDown,
  Sparkles,
  X,
  CalendarHeart,
  ScrollText,
  SunMedium,
  MapPin,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import HavanFinderComparison from "@/components/home/HavanFinderComparison";
import ReviewsSlider from "@/components/home/ReviewsSlider";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal, { HAVAN_PACKAGES } from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Flame,
  ShieldCheck,
  Coins,
  Eye,
  BadgeIndianRupee,
  Users,
  Monitor,
};

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Handshake,
  Award,
  Clock,
  Headphones,
};

const ANUSHTHAN_STEPS = {
  hi: [
    {
      step: "01",
      title: "संकल्प एवं गोत्र विवरण",
      desc: "भक्त का पूरा नाम, गोत्र एवं मनोकामना के अनुसार संकल्प तैयार किया जाता है।",
      icon: ScrollText,
    },
    {
      step: "02",
      title: "वैदिक एवं तंत्रोक्त पूजन",
      desc: "माँ बगलामुखी सिद्ध पीठ नलखेड़ा में शास्त्रोक्त विधि से पूजन होता है।",
      icon: Sparkles,
    },
    {
      step: "03",
      title: "हवन एवं औषधीय आहुति",
      desc: "सामान्य, विशेष, महाविशेष या महामंत्र अनुष्ठान के माध्यम से विधिपूर्वक आहुति दी जाती है।",
      icon: Flame,
    },
    {
      step: "04",
      title: "आशीर्वाद एवं मार्गदर्शन",
      desc: "अनुष्ठान पूर्ण होने के बाद शांति एवं आगे के मार्गदर्शन का आशीर्वाद प्राप्त होता है।",
      icon: SunMedium,
    },
  ],
  en: [
    {
      step: "01",
      title: "Sankalp & Gotra Details",
      desc: "Devotee's full name, gotra, and intention are recorded to prepare the sacred Sankalp.",
      icon: ScrollText,
    },
    {
      step: "02",
      title: "Vedic & Tantrokta Puja",
      desc: "Performed at Maa Baglamukhi Siddha Peeth Nalkheda following traditional scriptures.",
      icon: Sparkles,
    },
    {
      step: "03",
      title: "Havan & Herbal Ahuti",
      desc: "Sacred offerings with Vedic mantras across Samanya, Vishesh, Mahavishesh, or Mahamantar rituals.",
      icon: Flame,
    },
    {
      step: "04",
      title: "Blessings & Guidance",
      desc: "Receive spiritual blessings for peace, protection, and forward guidance after completion.",
      icon: SunMedium,
    },
  ],
};

const SPECIAL_DAYS = {
  hi: [
    { day: "मंगलवार", focus: "शत्रु बाधा निवारण, साहस एवं कोर्ट-कचहरी विजय" },
    { day: "शुक्रवार", focus: "लक्ष्मी प्राप्ति, सुख-समृद्धि एवं पारिवारिक शांति" },
    { day: "विशेष पर्व / नवरात्रि", focus: "महाविशेष हवन, लाल मिर्च हवन एवं महामंत्र अनुष्ठान" },
  ],
  en: [
    { day: "Tuesday", focus: "Enemy obstacle removal, courage & legal victory" },
    { day: "Friday", focus: "Lakshmi Prapti, prosperity & family harmony" },
    { day: "Navratri & Auspicious Days", focus: "Mahavishesh Havan, Lal Mirch Havan & Mahamantar Anushthan" },
  ],
};

const FAQS = {
  hi: [
    {
      q: "हवन या विशेष अनुष्ठान के लिए बुकिंग कैसे करें?",
      a: "आप किसी भी हवन या सेवा के 'बुक करें' बटन पर क्लिक करके या सीधे 9993438840 पर कॉल/WhatsApp करके अपना नाम, गोत्र और संभावित तिथि भेज सकते हैं।",
    },
    {
      q: "क्या हवन और पूजन सामग्री की व्यवस्था मंदिर/पंडित जी द्वारा होती है?",
      a: "हाँ, वैदिक व तंत्रोक्त विधि के अनुसार हवन एवं पूजन सामग्री की व्यवस्था की सुविधा उपलब्ध है; विवरण आप बुकिंग के समय कन्फर्म कर सकते हैं।",
    },
    {
      q: "माँ बगलामुखी मंदिर कहाँ स्थित है?",
      a: "माँ बगलामुखी सिद्ध पीठ नलखेड़ा, जिला आगर-मालवा, मध्य प्रदेश में स्थित है।",
    },
  ],
  en: [
    {
      q: "How can I book a Havan or special Anushthan?",
      a: "Click 'Book Now' on any Havan or service—or call/WhatsApp 9993438840 directly—with your name, gotra, and preferred date.",
    },
    {
      q: "Are Havan and Puja Samagri arranged?",
      a: "Yes, Vedic and Tantrokta ritual arrangements are available; exact details can be confirmed when booking.",
    },
    {
      q: "Where is Maa Baglamukhi Mandir located?",
      a: "Maa Baglamukhi Siddha Peeth is located in Nalkheda, Madhya Pradesh.",
    },
  ],
};

const CTA_BTN_STYLE: React.CSSProperties = {
  background: "linear-gradient(90deg, #D97706 0%, #EA580C 55%, #C2410C 100%)",
};

export default function HomePage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(
    null
  );
  const [imgErr, setImgErr] = useState<Record<string, boolean>>({});

  const openBooking = (serviceName?: string) => {
    setSelectedService(serviceName || "");
    setBookingOpen(true);
  };

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  const steps = ANUSHTHAN_STEPS[lang];
  const specialDays = SPECIAL_DAYS[lang];
  const faqList = FAQS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Clear Background Hero Banner */}
        <section className="relative overflow-hidden text-white py-12 sm:py-16 md:py-22 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[400px] sm:min-h-[480px] flex items-center bg-saffron-hero">
          <img
            src="/images/hero-bg.jpg"
            alt={content.subBrand}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#2E0B02]/45 via-[#4A1806]/25 to-[#2E0B02]/60" />

          <div className="relative z-10 max-w-4xl mx-auto w-full text-center space-y-2.5 sm:space-y-3.5 anim-enter">
            <p className="text-[11px] sm:text-sm font-bold tracking-wider text-[#FDE68A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] anim-float">
              ✦ {content.mantraTop} ✦
            </p>

            <h1 className="font-heading text-2xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] leading-tight">
              {content.panditName}
            </h1>

            <p className="text-[11px] sm:text-sm font-bold text-[#FFFBEB] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] px-2">
              {content.fatherName} • {content.title} • {content.shortLocation}
            </p>

            <div className="inline-block bg-[#EA580C]/95 border border-[#FDE68A]/80 text-white font-bold text-xs sm:text-base px-4 sm:px-5 py-1.5 rounded-full shadow-lg anim-shimmer-wrap">
              {content.subBrand}
            </div>

            <p className="font-bold text-xs sm:text-base text-[#FDE68A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.pillarsLine}
            </p>

            <p className="text-xs sm:text-sm md:text-base text-white font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] px-1">
              {content.heroSubline}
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
                style={CTA_BTN_STYLE}
                className="inline-flex items-center justify-center gap-1.5 hover:brightness-105 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0 anim-flame" />
                <span>{lang === "hi" ? "बुक करें →" : "Book Now →"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. Hamari Puja Sevaayein */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFFDF8] anim-enter">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center font-heading text-xl sm:text-3xl font-bold text-[#7C2D12] mb-5 sm:mb-6">
              ✦ {content.homeServicesHeading} ✦
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {content.homeServices.map((srv) => {
                const IconComp = SERVICE_ICONS[srv.icon] || Flame;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => openBooking(srv.title)}
                    className="bg-white hover:bg-[#FFF7ED] border border-[#F3C98B] hover:border-[#EA580C] rounded-xl p-3 sm:p-3.5 flex items-center gap-3 text-left shadow-2xs hover:shadow-md transition hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5 anim-flame" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#3B1206] leading-snug">
                      {srv.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Pandit Ji Bio + Portrait + Maa Baglamukhi Importance */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A] anim-enter">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-block bg-[#EA580C] text-white font-heading font-bold text-sm sm:text-lg px-4 py-1.5 rounded-lg shadow-2xs">
                {content.aboutSection.heading}
              </div>
              <p className="text-xs sm:text-sm text-[#4A1808] leading-relaxed">
                {content.aboutSection.description}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-[#3B1206]">
                {content.aboutSection.points.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/pandit-ji"
                className="inline-block bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow-2xs transition"
              >
                {content.aboutSection.moreBtn}
              </Link>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[270px] sm:max-w-[300px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#F59E0B] bg-gradient-to-b from-[#FFF4E0] to-[#FFEDD5] shadow-md anim-float">
                {!imgErr.panditCard ? (
                  <img
                    src="/images/pandit-ji.png"
                    alt={content.panditName}
                    onError={() => setImgErr((p) => ({ ...p, panditCard: true }))}
                    className="w-full h-full object-cover object-[78%_18%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#7C2D12] space-y-2">
                    <span className="text-5xl">ॐ</span>
                    <p className="font-heading font-bold text-base">
                      {content.panditName}
                    </p>
                    <p className="text-xs text-[#9A3412]">
                      {content.title} • {content.shortLocation}
                    </p>
                  </div>
                )}
              </div>
              <span className="mt-2 text-xs font-bold text-[#7C2D12]">
                {content.panditName} • {content.shortLocation}
              </span>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#7C2D12]">
                {content.aboutSection.deviHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A1808] leading-relaxed">
                {content.aboutSection.deviDescription}
              </p>
              <Link
                href="/mandir"
                className="inline-block bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow-2xs transition"
              >
                {content.aboutSection.deviBtn}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. All Havan & Mahamantar Anushthan Cards (Single Grid, No Duplicate Rows Below) */}
        <section id="havan" className="py-10 sm:py-12 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto space-y-7">
            <div className="text-center space-y-1.5">
              <p className="text-xs sm:text-sm font-bold text-[#B45309]">
                ✦{" "}
                {lang === "hi"
                  ? "|| वैदिक एवं तांत्रिक हवन ||"
                  : "|| Vedic & Tantrik Havan ||"}{" "}
                ✦
              </p>
              <h2 className="font-heading text-xl sm:text-3xl md:text-4xl font-bold text-[#7C2D12]">
                {lang === "hi"
                  ? "हवन एवं महामंत्र अनुष्ठान सेवाएं"
                  : "Havan & Mahamantar Anushthan Services"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {HAVAN_PACKAGES.map((pkg) => {
                const showPanditCount = Boolean(pkg.pandits);

                return (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-2xl border border-[#E6A145] shadow-2xs hover:shadow-lg transition p-4 sm:p-5 flex flex-col justify-between space-y-4 min-w-0"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#FFF2DB] text-[#B43703] px-3 py-1 rounded-full border border-[#E5A95C]/60">
                          <Flame className="w-3.5 h-3.5 text-[#EA580C]" />
                          <span>{lang === "hi" ? pkg.badgeHi : pkg.badgeEn}</span>
                        </span>

                        <span className="font-heading text-lg sm:text-xl font-extrabold text-[#C2410C] bg-[#FFF8EB] border border-[#F3C98B] px-3 py-1 rounded-xl shrink-0">
                          {pkg.fee}
                        </span>
                      </div>

                      <h3 className="font-heading text-base sm:text-lg font-bold text-[#3B1206] leading-snug">
                        {lang === "hi" ? pkg.hiTitle : pkg.enTitle}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#4A1808] leading-relaxed">
                        {lang === "hi" ? pkg.hiDesc : pkg.enDesc}
                      </p>

                      <div
                        className={`grid gap-2 text-xs ${
                          showPanditCount ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        <div className="bg-[#FFFBF2] border border-[#F3C98B] rounded-xl p-2.5 flex items-center gap-2 min-w-0">
                          <Clock className="w-4 h-4 text-[#EA580C] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[11px] text-[#9A3412]">
                              {lang === "hi" ? "समय" : "Duration"}
                            </p>
                            <p className="font-bold text-[#3B1206] truncate">
                              {pkg.duration}
                            </p>
                          </div>
                        </div>

                        {showPanditCount && (
                          <div className="bg-[#FFFBF2] border border-[#F3C98B] rounded-xl p-2.5 flex items-center gap-2 min-w-0">
                            <Users className="w-4 h-4 text-[#EA580C] shrink-0" />
                            <div className="min-w-0">
                              <p className="text-[11px] text-[#9A3412]">
                                {lang === "hi" ? "पंडित संख्या" : "Pandits"}
                              </p>
                              <p className="font-bold text-[#3B1206] truncate">
                                {pkg.pandits}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="bg-[#FFF8EB] border border-[#F3C98B]/70 rounded-xl p-2.5 text-xs flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-bold text-[#7C2D12]">
                            {lang === "hi" ? "सामग्री: " : "Samagri: "}
                          </span>
                          <span className="text-[#3B1206] break-words">
                            {pkg.samagri}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBooking(pkg.value)}
                      style={CTA_BTN_STYLE}
                      className="w-full hover:brightness-105 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-sm transition cursor-pointer"
                    >
                      {lang === "hi" ? "बुक करें →" : "Book Now →"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Interactive Havan Finder + Comparison Table */}
        <HavanFinderComparison onOpenBooking={openBooking} />

        {/* 6. 4-Step Anushthan Flow */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6">
              <p className="text-xs font-bold text-[#C2410C]">
                ✦{" "}
                {lang === "hi" ? "वैदिक अनुष्ठान प्रक्रिया" : "SACRED RITUAL FLOW"}{" "}
                ✦
              </p>
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-[#7C2D12] mt-0.5">
                ✦{" "}
                {lang === "hi"
                  ? "हवन एवं अनुष्ठान कैसे संपन्न होता है?"
                  : "How Havan & Anushthan Is Conducted"}{" "}
                ✦
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((st, idx) => {
                const IconComp = st.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#E6A145] rounded-2xl p-5 shadow-2xs hover:shadow-md transition hover:-translate-y-1 relative"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-heading text-2xl font-bold text-[#EA580C]/35">
                        {st.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center">
                        <IconComp className="w-5 h-5 anim-flame" />
                      </div>
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#3B1206]">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A240E] mt-1.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Special Days & Muhurat Focus */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center font-heading text-xl sm:text-2xl font-bold text-[#7C2D12] mb-5">
              ✦{" "}
              {lang === "hi"
                ? "विशेष वार एवं अनुष्ठान महत्व"
                : "Auspicious Days & Focus"}{" "}
              ✦
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {specialDays.map((sd, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-[#FFFDF9] to-[#FFF4E0] border border-[#E6A145] rounded-2xl p-4 flex items-start gap-3.5 shadow-2xs hover:shadow-md transition"
                >
                  <div className="w-10 h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CalendarHeart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#7C2D12]">
                      {sd.day}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3B1206] mt-0.5 leading-relaxed">
                      {sd.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Nalkheda Yatra & Darshan Guidance Banner */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A]">
          <div className="max-w-7xl mx-auto bg-white border-2 border-[#E6A145] rounded-2xl p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-5 shadow-2xs">
            <div className="space-y-1.5 text-center lg:text-left">
              <p className="text-xs font-extrabold text-[#C2410C] inline-flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{content.fullLocation}</span>
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                {lang === "hi"
                  ? "नलखेड़ा सिद्ध पीठ दर्शन एवं अनुष्ठान मार्गदर्शन"
                  : "Nalkheda Siddha Peeth Darshan & Ritual Guidance"}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A1808] max-w-2xl">
                {lang === "hi"
                  ? "यात्रा या विशेष अनुष्ठान के लिए पहले से समय एवं संकल्प की जानकारी लेने हेतु कॉल या WhatsApp पर संपर्क करें।"
                  : "Contact via call or WhatsApp ahead of your visit to coordinate timing and Sankalp details."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={COMMON_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#FFF4E0] hover:bg-[#FFEDD5] text-[#7C2D12] border border-[#E6A145] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
              >
                Google Maps →
              </a>
              <button
                type="button"
                onClick={() => openBooking()}
                style={CTA_BTN_STYLE}
                className="hover:brightness-105 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow cursor-pointer"
              >
                {lang === "hi" ? "बुक करें →" : "Book Now →"}
              </button>
            </div>
          </div>
        </section>

        {/* 9. Kyon Chunein Hamein? */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center font-heading text-xl sm:text-3xl font-bold text-[#7C2D12] mb-5 sm:mb-6">
              ✦ {content.whyChoose.heading} ✦
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {content.whyChoose.items.map((item, idx) => {
                const IconComp = WHY_ICONS[item.icon] || Award;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#F3C98B] rounded-xl p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs hover:shadow-md transition hover:-translate-y-0.5"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#3B1206]">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Gallery Preview with Lightbox */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-t border-[#F5D09A]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#7C2D12]">
                ✦ {content.galleryPage.sectionHeading} ✦
              </h2>
              <Link
                href="/gallery"
                className="bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3 py-1.5 rounded-lg shrink-0"
              >
                {content.galleryPage.viewAll}
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
              {content.galleryPage.items.slice(0, 4).map((g, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxImg({ src: g.src, title: g.title })}
                  className="group aspect-[4/3] rounded-xl overflow-hidden border border-[#E6A145] bg-white shadow-2xs block relative cursor-pointer"
                >
                  <img
                    src={g.src}
                    alt={g.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.opacity = "0";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-[#7C2D12]/85 text-white text-[11px] font-bold py-1 px-2 truncate">
                    {g.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Verified Devotee Reviews Slider */}
        <ReviewsSlider />

        {/* 12. FAQ Accordion */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFFDF8] border-t border-[#F5D09A]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center font-heading text-lg sm:text-2xl font-bold text-[#7C2D12] mb-5">
              ✦{" "}
              {lang === "hi"
                ? "अक्सर पूछे जाने वाले प्रश्न"
                : "Frequently Asked Questions"}{" "}
              ✦
            </h2>

            <div className="space-y-2.5">
              {faqList.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#F3C98B] rounded-xl overflow-hidden shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#3B1206] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#EA580C] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs sm:text-sm text-[#4A1808] leading-relaxed border-t border-[#FFF4E0] pt-2.5">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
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

      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border-2 border-[#F59E0B] shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close Preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain bg-[#1C0A04]"
            />
            <div className="p-3 sm:p-3.5 text-center font-heading font-bold text-sm sm:text-base text-[#7C2D12] bg-[#FFF8EB]">
              ✦ {lightboxImg.title} ✦
            </div>
          </div>
        </div>
      )}
    </div>
  );
}