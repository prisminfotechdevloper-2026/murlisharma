"use client";

import React, { useEffect, useRef, useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { Star, MessageSquareQuote, ShieldCheck, Send, Sparkles } from "lucide-react";
import { COMMON_INFO } from "@/data/siteData";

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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transform transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const SCREENSHOT_EXPERIENCES = [
  {
    id: "proof-1",
    tagHi: "WhatsApp संकल्प एवं वीडियो प्रमाण",
    tagEn: "WhatsApp Sankalp & Video Proof",
    devoteeHi: "राजेश शर्मा • इंदौर",
    devoteeEn: "Rajesh Sharma • Indore",
    serviceHi: "माँ बगलामुखी विशेष हवन",
    serviceEn: "Maa Baglamukhi Special Havan",
    summaryHi:
      "घर से ऑनलाइन संकल्प लिया था, समय पर हवन व संकल्प का वीडियो और फोटो प्राप्त हुए। कार्य में सकारात्मक प्रगति मिली।",
    summaryEn:
      "Booked online sankalp from home and received timely havan & sankalp photos and videos with positive progress.",
    rating: "5.0 ★",
  },
  {
    id: "proof-2",
    tagHi: "मंदिर दर्शन एवं प्रत्यक्ष हवन",
    tagEn: "Mandir Darshan & Havan",
    devoteeHi: "अमित पाटीदार • कोटा",
    devoteeEn: "Amit Patidar • Kota",
    serviceHi: "स्पेशल लाल मिर्च हवन (4 पंडित)",
    serviceEn: "Special Lal Mirch Havan (4 Pandits)",
    summaryHi:
      "नलखेड़ा मंदिर में विधि-विधान से हवन संपन्न हुआ। पंडित जी व सभी विद्वान आचार्यों द्वारा पूर्ण मार्गदर्शन मिला।",
    summaryEn:
      "Havan was performed with full Vedic rituals at Nalkheda temple with clear guidance from Pandit Ji and acharyas.",
    rating: "5.0 ★",
  },
  {
    id: "proof-3",
    tagHi: "महामंत्र अनुष्ठान अनुभव",
    tagEn: "Mahamantar Anushthan Feedback",
    devoteeHi: "विकास गुप्ता • जयपुर",
    devoteeEn: "Vikas Gupta • Jaipur",
    serviceHi: "36,000 महामंत्र अनुष्ठान",
    serviceEn: "36,000 Mahamantar Anushthan",
    summaryHi:
      "अनुष्ठान के प्रत्येक चरण की जानकारी समय पर मिली और परिवार में शांति व आत्मविश्वास का अनुभव हुआ।",
    summaryEn:
      "Received timely updates at every step of the anushthan along with peace and confidence at home.",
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
];

export default function AnubhavPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerCity, setReviewerCity] = useState("");
  const [reviewerPuja, setReviewerPuja] = useState("सामान्य हवन एवं पूजन (₹2450)");
  const [reviewerComment, setReviewerComment] = useState("");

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

    const phone = COMMON_INFO.whatsapp || "919993438840";
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setReviewerName("");
    setReviewerCity("");
    setReviewerComment("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206]">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Hero Header */}
        <section className="text-center max-w-3xl mx-auto space-y-2.5 animate-fade-in">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C2410C] bg-[#FFF2DB] border border-[#E5A95C]/70 px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isHi
                ? "|| जय माँ बगलामुखी • नलखेड़ा धाम ||"
                : "|| Jai Maa Baglamukhi • Nalkheda Dham ||"}
            </span>
          </p>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#2B0D03] tracking-tight">
            {isHi ? "भक्तों के अनुभव एवं समीक्षाएं" : "Devotee Experiences & Reviews"}
          </h1>
          <p className="text-xs sm:text-sm text-[#7C2D12] leading-relaxed">
            {isHi
              ? "संकल्प, हवन व महामंत्र अनुष्ठान के अनुभव विवरण और श्रद्धालुओं के वास्तविक रिव्यू।"
              : "Experience highlights from sankalp, havan, and mahamantar anushthan along with devotee reviews."}
          </p>
        </section>

        {/* Screenshot / Proof Style Experience Cards */}
        <section className="space-y-4">
          <RevealOnScroll>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#EA580C]" />
              <span>
                {isHi
                  ? "अनुभव प्रमाण / स्क्रीनशॉट विवरण"
                  : "Experience Proof / Screenshot Cards"}
              </span>
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCREENSHOT_EXPERIENCES.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 90}>
                <article className="h-full bg-white rounded-2xl border-2 border-[#E5A95C] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold">
                      <span>{isHi ? item.tagHi : item.tagEn}</span>
                      <span className="shrink-0 bg-white/15 px-2 py-0.5 rounded-full">
                        {item.rating}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="bg-[#FFF8EB] border border-dashed border-[#E5A95C] rounded-xl p-3.5 space-y-1.5">
                        <p className="text-xs font-bold text-[#B43703]">
                          {isHi ? item.serviceHi : item.serviceEn}
                        </p>
                        <p className="text-xs sm:text-sm text-[#3B1206] leading-relaxed">
                          “{isHi ? item.summaryHi : item.summaryEn}”
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 text-xs font-bold text-[#7C2D12]">
                    {isHi ? item.devoteeHi : item.devoteeEn}
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* Reviews Grid + Add Review Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-4">
            <RevealOnScroll>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] flex items-center gap-2">
                <MessageSquareQuote className="w-6 h-6 text-[#EA580C]" />
                <span>{isHi ? "श्रद्धालुओं के रिव्यू" : "Devotee Reviews"}</span>
              </h2>
            </RevealOnScroll>

            <div className="space-y-4">
              {reviews.map((rev, idx) => (
                <RevealOnScroll key={`${rev.nameEn}-${idx}`} delayMs={idx * 70}>
                  <div className="bg-white rounded-2xl border border-[#F3C98B] p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-[#E5A95C] transition-all duration-300 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-sm sm:text-base text-[#2B0D03]">
                          {isHi ? rev.nameHi : rev.nameEn}{" "}
                          <span className="text-xs font-medium text-[#9A3412]">
                            ({isHi ? rev.cityHi : rev.cityEn})
                          </span>
                        </p>
                        <p className="text-xs text-[#C2410C] font-semibold">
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

                    <p className="text-xs sm:text-sm text-[#3B1206] leading-relaxed">
                      {isHi ? rev.commentHi : rev.commentEn}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <RevealOnScroll className="lg:col-span-5" delayMs={120}>
            <div className="bg-white rounded-2xl border border-[#E5A95C] shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
              <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-base sm:text-lg text-center py-3 px-4">
                {isHi
                  ? "अपना अनुभव / रिव्यू लिखें"
                  : "Share Your Experience / Review"}
              </div>

              <form onSubmit={handleAddReview} className="p-5 space-y-3.5 text-sm">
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
    </div>
  );
}