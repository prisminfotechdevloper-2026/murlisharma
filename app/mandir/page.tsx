"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Flame,
  Calendar,
  Clock,
  Sparkles,
  Waves,
  BookOpen,
  ShieldCheck,
  Phone,
  MessageCircle,
  CheckCircle2,
  Compass,
  History,
  Landmark,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const MANDIR_HIGHLIGHTS = {
  hi: [
    {
      badge: "01 • दर्शन एवं आरती समय",
      title: "प्रातः एवं संध्या दर्शन / आरती",
      desc: "प्रतिदिन प्रातः व संध्या समय दर्शन, पूजन एवं आरती की परंपरा रहती है। मंगलवार, नवरात्रि एवं विशेष पर्वों पर समय में बदलाव संभव है—कृपया जाने से पूर्व पुष्टि करें।",
      image: "/images/dham-mukhya-mandir.jpg",
      icon: Clock,
    },
    {
      badge: "02 • निर्माण एवं सिद्ध पीठ",
      title: "प्राचीन सिद्ध पीठ एवं परंपरा",
      desc: "नलखेड़ा स्थित माँ बगलामुखी धाम को अत्यंत सिद्ध शक्तिपीठ माना जाता है, जहाँ पीतांबरा स्वरूप की वैदिक व तंत्रोक्त आराधना की दीर्घ परंपरा है।",
      image: "/images/dham-stambh-aangan.jpg",
      icon: Sparkles,
    },
    {
      badge: "03 • लखुंदर नदी का महत्व",
      title: "लखुंदर नदी एवं पावन तट",
      desc: "मंदिर के समीप प्रवाहित लखुंदर नदी को श्रद्धालु अत्यंत पवित्र मानते हैं। शांत प्राकृतिक वातावरण और पावन तट इस धाम की आध्यात्मिक पहचान को और गहरा करते हैं।",
      image: "/images/dham-lakhundar-river.jpg",
      icon: Waves,
    },
    {
      badge: "04 • पौराणिक कथा एवं भाव",
      title: "पौराणिक कथा एवं स्तंभन शक्ति",
      desc: "पौराणिक मान्यता के अनुसार माँ बगलामुखी संकट, शत्रु बाधा और नकारात्मक शक्तियों के शमन तथा भक्तों की रक्षा व आत्मबल के लिए जानी जाती हैं।",
      image: "/images/dham-hero-nalkheda.jpg",
      icon: BookOpen,
    },
  ],
  en: [
    {
      badge: "01 • Darshan & Aarti",
      title: "Morning & Evening Darshan / Aarti",
      desc: "Daily morning and evening darshan and aarti traditions are observed. Timings may vary on Tuesdays, Navratri, or festivals—please confirm in advance.",
      image: "/images/dham-mukhya-mandir.jpg",
      icon: Clock,
    },
    {
      badge: "02 • Heritage & Siddha Peeth",
      title: "Sacred Siddha Peeth Tradition",
      desc: "Maa Baglamukhi Dham in Nalkheda is revered as a powerful spiritual site with a long tradition of Vedic and Tantrokta worship.",
      image: "/images/dham-stambh-aangan.jpg",
      icon: Sparkles,
    },
    {
      badge: "03 • Lakhundar River",
      title: "Lakhundar River & Sacred Banks",
      desc: "Flowing near the temple, the Lakhundar River holds deep religious significance and enriches the calm, devotional atmosphere of the region.",
      image: "/images/dham-lakhundar-river.jpg",
      icon: Waves,
    },
    {
      badge: "04 • Mythological Lore",
      title: "Pauranik Katha & Protective Grace",
      desc: "According to sacred lore, Maa Baglamukhi is invoked for protection from negativity, obstacles, and adversaries while granting inner strength.",
      image: "/images/dham-hero-nalkheda.jpg",
      icon: BookOpen,
    },
  ],
};

const DARSHAN_SCENES = {
  hi: [
    {
      title: "मुख्य मंदिर एवं दर्शन क्षेत्र",
      desc: "नलखेड़ा धाम का मुख्य मंदिर क्षेत्र जहाँ श्रद्धालु श्रद्धा, संकल्प और दर्शन के लिए आते हैं।",
      image: "/images/dham-mukhya-mandir.jpg",
    },
    {
      title: "मंदिर प्रांगण एवं पावन स्तंभ",
      desc: "श्रद्धालुओं के दर्शन, संकल्प और सकारात्मक ऊर्जा का केंद्र।",
      image: "/images/dham-stambh-aangan.jpg",
    },
    {
      title: "लखुंदर नदी का पावन दृश्य",
      desc: "नलखेड़ा क्षेत्र के समीप प्रवाहित लखुंदर नदी का प्राकृतिक व शांत परिवेश।",
      image: "/images/dham-lakhundar-river.jpg",
    },
  ],
  en: [
    {
      title: "Main Mandir & Darshan Area",
      desc: "The main temple area in Nalkheda where devotees gather for darshan, prayers, and Sankalp.",
      image: "/images/dham-mukhya-mandir.jpg",
    },
    {
      title: "Temple Courtyard & Sacred Pillar",
      desc: "A devotional space for darshan, Sankalp, and peaceful reflection.",
      image: "/images/dham-stambh-aangan.jpg",
    },
    {
      title: "Lakhundar River Scenery",
      desc: "Serene natural views along the Lakhundar River near Nalkheda.",
      image: "/images/dham-lakhundar-river.jpg",
    },
  ],
};

const DEEP_INFO = {
  hi: {
    historyTitle: "मंदिर का इतिहास एवं इसे क्यों जाना जाता है?",
    historyParagraphs: [
      "मालवा अंचल के नलखेड़ा क्षेत्र में स्थित माँ बगलामुखी धाम को देशभर के श्रद्धालुओं के बीच एक अत्यंत पावन और सिद्ध शक्तिपीठ के रूप में जाना जाता है। यहाँ की आध्यात्मिक परंपरा, शांत वातावरण और गहरी आस्था के कारण दूर-दूर से भक्त दर्शन व अनुष्ठान के लिए पहुँचते हैं।",
      "पौराणिक व लोक-विश्वास के अनुसार माँ बगलामुखी को प्रतिकूल परिस्थितियों, शत्रु बाधा, वाक् व कर्म की कठिनाइयों से रक्षा तथा भक्तों को आत्मबल व स्पष्ट निर्णय शक्ति प्रदान करने वाली देवी के रूप में पूजा जाता है।",
    ],
    whyHavanTitle: "यहाँ हवन क्यों कराया जाता है?",
    whyHavanPoints: [
      "वैदिक व तंत्रोक्त परंपरा के अनुसार हवन को शुद्ध संकल्प, मानसिक शांति और सकारात्मक वातावरण से जोड़ा जाता है।",
      "शत्रु बाधा निवारण, कोर्ट-कचहरी/कार्य सिद्धि, कर्ज व ग्रह दोष शांति तथा पारिवारिक सुख के लिए भक्त विशेष संकल्प से हवन कराते हैं।",
      "41 औषधीय जड़ी-बूटी महाविशेष हवन, विशेष हवन व सामान्य हवन के माध्यम से भक्त अपनी आवश्यकता व श्रद्धा के अनुसार अनुष्ठान चुन सकते हैं।",
    ],
    featuresTitle: "मंदिर एवं इस धाम की प्रमुख विशेषताएँ",
    featuresList: [
      "नलखेड़ा सिद्ध पीठ की दीर्घ धार्मिक व साधना परंपरा",
      "समीप प्रवाहित लखुंदर नदी का पावन व प्राकृतिक परिवेश",
      "मंगलवार, शुक्रवार, नवरात्रि व विशेष पर्वों पर विशेष श्रद्धालु उपस्थिति",
      "सरल दर्शन व्यवस्था व वैदिक विधि से अनुष्ठान मार्गदर्शन",
    ],
  },
  en: {
    historyTitle: "Temple Heritage & Why It Is Revered",
    historyParagraphs: [
      "Located in Nalkheda in the Malwa region, Maa Baglamukhi Dham is widely revered by devotees as a sacred spiritual center. Visitors from across regions come here for darshan, prayer, and traditional rituals.",
      "According to sacred belief and lore, Maa Baglamukhi is worshipped for protection from adversity, obstacles, and negativity, as well as for inner strength and clarity.",
    ],
    whyHavanTitle: "Why Havans Are Performed Here",
    whyHavanPoints: [
      "In Vedic and Tantrokta tradition, Havan is performed with pure Sankalp to cultivate peace, focus, and a positive spiritual atmosphere.",
      "Devotees book Havans with personal intentions such as relief from obstacles, career/legal harmony, debt/dosha remedies, and family peace.",
      "Options such as Samanya Havan, Vishesh Havan, and 41-herb Mahavishesh Havan allow devotees to choose according to their intention.",
    ],
    featuresTitle: "Key Features of This Sacred Dham",
    featuresList: [
      "Long-standing spiritual and devotional tradition in Nalkheda",
      "Peaceful natural surroundings near the sacred Lakhundar River",
      "Special devotional gathering on Tuesdays, Fridays, Navratri, and festivals",
      "Guidance for darshan and Vedic ritual preparation",
    ],
  },
};

const YATRA_TIPS = {
  hi: [
    "मंदिर परिसर की स्वच्छता एवं शांत वातावरण बनाए रखें।",
    "हवन या विशेष अनुष्ठान के लिए पहले से नाम, गोत्र एवं संभावित तिथि बुक करा लें।",
    "उत्सव या भीड़ के दिनों में दर्शन व हवन समय की जानकारी कॉल/WhatsApp से ले लें।",
    "संकल्प के समय शुद्ध भाव, श्रद्धा और वैदिक मर्यादा का पालन करें।",
  ],
  en: [
    "Maintain cleanliness and a calm, devotional atmosphere in the temple premises.",
    "Share your name, gotra, and preferred date in advance for Havan or special rituals.",
    "Confirm darshan and Havan timings via call or WhatsApp during festivals or peak days.",
    "Observe sincerity, devotion, and traditional discipline during Sankalp.",
  ],
};

export default function MandirPage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [activeCard, setActiveCard] = useState(0);
  const [imgErr, setImgErr] = useState<Record<string, boolean>>({});

  const highlights = MANDIR_HIGHLIGHTS[lang];
  const scenes = DARSHAN_SCENES[lang];
  const deep = DEEP_INFO[lang];
  const tips = YATRA_TIPS[lang];

  const openBooking = (srv?: string) => {
    setSelectedService(srv || "");
    setBookingOpen(true);
  };

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे नलखेड़ा मंदिर दर्शन एवं हवन समय की जानकारी चाहिए।"
  )}`;

  const handleImgError = (key: string) => {
    setImgErr((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Banner */}
        <section className="relative overflow-hidden text-white py-11 sm:py-16 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[360px] sm:min-h-[420px] flex items-center bg-saffron-hero">
          <img
            src="/images/dham-hero-nalkheda.jpg"
            alt={content.aboutSection.heading}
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
              {content.nav.mandir} • {content.temple} ({content.city})
            </h1>

            <p className="text-xs sm:text-sm font-bold text-[#FFFBEB] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>{content.fullLocation}</span>
            </p>

            <p className="text-xs sm:text-base text-[#FFFBEB] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.aboutSection.deviDescription}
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

        {/* 2. Mandir & Lakhundar Nadi Darshan Cards */}
        <section className="py-8 sm:py-10 px-3 sm:px-4 bg-[#FFF8EB] border-b border-[#F5D09A]">
          <div className="max-w-7xl mx-auto space-y-5 anim-enter">
            <h2 className="text-center font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
              ✦{" "}
              {lang === "hi"
                ? "मंदिर परिसर एवं लखुंदर नदी दर्शन झलकियाँ"
                : "Mandir Premises & Lakhundar River Views"}{" "}
              ✦
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {scenes.map((sc, idx) => {
                const key = `scene-${idx}`;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#E6A145] rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition hover:-translate-y-1"
                  >
                    <div className="aspect-[16/10] bg-[#FFF4E0] overflow-hidden">
                      {!imgErr[key] ? (
                        <img
                          src={sc.image}
                          alt={sc.title}
                          onError={() => handleImgError(key)}
                          className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-[#7C2D12]">
                          {sc.title}
                        </div>
                      )}
                    </div>
                    <div className="p-4 space-y-1">
                      <h3 className="font-heading text-base sm:text-lg font-bold text-[#7C2D12]">
                        {sc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A1808] leading-relaxed">
                        {sc.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Itihas, Havan Ka Mahatva & Mandir Visheshataayein */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 Cols: History + Why Havan */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white border border-[#E6A145] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-3">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                    {deep.historyTitle}
                  </h2>
                </div>
                {deep.historyParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-xs sm:text-sm md:text-base text-[#3B1206] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="bg-white border border-[#E6A145] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-3">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                    {deep.whyHavanTitle}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#3B1206]">
                  {deep.whyHavanPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 5 Cols: Key Features + Action Buttons */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#FFFDF9] to-[#FFF4E0] border-2 border-[#E6A145] rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-[#EA580C] shrink-0" />
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                    {deep.featuresTitle}
                  </h2>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#3B1206]">
                  {deep.featuresList.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 bg-white/90 border border-[#F3C98B] p-3 rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="anim-shimmer-wrap flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs cursor-pointer active:scale-95 transition"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{content.nav.bookBtn}</span>
                </button>
                <a
                  href={COMMON_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#FFF7ED] text-[#7C2D12] border border-[#E6A145] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps</span>
                </a>
                <Link
                  href="/puja-havan"
                  className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#FFF7ED] text-[#3B1206] border border-[#E6A145] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition"
                >
                  <Compass className="w-4 h-4 text-[#EA580C]" />
                  <span>{content.nav.pujaHavan}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Aarti/Darshan, Nirman Parampara, Lakhundar Nadi & Pauranik Katha */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A]">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="text-center">
              <p className="text-xs font-bold text-[#C2410C] tracking-wider">
                ✦ {lang === "hi" ? "धाम की विशेषताएँ एवं कथा" : "TEMPLE LORE & SCHEDULE"} ✦
              </p>
              <h2 className="font-heading text-xl sm:text-3xl font-bold text-[#7C2D12] mt-0.5">
                ✦{" "}
                {lang === "hi"
                  ? "आरती समय, निर्माण परंपरा, लखुंदर नदी एवं पौराणिक कथा"
                  : "Aarti Timings, Heritage, Lakhundar River & Lore"}{" "}
                ✦
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {highlights.map((item, idx) => {
                const IconComp = item.icon;
                const selected = activeCard === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveCard(idx)}
                    className={`text-left rounded-2xl p-5 border transition hover:-translate-y-1 cursor-pointer ${
                      selected
                        ? "bg-white border-2 border-[#EA580C] shadow-md"
                        : "bg-white/95 border-[#E6A145] hover:bg-white shadow-2xs"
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

        {/* 5. Yatra & Darshan Guidance Checklist */}
        <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8]">
          <div className="max-w-7xl mx-auto bg-white border border-[#E6A145] rounded-2xl p-5 sm:p-7 shadow-2xs space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                {lang === "hi"
                  ? "दर्शन एवं अनुष्ठान के लिए उपयोगी बातें"
                  : "Helpful Notes For Darshan & Rituals"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-[#FFFDF8] border border-[#FFF1D6] p-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#3B1206]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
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