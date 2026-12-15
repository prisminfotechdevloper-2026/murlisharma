"use client";

import React, { useEffect, useRef, useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";
import {
  Phone,
  MessageCircle,
  Sparkles,
  Star,
  MessageSquareQuote,
  ShieldCheck,
  Send,
  CalendarCheck,
  CheckCircle2,
  Award,
} from "lucide-react";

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

const HIGHLIGHTS_STATS = [
  {
    valueHi: "15+ वर्ष",
    valueEn: "15+ Years",
    labelHi: "वैदिक एवं तांत्रिक साधना अनुभव",
    labelEn: "Vedic & Tantrik Sadhana Experience",
  },
  {
    valueHi: "10,000+",
    valueEn: "10,000+",
    labelHi: "सफल हवन एवं अनुष्ठान संपन्न",
    labelEn: "Completed Havans & Anushthans",
  },
  {
    valueHi: "4.9 ★",
    valueEn: "4.9 ★",
    labelHi: "श्रद्धालुओं की विश्वास रेटिंग",
    labelEn: "Devotee Trust Rating",
  },
  {
    valueHi: "ऑनलाइन व मंदिर",
    valueEn: "Mandir & Online",
    labelHi: "नलखेड़ा धाम एवं घर से संकल्प",
    labelEn: "Nalkheda Dham & Home Sankalp",
  },
];

const EXPERIENCE_PILLARS = [
  {
    titleHi: "स्पष्ट संकल्प व पारदर्शी संवाद",
    titleEn: "Clear Sankalp & Transparent Updates",
    descHi:
      "बुकिंग से लेकर अनुष्ठान संपन्न होने तक भक्तों के नाम, गोत्र और उद्देश्य के अनुसार स्पष्ट संवाद।",
    descEn:
      "Clear communication aligned with the devotee's name, gotra, and sankalp purpose.",
  },
  {
    titleHi: "विद्वान आचार्यों द्वारा विधि-विधान",
    titleEn: "Rituals By Experienced Acharyas",
    descHi:
      "सामान्य हवन (₹2450), विशेष व महाविशेष हवन, लाल मिर्च हवन (4 पंडित) और 21 / 35 पंडितों के अनुष्ठान।",
    descEn:
      "Samanya Havan (₹2450), Vishesh & Mahavishesh Havan, Lal Mirch Havan (4 Pandits), and 21 / 35 Pandit anushthans.",
  },
  {
    titleHi: "नलखेड़ा व देश-विदेश से जुड़ने की सुविधा",
    titleEn: "Nalkheda & Remote Devotee Support",
    descHi:
      "मध्य प्रदेश, राजस्थान, महाराष्ट्र, गुजरात व अन्य शहरों के भक्तों का नियमित विश्वास।",
    descEn:
      "Trusted by devotees across Madhya Pradesh, Rajasthan, Maharashtra, Gujarat, and beyond.",
  },
];

const SCREENSHOT_EXPERIENCES = [
  {
    id: "proof-1",
    tagHi: "WhatsApp संकल्प एवं वीडियो प्रमाण",
    tagEn: "WhatsApp Sankalp & Video Proof",
    devoteeHi: "राजेश शर्मा • इंदौर (म.प्र.)",
    devoteeEn: "Rajesh Sharma • Indore (M.P.)",
    serviceHi: "माँ बगलामुखी विशेष हवन",
    serviceEn: "Maa Baglamukhi Special Havan",
    dateHi: "अनुष्ठान: ऑनलाइन संकल्प",
    dateEn: "Mode: Online Sankalp",
    summaryHi:
      "घर से ऑनलाइन संकल्प लिया था, समय पर हवन व संकल्प का वीडियो और फोटो WhatsApp पर प्राप्त हुए। कार्य में सकारात्मक प्रगति मिली।",
    summaryEn:
      "Booked online sankalp from home and received timely havan & sankalp photos and videos on WhatsApp with positive progress.",
    rating: "5.0 ★",
  },
  {
    id: "proof-2",
    tagHi: "मंदिर दर्शन एवं प्रत्यक्ष हवन",
    tagEn: "Mandir Darshan & Havan",
    devoteeHi: "अमित पाटीदार • कोटा (राज.)",
    devoteeEn: "Amit Patidar • Kota (Raj.)",
    serviceHi: "स्पेशल लाल मिर्च हवन (4 पंडित • ₹21000)",
    serviceEn: "Special Lal Mirch Havan (4 Pandits • ₹21000)",
    dateHi: "समय: 3 घंटा • नलखेड़ा मंदिर",
    dateEn: "Duration: 3 Hrs • Nalkheda Temple",
    summaryHi:
      "नलखेड़ा मंदिर में 51 औषधि, लाल मिर्च व विधि-विधान से हवन संपन्न हुआ। पंडित जी व आचार्यों द्वारा पूर्ण मार्गदर्शन मिला।",
    summaryEn:
      "Havan was performed at Nalkheda temple with traditional rituals and clear guidance from Pandit Ji and acharyas.",
    rating: "5.0 ★",
  },
  {
    id: "proof-3",
    tagHi: "महामंत्र अनुष्ठान अनुभव",
    tagEn: "Mahamantar Anushthan Feedback",
    devoteeHi: "विकास गुप्ता • जयपुर (राज.)",
    devoteeEn: "Vikas Gupta • Jaipur (Raj.)",
    serviceHi: "36,000 महामंत्र अनुष्ठान (21 पंडित • ₹31000)",
    serviceEn: "36,000 Mahamantar Anushthan (21 Pandits • ₹31000)",
    dateHi: "समय: 6 घंटा • अर्चन व अभिषेक",
    dateEn: "Duration: 6 Hrs • Archana & Abhishek",
    summaryHi:
      "अनुष्ठान के प्रत्येक चरण की जानकारी समय पर मिली और परिवार में शांति व आत्मविश्वास का अनुभव हुआ।",
    summaryEn:
      "Received timely updates at every step of the anushthan along with peace and confidence at home.",
    rating: "4.9 ★",
  },
  {
    id: "proof-4",
    tagHi: "वृहद अनुष्ठान अभिषेक अनुभव",
    tagEn: "Grand Anushthan Abhishek Proof",
    devoteeHi: "प्रदीप चौहान • नागपुर (महा.)",
    devoteeEn: "Pradeep Chouhan • Nagpur (Maha.)",
    serviceHi: "1,25,000 महामंत्र अनुष्ठान (35 पंडित • ₹51000)",
    serviceEn: "1,25,000 Mahamantar Anushthan (35 Pandits • ₹51000)",
    dateHi: "समय: 6 घंटा • वृहद अनुष्ठान",
    dateEn: "Duration: 6 Hrs • Grand Anushthan",
    summaryHi:
      "35 पंडितों के साथ भव्य अनुष्ठान की व्यवस्था सुव्यवस्थित रही। संकल्प के अनुसार सभी विधि-विधान पूर्ण हुए।",
    summaryEn:
      "The grand anushthan with 35 pandits was smoothly arranged with complete adherence to sankalp rituals.",
    rating: "5.0 ★",
  },
  {
    id: "proof-5",
    tagHi: "सामान्य हवन व पूजन प्रमाण",
    tagEn: "Samanya Havan & Puja Proof",
    devoteeHi: "कविता मालवीय • उज्जैन (म.प्र.)",
    devoteeEn: "Kavita Malviya • Ujjain (M.P.)",
    serviceHi: "सामान्य हवन एवं पूजन (₹2450)",
    serviceEn: "Samanya Havan & Puja (₹2450)",
    dateHi: "बुकिंग: त्वरित WhatsApp पुष्टि",
    dateEn: "Booking: Quick WhatsApp Confirmation",
    summaryHi:
      "सामान्य हवन के लिए WhatsApp पर तुरंत संपर्क व समय मिला। पूजा अत्यंत श्रद्धा और शांतिपूर्ण वातावरण में हुई।",
    summaryEn:
      "Got instant WhatsApp coordination for Samanya Havan and experienced a calm, devotional ritual.",
    rating: "5.0 ★",
  },
  {
    id: "proof-6",
    tagHi: "ऑनलाइन संकल्प फीडबैक",
    tagEn: "Online Sankalp Feedback",
    devoteeHi: "अंकित जैन • अहमदाबाद (गुज.)",
    devoteeEn: "Ankit Jain • Ahmedabad (Guj.)",
    serviceHi: "महाविशेष बगलामुखी अनुष्ठान एवं हवन",
    serviceEn: "Mahavishesh Baglamukhi Anushthan & Havan",
    dateHi: "नाम व गोत्र से संकल्प",
    dateEn: "Sankalp by Name & Gotra",
    summaryHi:
      "बाहर रहकर भी नाम व गोत्र से संकल्प लेना सरल रहा। हवन समापन के बाद स्पष्ट अपडेट प्राप्त हुआ।",
    summaryEn:
      "Taking sankalp by name and gotra from outside was easy, with clear post-havan updates shared.",
    rating: "4.9 ★",
  },
];

const INITIAL_REVIEWS = [
  {
    nameHi: "सुनीता जोशी",
    nameEn: "Sunita Joshi",
    cityHi: "उज्जैन",
    cityEn: "Ujjain",
    pujaHi: "सामान्य हवन एवं पूजन (₹2450)",
    pujaEn: "Samanya Havan & Puja (₹2450)",
    commentHi:
      "बहुत ही शांत और श्रद्धापूर्ण माहौल में पूजन संपन्न हुआ। बुकिंग और संपर्क प्रक्रिया सरल रही।",
    commentEn:
      "The puja was conducted in a calm and devotional atmosphere with smooth booking coordination.",
    stars: 5,
  },
  {
    nameHi: "मनोज वर्मा",
    nameEn: "Manoj Verma",
    cityHi: "भोपाल",
    cityEn: "Bhopal",
    pujaHi: "1,25,000 महामंत्र अनुष्ठान (₹51000)",
    pujaEn: "1,25,000 Mahamantar Anushthan (₹51000)",
    commentHi:
      "35 पंडितों के साथ भव्य अनुष्ठान की व्यवस्था सुव्यवस्थित रही। प्रत्येक नियम का पालन किया गया।",
    commentEn:
      "The grand anushthan with 35 pandits was well organized with proper adherence to traditions.",
    stars: 5,
  },
  {
    nameHi: "दीपक अग्रवाल",
    nameEn: "Deepak Agrawal",
    cityHi: "सूरत",
    cityEn: "Surat",
    pujaHi: "ऑनलाइन हवन अनुष्ठान",
    pujaEn: "Online Havan Anushthan",
    commentHi:
      "बाहर से भी ऑनलाइन संकल्प आसान रहा। नियमित अपडेट से पूरा विश्वास बना रहा।",
    commentEn:
      "Online sankalp was convenient even from outside, with regular updates keeping everything transparent.",
    stars: 5,
  },
  {
    nameHi: "राहुल चतुर्वेदी",
    nameEn: "Rahul Chaturvedi",
    cityHi: "ग्वालियर",
    cityEn: "Gwalior",
    pujaHi: "स्पेशल लाल मिर्च हवन (₹21000)",
    pujaEn: "Special Lal Mirch Havan (₹21000)",
    commentHi:
      "शत्रु बाधा निवारण हेतु लाल मिर्च हवन विधिपूर्वक संपन्न हुआ। पंडित जी की वाणी और मार्गदर्शन अत्यंत प्रभावशाली रहा।",
    commentEn:
      "Lal Mirch Havan was performed properly with clear guidance and devotional discipline.",
    stars: 5,
  },
  {
    nameHi: "पूजा राठौर",
    nameEn: "Pooja Rathore",
    cityHi: "रतलाम",
    cityEn: "Ratlam",
    pujaHi: "36,000 महामंत्र अनुष्ठान (₹31000)",
    pujaEn: "36,000 Mahamantar Anushthan (₹31000)",
    commentHi:
      "21 पंडितों द्वारा अर्चन, अभिषेक और हवन शांतिपूर्ण ढंग से हुआ। परिवार को सकारात्मक ऊर्जा महसूस हुई।",
    commentEn:
      "Archana, abhishek, and havan by 21 pandits went peacefully, bringing positive energy to our family.",
    stars: 5,
  },
];

export default function AnubhavPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerCity, setReviewerCity] = useState("");
  const [reviewerPuja, setReviewerPuja] = useState("सामान्य हवन एवं पूजन (₹2450)");
  const [reviewerComment, setReviewerComment] = useState("");

  const phoneRaw = COMMON_INFO.phone || "9993438840";
  const waNumber = COMMON_INFO.whatsapp || "919993438840";

  const heroWaHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    isHi
      ? "जय माँ बगलामुखी! मुझे हवन / अनुष्ठान के अनुभव व बुकिंग के बारे में संपर्क करना है।"
      : "Jai Maa Baglamukhi! I want to connect regarding Havan / Anushthan experiences and booking."
  )}`;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const cleanName = reviewerName.trim();
    const cleanCity = reviewerCity.trim() || (isHi ? "भारत" : "India");
    const cleanComment = reviewerComment.trim();

    const newItem = {
      nameHi: cleanName,
      nameEn: cleanName,
      cityHi: cleanCity,
      cityEn: cleanCity,
      pujaHi: reviewerPuja,
      pujaEn: reviewerPuja,
      commentHi: cleanComment,
      commentEn: cleanComment,
      stars: 5,
    };

    setReviews((prev) => [newItem, ...prev]);

    const waText = [
      "|| जय माँ बगलामुखी ||",
      "*नया भक्त अनुभव / Review*",
      `• नाम: ${cleanName}`,
      `• शहर: ${cleanCity}`,
      `• अनुष्ठान: ${reviewerPuja}`,
      `• अनुभव: ${cleanComment}`,
    ].join("\n");

    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setReviewerName("");
    setReviewerCity("");
    setReviewerComment("");
  };

  const currentHeroSrc =
    HERO_IMAGE_CANDIDATES[heroImgIdx] || "/images/brand-logo.png";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206] overflow-x-clip">
      <TopBar />
      <Navbar />

      <section className="relative overflow-hidden min-h-[360px] sm:min-h-[430px] flex items-center justify-center text-center text-white border-b-4 border-[#F59E0B] bg-[#431407]">
        <img
          src={currentHeroSrc}
          alt={
            isHi
              ? "माँ बगलामुखी मंदिर परिसर नलखेड़ा"
              : "Maa Baglamukhi Temple Campus Nalkheda"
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isHi
                ? "|| जय माँ बगलामुखी • नलखेड़ा धाम ||"
                : "|| Jai Maa Baglamukhi • Nalkheda Dham ||"}
            </span>
          </p>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]">
            {isHi
              ? "श्रद्धालुओं के अनुभव • एवं दिव्य समीक्षाएं"
              : "Devotee Experiences • & Sacred Reviews"}
          </h1>

          <p className="text-xs sm:text-base text-white font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {isHi
              ? "माँ बगलामुखी सिद्ध पीठ नलखेड़ा में संपन्न हवन, विशेष अनुष्ठान एवं ऑनलाइन संकल्प के प्रमाण व भक्तों के अनुभव।"
              : "Verified feedback, sankalp updates, and devotional experiences from havans and anushthans at Nalkheda Dham."}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={`tel:${phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#FFF8EB] hover:bg-white text-[#C2410C] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-[#EA580C] text-[#EA580C]" />
              <span>{phoneRaw}</span>
            </a>

            <a
              href={heroWaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              style={{
                background:
                  "linear-gradient(90deg, #D97706 0%, #EA580C 55%, #C2410C 100%)",
              }}
              className="inline-flex items-center gap-2 hover:brightness-105 border border-[#FDE68A]/50 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{isHi ? "बुक करें →" : "Book Now →"}</span>
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS_STATS.map((stat, idx) => (
            <RevealOnScroll key={stat.valueEn} delayMs={idx * 70}>
              <div className="bg-white rounded-2xl border border-[#E5A95C] p-4 sm:p-5 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 min-w-0">
                <p className="font-heading text-lg sm:text-2xl font-extrabold text-[#C2410C] break-words">
                  {isHi ? stat.valueHi : stat.valueEn}
                </p>
                <p className="text-xs text-[#5A1E08] font-medium mt-1 break-words">
                  {isHi ? stat.labelHi : stat.labelEn}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </section>

        <section className="space-y-4">
          <RevealOnScroll>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
              <Award className="w-6 h-6 text-[#EA580C] shrink-0" />
              <span>
                {isHi
                  ? "श्रद्धालुओं के भरोसे के प्रमुख आधार"
                  : "Pillars of Devotee Trust"}
              </span>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {EXPERIENCE_PILLARS.map((pillar, idx) => (
              <RevealOnScroll key={pillar.titleEn} delayMs={idx * 80}>
                <div className="h-full bg-white rounded-2xl border border-[#E5A95C] p-4 sm:p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 space-y-2 min-w-0">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#2B0D03]">
                    {isHi ? pillar.titleHi : pillar.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A1E08] leading-relaxed">
                    {isHi ? pillar.descHi : pillar.descEn}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <RevealOnScroll>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#EA580C] shrink-0" />
                <span>
                  {isHi
                    ? "अनुभव प्रमाण एवं संकल्प विवरण"
                    : "Experience Proof & Sankalp Highlights"}
                </span>
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] bg-[#F0FDF4] border border-[#86EFAC] px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isHi ? "सत्यापित अनुभव" : "Verified Feedback"}</span>
              </span>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SCREENSHOT_EXPERIENCES.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 80}>
                <article className="h-full bg-white rounded-2xl border-2 border-[#E5A95C] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-w-0">
                  <div>
                    <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="truncate">
                        {isHi ? item.tagHi : item.tagEn}
                      </span>
                      <span className="shrink-0 bg-white/15 px-2.5 py-0.5 rounded-full">
                        {item.rating}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="bg-[#FFF8EB] border border-dashed border-[#E5A95C] rounded-xl p-3.5 space-y-2">
                        <p className="text-xs font-bold text-[#B43703] break-words">
                          {isHi ? item.serviceHi : item.serviceEn}
                        </p>
                        <p className="text-xs sm:text-sm text-[#3B1206] leading-relaxed break-words">
                          “{isHi ? item.summaryHi : item.summaryEn}”
                        </p>
                        <p className="text-[11px] font-semibold text-[#B43703] pt-1 border-t border-[#F3C98B] break-words">
                          {isHi ? item.dateHi : item.dateEn}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 text-xs font-bold text-[#7C2D12] break-words">
                    {isHi ? item.devoteeHi : item.devoteeEn}
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <RevealOnScroll>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
                <MessageSquareQuote className="w-6 h-6 text-[#EA580C] shrink-0" />
                <span>{isHi ? "श्रद्धालुओं के रिव्यू" : "Devotee Reviews"}</span>
              </h2>
            </RevealOnScroll>

            <div className="space-y-4">
              {reviews.map((rev, idx) => (
                <RevealOnScroll key={`${rev.nameEn}-${idx}`} delayMs={idx * 65}>
                  <div className="bg-white rounded-2xl border border-[#F3C98B] p-4 sm:p-5 shadow-2xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#E5A95C] transition-all duration-300 space-y-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-sm sm:text-base text-[#2B0D03] break-words">
                          {isHi ? rev.nameHi : rev.nameEn}{" "}
                          <span className="text-xs font-medium text-[#9A3412]">
                            ({isHi ? rev.cityHi : rev.cityEn})
                          </span>
                        </p>
                        <p className="text-xs text-[#C2410C] font-semibold break-words">
                          {isHi ? rev.pujaHi : rev.pujaEn}
                        </p>
                      </div>
                      <div
                        className="flex items-center gap-0.5 text-[#F59E0B] shrink-0"
                        aria-label={`${rev.stars} out of 5 stars`}
                      >
                        {Array.from({ length: rev.stars }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#3B1206] leading-relaxed break-words">
                      {isHi ? rev.commentHi : rev.commentEn}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <RevealOnScroll className="lg:col-span-5 min-w-0" delayMs={120}>
            <div className="bg-white rounded-2xl border border-[#E5A95C] shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-base sm:text-lg text-center py-3 px-4">
                {isHi
                  ? "अपना अनुभव / रिव्यू लिखें"
                  : "Share Your Experience / Review"}
              </div>

              <form onSubmit={handleAddReview} className="p-4 sm:p-5 space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isHi ? "आपका नाम *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder={isHi ? "पूरा नाम लिखें" : "Enter full name"}
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2 text-sm focus:outline-none focus:border-[#EA580C] transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isHi ? "शहर / स्थान" : "City / Location"}
                  </label>
                  <input
                    type="text"
                    value={reviewerCity}
                    onChange={(e) => setReviewerCity(e.target.value)}
                    placeholder={isHi ? "जैसे: उज्जैन / कोटा" : "e.g. Ujjain / Kota"}
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2 text-sm focus:outline-none focus:border-[#EA580C] transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isHi ? "अनुष्ठान / हवन" : "Anushthan / Havan"}
                  </label>
                  <select
                    value={reviewerPuja}
                    onChange={(e) => setReviewerPuja(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#EA580C] transition"
                  >
                    <option value="सामान्य हवन एवं पूजन (₹2450)">
                      {isHi
                        ? "सामान्य हवन एवं पूजन (₹2450)"
                        : "Samanya Havan & Puja (₹2450)"}
                    </option>
                    <option value="विशेष बगलामुखी हवन (₹5600)">
                      {isHi
                        ? "विशेष बगलामुखी हवन (₹5600)"
                        : "Vishesh Baglamukhi Havan (₹5600)"}
                    </option>
                    <option value="महाविशेष बगलामुखी अनुष्ठान (₹11500)">
                      {isHi
                        ? "महाविशेष बगलामुखी अनुष्ठान (₹11500)"
                        : "Mahavishesh Baglamukhi Anushthan (₹11500)"}
                    </option>
                    <option value="स्पेशल लाल मिर्च हवन (₹21000)">
                      {isHi
                        ? "स्पेशल लाल मिर्च हवन (₹21000)"
                        : "Special Lal Mirch Havan (₹21000)"}
                    </option>
                    <option value="36,000 महामंत्र अनुष्ठान (₹31000)">
                      {isHi
                        ? "36,000 महामंत्र अनुष्ठान (₹31000)"
                        : "36,000 Mahamantar Anushthan (₹31000)"}
                    </option>
                    <option value="1,25,000 महामंत्र अनुष्ठान (₹51000)">
                      {isHi
                        ? "1,25,000 महामंत्र अनुष्ठान (₹51000)"
                        : "1,25,000 Mahamantar Anushthan (₹51000)"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isHi ? "आपका अनुभव *" : "Your Review *"}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    placeholder={
                      isHi
                        ? "पूजा या हवन के अनुभव के बारे में लिखें..."
                        : "Write about your puja or havan experience..."
                    }
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2 text-sm focus:outline-none focus:border-[#EA580C] transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#22C55E] hover:bg-[#16A34A] active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm transition-all duration-200 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isHi
                      ? "रिव्यू जोड़ें व WhatsApp भेजें"
                      : "Post Review & Send WhatsApp"}
                  </span>
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}