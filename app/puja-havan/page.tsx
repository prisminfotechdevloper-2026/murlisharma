"use client";

import React, { useEffect, useRef, useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookingModal, { HAVAN_PACKAGES } from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import {
  Clock,
  Users,
  Sparkles,
  Flame,
  MessageCircle,
  Phone,
  CalendarCheck,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { COMMON_INFO } from "@/data/siteData";

const HERO_IMAGE_CANDIDATES = [
  "/images/hero-bg.jpg",
  "/images/brand-logo.png",
];

function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transform transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const PROCESS_STEPS = [
  {
    step: "01",
    titleHi: "संकल्प एवं सेवा चयन",
    titleEn: "Select Havan & Sankalp",
    descHi:
      "अपनी आवश्यकता अनुसार सामान्य (₹2450), विशेष, महाविशेष, लाल मिर्च हवन (₹21000) या 36,000 / 1,25,000 महामंत्र अनुष्ठान चुनें।",
    descEn:
      "Choose Samanya (₹2450), Vishesh, Mahavishesh, Lal Mirch Havan (₹21000), or 36,000 / 1,25,000 Mahamantar Anushthan.",
  },
  {
    step: "02",
    titleHi: "नाम, गोत्र व तिथि साझा करें",
    titleEn: "Share Name, Gotra & Date",
    descHi:
      "पूरा नाम, गोत्र, स्थान व संभावित तिथि भरकर WhatsApp पर विवरण भेजें और समय सुनिश्चित करें।",
    descEn:
      "Fill full name, gotra, city, and preferred date to send details directly on WhatsApp.",
  },
  {
    step: "03",
    titleHi: "वैदिक विधि से अनुष्ठान",
    titleEn: "Vedic Ritual Execution",
    descHi:
      "नलखेड़ा मंदिर में प्रत्यक्ष या घर से नाम व गोत्र द्वारा ऑनलाइन विधि-विधान से हवन संपन्न किया जाता है।",
    descEn:
      "Performed at Nalkheda temple or via online sankalp by name and gotra with traditional Vedic rituals.",
  },
];

const PUJA_FAQS = [
  {
    qHi: "क्या हवन व पूजन सामग्री की व्यवस्था उपलब्ध रहती है?",
    qEn: "Are puja and havan samagri arrangements included?",
    aHi:
      "हाँ, अनुष्ठान के अनुसार आवश्यक वैदिक व तांत्रिक पूजन सामग्री की व्यवस्था उपलब्ध रहती है। विशेष अनुष्ठान की विस्तृत जानकारी WhatsApp या कॉल पर दी जाती है।",
    aEn:
      "Yes, required Vedic and traditional havan samagri is arranged according to the selected anushthan. Specific details are shared on call or WhatsApp.",
  },
  {
    qHi: "जो भक्त नलखेड़ा नहीं आ सकते, वे कैसे संकल्प ले सकते हैं?",
    qEn: "How can devotees outside Nalkheda take sankalp?",
    aHi:
      "आप अपना पूरा नाम, गोत्र, शहर और हवन का प्रकार WhatsApp पर भेजकर घर से ऑनलाइन संकल्प ले सकते हैं।",
    aEn:
      "Devotees can share their full name, gotra, city, and selected havan on WhatsApp to take sankalp remotely.",
  },
  {
    qHi: "स्पेशल लाल मिर्च हवन और 36,000 / 1,25,000 महामंत्र अनुष्ठान की अवधि क्या है?",
    qEn: "What are the durations for Lal Mirch Havan and Mahamantar Anushthan?",
    aHi:
      "स्पेशल लाल मिर्च हवन (₹21000) 3 घंटा (4 पंडित), 36,000 महामंत्र अनुष्ठान (₹31000) 6 घंटा (21 पंडित), और 1,25,000 महामंत्र अनुष्ठान (₹51000) 6 घंटा (35 पंडित) में संपन्न होता है।",
    aEn:
      "Special Lal Mirch Havan (₹21000) takes 3 hrs (4 pandits), 36,000 Mahamantar Anushthan (₹31000) takes 6 hrs (21 pandits), and 1,25,000 Mahamantar Anushthan (₹51000) takes 6 hrs (35 pandits).",
  },
];

export default function PujaHavanPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    HAVAN_PACKAGES[0].value
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const openBookingWith = (serviceValue: string) => {
    setSelectedService(serviceValue);
    setModalOpen(true);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const phoneRaw = COMMON_INFO.phone || "9993438840";
  const waNumber = COMMON_INFO.whatsapp || "919993438840";

  const waGeneralHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    isHi
      ? "जय माँ बगलामुखी! मुझे हवन / विशेष अनुष्ठान के बारे में जानकारी चाहिए।"
      : "Jai Maa Baglamukhi! I need details regarding Havan / Anushthan."
  )}`;

  const mapsHref =
    COMMON_INFO.mapUrl ||
    "https://maps.google.com/?q=Maa+Baglamukhi+Mandir+Nalkheda";

  const currentHeroSrc =
    HERO_IMAGE_CANDIDATES[heroImgIdx] || "/images/brand-logo.png";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206] overflow-x-clip">
      <TopBar />
      <Navbar />

      {/* Hero Banner with Visible Background Image */}
      <section className="relative overflow-hidden min-h-[360px] sm:min-h-[430px] flex items-center justify-center text-center text-white border-b-4 border-[#F59E0B] bg-[#431407]">
        <img
          src={currentHeroSrc}
          alt={
            isHi
              ? "माँ बगलामुखी हवन एवं अनुष्ठान नलखेड़ा"
              : "Maa Baglamukhi Havan & Anushthan Nalkheda"
          }
          onError={() => {
            setHeroImgIdx((prev) =>
              prev + 1 < HERO_IMAGE_CANDIDATES.length ? prev + 1 : prev
            );
          }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(46,11,2,0.52) 0%, rgba(74,24,6,0.38) 55%, rgba(46,11,2,0.68) 100%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-9 space-y-4">
          <p className="inline-flex items-center gap-2 bg-[#B43703]/85 border border-[#FDE68A]/60 text-[#FDE68A] text-xs sm:text-sm font-bold px-4 py-1 rounded-full shadow-md">
            <Flame className="w-4 h-4 text-[#FDE68A]" />
            <span>
              {isHi
                ? "|| जय माँ बगलामुखी • नलखेड़ा सिद्ध पीठ ||"
                : "|| Jai Maa Baglamukhi • Nalkheda Siddh Peeth ||"}
            </span>
          </p>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]">
            {isHi
              ? "वैदिक पूजा, हवन • एवं महामंत्र अनुष्ठान"
              : "Vedic Puja, Havan • & Mahamantar Anushthan"}
          </h1>

          <p className="text-xs sm:text-base text-white font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {isHi
              ? "सामान्य हवन (₹2450), विशेष हवन व महाविशेष हवन से लेकर स्पेशल लाल मिर्च हवन (₹21000) और 36,000 / 1,25,000 महामंत्र अनुष्ठान तक संपूर्ण वैदिक व्यवस्थाएं।"
              : "Complete Vedic arrangements from Samanya Havan (₹2450), Vishesh Havan & Mahavishesh Havan to Special Lal Mirch Havan (₹21000) and 36,000 / 1,25,000 Mahamantar Anushthan."}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => openBookingWith(HAVAN_PACKAGES[0].value)}
              style={{
                background:
                  "linear-gradient(90deg, #D97706 0%, #EA580C 55%, #C2410C 100%)",
              }}
              className="inline-flex items-center gap-2 hover:brightness-105 border border-[#FDE68A]/50 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{isHi ? "बुक करें →" : "Book Now →"}</span>
            </button>

            <a
              href={waGeneralHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#FFF8EB] hover:bg-white text-[#C2410C] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-[#EA580C] text-[#EA580C]" />
              <span>{phoneRaw}</span>
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PROCESS_STEPS.map((item, idx) => (
            <RevealOnScroll key={item.step} delayMs={idx * 80}>
              <div className="h-full bg-white rounded-2xl border border-[#E5A95C] p-4 sm:p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 space-y-2 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-extrabold text-[#EA580C]">
                    {item.step}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                </div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-[#2B0D03]">
                  {isHi ? item.titleHi : item.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A1E08] leading-relaxed">
                  {isHi ? item.descHi : item.descEn}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </section>

        <section className="space-y-5">
          <RevealOnScroll>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
              <Flame className="w-6 h-6 text-[#EA580C] shrink-0" />
              <span>
                {isHi
                  ? "उपलब्ध हवन, अनुष्ठान एवं विशेष पूजाएं"
                  : "Available Havans, Anushthans & Special Pujas"}
              </span>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {HAVAN_PACKAGES.map((pkg, idx) => {
              const showPanditCount = Boolean(pkg.pandits);

              return (
                <RevealOnScroll key={pkg.id} delayMs={(idx % 4) * 70}>
                  <article className="h-full bg-white rounded-2xl border border-[#E5A95C] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-6 flex flex-col justify-between space-y-5 min-w-0">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2.5 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FFF2DB] text-[#B43703] px-3 py-1 rounded-full border border-[#E5A95C]/60">
                          <Flame className="w-3.5 h-3.5 text-[#EA580C]" />
                          <span>{isHi ? pkg.badgeHi : pkg.badgeEn}</span>
                        </span>

                        <span className="font-heading text-base sm:text-xl font-extrabold text-[#C2410C] bg-[#FFF8EB] border border-[#F3C98B] px-3 py-1 rounded-xl shrink-0">
                          {pkg.fee}
                        </span>
                      </div>

                      <h3 className="font-heading text-base sm:text-xl font-bold text-[#2B0D03] leading-snug">
                        {isHi ? pkg.hiTitle : pkg.enTitle}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#5A1E08] leading-relaxed">
                        {isHi ? pkg.hiDesc : pkg.enDesc}
                      </p>

                      <div
                        className={`grid gap-2.5 pt-1 text-xs ${
                          showPanditCount
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1"
                        }`}
                      >
                        <div className="bg-[#FFFBF2] border border-[#F3C98B] rounded-xl p-2.5 flex items-center gap-2 min-w-0">
                          <Clock className="w-4 h-4 text-[#EA580C] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[11px] text-[#9A3412]">
                              {isHi ? "समय" : "Duration"}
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
                                {isHi ? "पंडित संख्या" : "Pandits"}
                              </p>
                              <p className="font-bold text-[#3B1206] truncate">
                                {pkg.pandits}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="bg-[#FFF8EB] border border-[#F3C98B]/70 rounded-xl p-3 text-xs flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-bold text-[#7C2D12]">
                            {isHi ? "सामग्री / विशेषता: " : "Samagri / Details: "}
                          </span>
                          <span className="text-[#3B1206] break-words">
                            {pkg.samagri}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openBookingWith(pkg.value)}
                      style={{
                        background:
                          "linear-gradient(90deg, #D97706 0%, #EA580C 55%, #C2410C 100%)",
                      }}
                      className="w-full hover:brightness-105 active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl text-sm shadow-sm transition-all duration-200 cursor-pointer"
                    >
                      {isHi ? "बुक करें →" : "Book Now →"}
                    </button>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>

        <section>
          <RevealOnScroll>
            <div className="bg-white rounded-2xl border-2 border-[#E5A95C] p-5 sm:p-7 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-3xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B43703] bg-[#FFF2DB] px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>
                    {isHi
                      ? "माँ बगलामुखी मंदिर परिसर, नलखेड़ा (म.प्र.)"
                      : "Maa Baglamukhi Temple Campus, Nalkheda (M.P.)"}
                  </span>
                </p>
                <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#2B0D03]">
                  {isHi
                    ? "व्यक्तिगत संकल्प व तिथि परामर्श के लिए संपर्क करें"
                    : "Need Guidance on Sankalp Selection & Muhurat?"}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A1E08] leading-relaxed">
                  {isHi
                    ? "यदि आप अपनी स्थिति के अनुसार सही हवन या महामंत्र अनुष्ठान चुनना चाहते हैं, तो पंडित मुरली शर्मा जी से सीधे कॉल या WhatsApp पर मार्गदर्शन ले सकते हैं।"
                    : "Speak directly with Pandit Murli Sharma Ji on call or WhatsApp to choose the right havan or mahamantar anushthan."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#FFF8EB] hover:bg-[#FFF0D6] text-[#7C2D12] border border-[#E5A95C] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
                >
                  Google Maps →
                </a>
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs transition"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        <section className="space-y-4">
          <RevealOnScroll>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#EA580C] shrink-0" />
              <span>
                {isHi ? "अनुष्ठान संबंधी सामान्य प्रश्न" : "Frequently Asked Questions"}
              </span>
            </h2>
          </RevealOnScroll>

          <div className="space-y-3">
            {PUJA_FAQS.map((faq, idx) => {
              const isExpanded = openFaqIndex === idx;

              return (
                <RevealOnScroll key={faq.qEn} delayMs={idx * 70}>
                  <div className="bg-white rounded-2xl border border-[#F3C98B] shadow-2xs overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isExpanded}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-[#7C2D12] hover:bg-[#FFFBF2] transition cursor-pointer"
                    >
                      <span className="leading-snug">
                        {isHi ? faq.qHi : faq.qEn}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#FFF2DB] text-[#EA580C] flex items-center justify-center shrink-0">
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[#FFF2DB] text-xs sm:text-sm text-[#3B1206] leading-relaxed bg-[#FFFDF9]">
                        {isHi ? faq.aHi : faq.aEn}
                      </div>
                    )}
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}