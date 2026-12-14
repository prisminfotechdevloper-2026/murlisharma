"use client";

import React, { useState } from "react";
import {
  Sparkles,
  UserCheck,
  Landmark,
  Flame,
  PlayCircle,
  X,
  Phone,
  MessageCircle,
  Layers,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import ReviewsSlider from "@/components/home/ReviewsSlider";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

type TabKey = "all" | "pandit" | "mandir" | "puja" | "videos";

interface PhotoCardItem {
  title: string;
  subtitle: string;
  src: string;
}

interface VideoCardItem {
  id: string;
  title: string;
  duration: string;
  desc: string;
  poster: string;
  videoSrc: string;
}

const PANDIT_PHOTOS: Record<"hi" | "en", PhotoCardItem[]> = {
  hi: [
    {
      title: "पंडित मुरली शर्मा जी • व्यक्तिगत परिचय",
      subtitle: "ज्योतिषाचार्य एवं वैदिक साधक • नलखेड़ा",
      src: "/images/gal-pandit-profile.jpg",
    },
    {
      title: "वैदिक मंत्र एवं अनुष्ठान मार्गदर्शन",
      subtitle: "श्रद्धा एवं शास्त्रीय मर्यादा के साथ सेवा",
      src: "/images/gal-pandit-vedic.jpg",
    },
  ],
  en: [
    {
      title: "Pandit Murli Sharma Ji • Profile",
      subtitle: "Astrologer & Vedic Sadhak • Nalkheda",
      src: "/images/gal-pandit-profile.jpg",
    },
    {
      title: "Vedic Chanting & Ritual Guidance",
      subtitle: "Devoted service in traditional spirit",
      src: "/images/gal-pandit-vedic.jpg",
    },
  ],
};

const MANDIR_PHOTOS: Record<"hi" | "en", PhotoCardItem[]> = {
  hi: [
    {
      title: "मुख्य मंदिर दर्शन क्षेत्र",
      subtitle: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा",
      src: "/images/dham-mukhya-mandir.jpg",
    },
    {
      title: "मंदिर प्रांगण एवं पावन स्तंभ",
      subtitle: "भक्ति, शांति और सकारात्मक ऊर्जा का केंद्र",
      src: "/images/dham-stambh-aangan.jpg",
    },
    {
      title: "लखुंदर नदी का पावन तट",
      subtitle: "नलखेड़ा क्षेत्र के समीप पवित्र नदी दृश्य",
      src: "/images/dham-lakhundar-river.jpg",
    },
  ],
  en: [
    {
      title: "Main Mandir Darshan Area",
      subtitle: "Maa Baglamukhi Siddha Peeth, Nalkheda",
      src: "/images/dham-mukhya-mandir.jpg",
    },
    {
      title: "Mandir Courtyard & Pillar",
      subtitle: "Center of devotion, peace, and positivity",
      src: "/images/dham-stambh-aangan.jpg",
    },
    {
      title: "Sacred Lakhundar River Bank",
      subtitle: "Peaceful river scenery near Nalkheda",
      src: "/images/dham-lakhundar-river.jpg",
    },
  ],
};

const PUJA_PHOTOS: Record<"hi" | "en", PhotoCardItem[]> = {
  hi: [
    {
      title: "विशेष हवन अनुष्ठान",
      subtitle: "बाधा निवारण एवं कार्य सिद्धि हेतु हवन",
      src: "/images/havan-vishesh.jpg",
    },
    {
      title: "सामान्य वैदिक हवन",
      subtitle: "सुख-शांति एवं सकारात्मक ऊर्जा के लिए",
      src: "/images/havan-samanya.jpg",
    },
    {
      title: "41 जड़ी-बूटी महाविशेष हवन",
      subtitle: "विशेष संकल्प एवं तंत्रोक्त आहुति",
      src: "/images/havan-mahavishesh.jpg",
    },
    {
      title: "पूजा एवं अभिषेक अनुष्ठान",
      subtitle: "वैदिक विधि से संपन्न धार्मिक आयोजन",
      src: "/images/gal-puja-anushthan.jpg",
    },
  ],
  en: [
    {
      title: "Vishesh Havan Ritual",
      subtitle: "For obstacle removal & task completion",
      src: "/images/havan-vishesh.jpg",
    },
    {
      title: "Samanya Vedic Havan",
      subtitle: "For peace and positive energy",
      src: "/images/havan-samanya.jpg",
    },
    {
      title: "41-Herb Mahavishesh Havan",
      subtitle: "Grand herbal offering & ritual",
      src: "/images/havan-mahavishesh.jpg",
    },
    {
      title: "Puja & Abhishek Ceremony",
      subtitle: "Conducted with authentic Vedic vidhi",
      src: "/images/gal-puja-anushthan.jpg",
    },
  ],
};

const GALLERY_VIDEOS: Record<"hi" | "en", VideoCardItem[]> = {
  hi: [
    {
      id: "v1",
      title: "वीडियो 1 • माँ बगलामुखी धाम झलक",
      duration: "01:15",
      desc: "नलखेड़ा सिद्ध पीठ परिसर एवं भक्तिमय वातावरण की झलक।",
      poster: "/images/dham-mukhya-mandir.jpg",
      videoSrc: "/videos/video-1.mp4",
    },
    {
      id: "v2",
      title: "वीडियो 2 • वैदिक हवन एवं आहुति",
      duration: "01:40",
      desc: "मंत्रोच्चार एवं शुद्ध संकल्प के साथ हवन विधि की झलक।",
      poster: "/images/havan-vishesh.jpg",
      videoSrc: "/videos/video-2.mp4",
    },
    {
      id: "v3",
      title: "वीडियो 3 • लखुंदर नदी एवं परिवेश",
      duration: "01:05",
      desc: "मंदिर के समीप प्रवाहित लखुंदर नदी का शांत दृश्य।",
      poster: "/images/dham-lakhundar-river.jpg",
      videoSrc: "/videos/video-3.mp4",
    },
    {
      id: "v4",
      title: "वीडियो 4 • पंडित जी का मार्गदर्शन",
      duration: "01:25",
      desc: "अनुष्ठान, संकल्प एवं भक्तों के मार्गदर्शन से जुड़ी झलक।",
      poster: "/images/gal-pandit-profile.jpg",
      videoSrc: "/videos/video-4.mp4",
    },
    {
      id: "v5",
      title: "वीडियो 5 • विशेष पूजा अनुष्ठान",
      duration: "01:50",
      desc: "विशेष पूजन एवं अनुष्ठान परंपरा का दृश्य।",
      poster: "/images/gal-puja-anushthan.jpg",
      videoSrc: "/videos/video-5.mp4",
    },
    {
      id: "v6",
      title: "वीडियो 6 • महाविशेष हवन तैयारी",
      duration: "01:30",
      desc: "41 औषधीय जड़ी-बूटी हवन एवं संकल्प व्यवस्था।",
      poster: "/images/havan-mahavishesh.jpg",
      videoSrc: "/videos/video-6.mp4",
    },
  ],
  en: [
    {
      id: "v1",
      title: "Video 1 • Maa Baglamukhi Dham Glimpse",
      duration: "01:15",
      desc: "Glimpse of Nalkheda Siddha Peeth and devotional ambience.",
      poster: "/images/dham-mukhya-mandir.jpg",
      videoSrc: "/videos/video-1.mp4",
    },
    {
      id: "v2",
      title: "Video 2 • Vedic Havan & Ahuti",
      duration: "01:40",
      desc: "Sacred Havan rituals performed with chanting and Sankalp.",
      poster: "/images/havan-vishesh.jpg",
      videoSrc: "/videos/video-2.mp4",
    },
    {
      id: "v3",
      title: "Video 3 • Lakhundar River Scenery",
      duration: "01:05",
      desc: "Peaceful views near the Lakhundar River.",
      poster: "/images/dham-lakhundar-river.jpg",
      videoSrc: "/videos/video-3.mp4",
    },
    {
      id: "v4",
      title: "Video 4 • Pandit Ji's Guidance",
      duration: "01:25",
      desc: "Insights into ritual selection and devotee guidance.",
      poster: "/images/gal-pandit-profile.jpg",
      videoSrc: "/videos/video-4.mp4",
    },
    {
      id: "v5",
      title: "Video 5 • Special Puja Anushthan",
      duration: "01:50",
      desc: "Highlights from sacred Puja and Anushthan sessions.",
      poster: "/images/gal-puja-anushthan.jpg",
      videoSrc: "/videos/video-5.mp4",
    },
    {
      id: "v6",
      title: "Video 6 • Mahavishesh Havan Setup",
      duration: "01:30",
      desc: "Preparation for 41-herb Mahavishesh Havan.",
      poster: "/images/havan-mahavishesh.jpg",
      videoSrc: "/videos/video-6.mp4",
    },
  ],
};

function PhotoGrid({
  items,
  prefix,
  onSelect,
}: {
  items: PhotoCardItem[];
  prefix: string;
  onSelect: (img: { src: string; title: string }) => void;
}) {
  const [errMap, setErrMap] = useState<Record<number, boolean>>({});

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((item, idx) => (
        <button
          key={`${prefix}-${idx}`}
          type="button"
          onClick={() => onSelect({ src: item.src, title: item.title })}
          className="group text-left bg-white border border-[#E6A145] hover:border-[#EA580C] rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition hover:-translate-y-1 cursor-pointer"
        >
          <div className="aspect-[16/10] bg-gradient-to-br from-[#FFF4E0] to-[#FFEDD5] overflow-hidden flex items-center justify-center">
            {!errMap[idx] ? (
              <img
                src={item.src}
                alt={item.title}
                onError={() => setErrMap((p) => ({ ...p, [idx]: true }))}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-4 text-center text-[#7C2D12] space-y-1.5">
                <Sparkles className="w-7 h-7 text-[#EA580C] anim-flame" />
                <span className="font-heading font-bold text-sm">{item.title}</span>
              </div>
            )}
          </div>
          <div className="p-4 space-y-1">
            <h3 className="font-heading text-base font-bold text-[#7C2D12] leading-snug">
              {item.title}
            </h3>
            <p className="text-xs text-[#4A1808]">{item.subtitle}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

export default function GalleryPage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(
    null
  );
  const [activeVideo, setActiveVideo] = useState<VideoCardItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const panditItems = PANDIT_PHOTOS[lang];
  const mandirItems = MANDIR_PHOTOS[lang];
  const pujaItems = PUJA_PHOTOS[lang];
  const videoItems = GALLERY_VIDEOS[lang];

  const tabs: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    {
      key: "all",
      label: lang === "hi" ? "सभी देखें (Total)" : "All Media (Total)",
      icon: Layers,
    },
    {
      key: "pandit",
      label: lang === "hi" ? "पंडित जी" : "Pandit Ji",
      icon: UserCheck,
    },
    {
      key: "mandir",
      label: lang === "hi" ? "मंदिर एवं नदी" : "Mandir & River",
      icon: Landmark,
    },
    {
      key: "puja",
      label: lang === "hi" ? "पूजा अनुष्ठान" : "Puja & Havan",
      icon: Flame,
    },
    {
      key: "videos",
      label: lang === "hi" ? "वीडियो (6)" : "Videos (6)",
      icon: PlayCircle,
    },
  ];

  const waHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  const showPandit = activeTab === "all" || activeTab === "pandit";
  const showMandir = activeTab === "all" || activeTab === "mandir";
  const showPuja = activeTab === "all" || activeTab === "puja";
  const showVideos = activeTab === "all" || activeTab === "videos";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Clean Full-Background Hero */}
        <section className="relative overflow-hidden text-white py-11 sm:py-16 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[340px] sm:min-h-[400px] flex items-center bg-saffron-hero">
          <img
            src="/images/dham-hero-nalkheda.jpg"
            alt={content.galleryPage.heroTitle}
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
              {content.galleryPage.heroTitle} • {content.subBrand}
            </h1>

            <p className="text-xs sm:text-base text-[#FFFBEB] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {content.galleryPage.heroSubline}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-xl mx-auto px-2">
              <a
                href={`tel:${COMMON_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-[#7C2D12]/95 hover:bg-[#5A1E0A] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full border border-[#FDE68A]/60 shadow-lg transition active:scale-95"
              >
                <Phone className="w-4 h-4 fill-white shrink-0" />
                <span>{COMMON_INFO.phone}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                <span>{content.whatsappLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="anim-shimmer-wrap inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#FFF7ED] text-[#C2410C] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg transition cursor-pointer active:scale-95"
              >
                <Sparkles className="w-4 h-4 shrink-0 anim-flame" />
                <span>{content.nav.bookBtn}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. Interactive Section Switcher Prototype (Total + Section-Wise) */}
        <section className="py-6 px-3 sm:px-4 bg-[#FFF8EB] border-b border-[#F5D09A]">
          <div className="max-w-7xl mx-auto space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#7C2D12]">
                ✦{" "}
                {lang === "hi"
                  ? "गैलरी व्यू मोड (पूरा पेज या सेक्शन के अनुसार देखें)"
                  : "Gallery View Mode (Total Page or Section-Wise)"}{" "}
                ✦
              </p>
              <span className="text-[11px] font-bold text-[#C2410C] bg-white border border-[#E6A145] px-3 py-0.5 rounded-full">
                {panditItems.length + mandirItems.length + pujaItems.length}{" "}
                {lang === "hi" ? "फ़ोटो" : "Photos"} • {videoItems.length}{" "}
                {lang === "hi" ? "वीडियो" : "Videos"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {tabs.map((t) => {
                const IconComp = t.icon;
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                      active
                        ? "bg-[#EA580C] text-white border-[#9A3412] shadow-sm"
                        : "bg-white text-[#3B1206] border-[#E6A145] hover:bg-[#FFF7ED]"
                    }`}
                  >
                    <IconComp className="w-4 h-4 shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Pandit Ji Personal Section */}
        {showPandit && (
          <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8] anim-enter">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="flex items-center gap-2 border-b border-[#FFEDD5] pb-2.5">
                <UserCheck className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                  {lang === "hi"
                    ? "पंडित जी • व्यक्तिगत एवं साधना झलकियाँ"
                    : "Pandit Ji • Personal & Sadhana Glimpses"}
                </h2>
              </div>
              <PhotoGrid
                items={panditItems}
                prefix="pandit"
                onSelect={setLightboxImg}
              />
            </div>
          </section>
        )}

        {/* 4. Mandir & Lakhundar Nadi Section */}
        {showMandir && (
          <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFF8EB] border-y border-[#F5D09A] anim-enter">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="flex items-center gap-2 border-b border-[#F3C98B] pb-2.5">
                <Landmark className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                  {lang === "hi"
                    ? "मंदिर परिसर एवं लखुंदर नदी दर्शन"
                    : "Mandir Premises & Lakhundar River"}
                </h2>
              </div>
              <PhotoGrid
                items={mandirItems}
                prefix="mandir"
                onSelect={setLightboxImg}
              />
            </div>
          </section>
        )}

        {/* 5. Puja & Havan Anushthan Section */}
        {showPuja && (
          <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFFDF8] anim-enter">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="flex items-center gap-2 border-b border-[#FFEDD5] pb-2.5">
                <Flame className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                  {lang === "hi"
                    ? "पूजा, हवन एवं धार्मिक अनुष्ठान"
                    : "Puja, Havan & Sacred Anushthan"}
                </h2>
              </div>
              <PhotoGrid
                items={pujaItems}
                prefix="puja"
                onSelect={setLightboxImg}
              />
            </div>
          </section>
        )}

        {/* 6. Dedicated 6-Video Showcase Section */}
        {showVideos && (
          <section className="py-9 sm:py-11 px-3 sm:px-4 bg-[#FFF8EB] border-t border-[#F5D09A] anim-enter">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3C98B] pb-2.5">
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-[#EA580C] anim-flame shrink-0" />
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12]">
                    {lang === "hi"
                      ? "भक्ति एवं अनुष्ठान वीडियो (6 झलकियाँ)"
                      : "Devotional & Ritual Videos (6 Highlights)"}
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#9A3412]">
                  {lang === "hi"
                    ? "किसी भी वीडियो कार्ड पर क्लिक करके प्रीव्यू देखें"
                    : "Click any video card to open preview"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {videoItems.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="group text-left bg-white border border-[#E6A145] hover:border-[#EA580C] rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="aspect-[16/10] relative bg-[#2E0B02] overflow-hidden flex items-center justify-center">
                      <img
                        src={vid.poster}
                        alt={vid.title}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.opacity = "0.25";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-75"
                      />
                      <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white">
                        <PlayCircle className="w-12 h-12 text-[#FDE68A] group-hover:scale-110 transition anim-float" />
                        <span className="mt-1 text-[11px] font-extrabold bg-black/65 px-2.5 py-0.5 rounded-full">
                          {vid.duration}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <h3 className="font-heading text-base font-bold text-[#7C2D12] leading-snug">
                        {vid.title}
                      </h3>
                      <p className="text-xs text-[#4A1808] leading-relaxed">
                        {vid.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. Devotees Reviews */}
        <ReviewsSlider />
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileActionBar onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />

      {/* Photo Lightbox Modal */}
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

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border-2 border-[#F59E0B] shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close Video"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              controls
              autoPlay
              poster={activeVideo.poster}
              className="w-full max-h-[65vh] bg-black"
            >
              <source src={activeVideo.videoSrc} type="video/mp4" />
            </video>
            <div className="p-4 bg-[#FFF8EB] space-y-1">
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#7C2D12]">
                {activeVideo.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A1808]">{activeVideo.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}