"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Eye,
  Building2,
  Video,
  CheckCircle2,
  Clock,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_DATA, COMMON_INFO } from "@/data/siteData";

const INDIAN_STATES = [
  "मध्य प्रदेश (Madhya Pradesh)",
  "राजस्थान (Rajasthan)",
  "गुजरात (Gujarat)",
  "महाराष्ट्र (Maharashtra)",
  "उत्तर प्रदेश (Uttar Pradesh)",
  "दिल्ली / NCR (Delhi)",
  "हरियाणा (Haryana)",
  "छत्तीसगढ़ (Chhattisgarh)",
  "अन्य राज्य / विदेश (Other)",
];

export default function ContactPage() {
  const { lang } = useLanguage();
  const content = SITE_DATA[lang];

  const [bookingOpen, setBookingOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState(INDIAN_STATES[0]);
  const [pujaMode, setPujaMode] = useState<"nalkheda" | "online">("nalkheda");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const modeLabel =
    pujaMode === "nalkheda"
      ? lang === "hi"
        ? "नलखेड़ा मंदिर आकर (In-Person)"
        : "In-Person at Nalkheda Mandir"
      : lang === "hi"
      ? "घर से ऑनलाइन संकल्प द्वारा (Online)"
      : "Online from Home (Live Sankalp)";

  const builtMessage = [
    "|| जय माँ बगलामुखी ||",
    "नई पूजा / हवन बुकिंग एवं पूछताछ:",
    `• भक्त का नाम: ${name || "—"}`,
    `• मोबाइल नंबर: ${phone || "—"}`,
    `• गोत्र: ${gotra || "—"}`,
    `• स्थान / शहर: ${city || "—"}`,
    `• राज्य: ${stateName || "—"}`,
    `• पूजा माध्यम: ${modeLabel}`,
    `• सेवा / हवन: ${service || "—"}`,
    date ? `• संभावित तिथि: ${date}` : null,
    message ? `• विशेष संदेश: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
      builtMessage
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const waQuickHref = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
    "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#3B1206] overflow-x-hidden pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. Clean Full-Background Hero */}
        <section className="relative overflow-hidden text-white py-11 sm:py-16 px-3 sm:px-6 border-b-4 border-[#F59E0B] min-h-[340px] sm:min-h-[400px] flex items-center bg-saffron-hero">
          <img
            src="/images/dham-hero-nalkheda.jpg"
            alt={content.contactPage.heroTitle}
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
              {content.contactPage.heroTitle} • {content.panditName}
            </h1>

            <div className="anim-shimmer-wrap inline-block bg-[#EA580C]/95 border border-[#FDE68A]/80 text-white font-bold text-xs sm:text-base px-4 sm:px-5 py-1.5 rounded-full shadow-lg">
              {content.contactPage.heroBadge}
            </div>

            <p className="text-xs sm:text-base text-[#FFFBEB] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {lang === "hi"
                ? "नलखेड़ा सिद्ध पीठ आकर या घर बैठे ऑनलाइन वैदिक संकल्प द्वारा पूजा एवं हवन कराने के लिए नीचे फॉर्म भरें या सीधे संपर्क करें।"
                : "Fill out the form below or contact directly to book in-person rituals at Nalkheda or online Sankalp Puja from home."}
            </p>
          </div>
        </section>

        {/* 2. Contact Info & Enhanced Booking Form */}
        <section className="py-9 sm:py-11 px-3 sm:px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start anim-enter">
            {/* Left 5 Cols: Contact Details + Mode Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-[#E6A145] rounded-2xl overflow-hidden shadow-2xs">
                <div className="bg-[#EA580C] text-white font-heading font-bold text-lg sm:text-xl py-3 px-5 text-center">
                  {content.contactPage.leftHeading}
                </div>

                <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
                  <a
                    href={`tel:${COMMON_INFO.phone}`}
                    className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#FFF7ED] transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 fill-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9A3412] font-bold">
                        {lang === "hi" ? "मोबाइल नंबर" : "Mobile Number"}
                      </p>
                      <p className="font-extrabold text-base text-[#3B1206]">
                        {COMMON_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={waQuickHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#F0FDF4] transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5 fill-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#15803D] font-bold">
                        {content.whatsappLabel}
                      </p>
                      <p className="font-extrabold text-base text-[#3B1206]">
                        {COMMON_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${COMMON_INFO.email}`}
                    className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#FFF7ED] transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#9A3412] font-bold">Email</p>
                      <p className="font-bold text-[#3B1206] truncate">
                        {COMMON_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-2.5">
                    <div className="w-10 h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#9A3412] font-bold">
                        {lang === "hi" ? "मंदिर स्थान" : "Temple Location"}
                      </p>
                      <p className="font-bold text-[#3B1206]">
                        {content.fullLocation}
                      </p>
                      <a
                        href={COMMON_INFO.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3 py-1 rounded-md transition"
                      >
                        {content.footer.mapBtn}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual Mode Info Card (In-Person vs Online) */}
              <div className="bg-gradient-to-br from-[#FFFDF9] to-[#FFF4E0] border border-[#E6A145] rounded-2xl p-5 shadow-2xs space-y-3">
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#7C2D12] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#EA580C] anim-flame" />
                  <span>
                    {lang === "hi"
                      ? "दोनों माध्यम से अनुष्ठान सुविधा उपलब्ध"
                      : "Both In-Person & Online Ritual Options"}
                  </span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#3B1206]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>
                      <strong>
                        {lang === "hi" ? "नलखेड़ा आकर:" : "At Nalkheda:"}
                      </strong>{" "}
                      {lang === "hi"
                        ? "मंदिर परिसर में प्रत्यक्ष उपस्थित होकर हवन एवं पूजन।"
                        : "Attend and perform Havan/Puja in person at Nalkheda."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>
                      <strong>
                        {lang === "hi" ? "घर से ऑनलाइन:" : "Online from Home:"}
                      </strong>{" "}
                      {lang === "hi"
                        ? "आपके नाम व गोत्र से संकल्प लेकर वीडियो/फ़ोन द्वारा अनुष्ठान।"
                        : "Performed with your name & gotra via live video/phone Sankalp."}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right 7 Cols: Complete Sankalp Form */}
            <div className="lg:col-span-7 bg-white border border-[#E6A145] rounded-2xl overflow-hidden shadow-2xs">
              <div className="bg-[#EA580C] text-white font-heading font-bold text-lg sm:text-xl py-3 px-5 text-center">
                {content.contactPage.formHeading}
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
                {/* Puja Mode Selector (Nalkheda vs Online) */}
                <div className="space-y-1.5">
                  <label className="block font-extrabold text-[#3B1206]">
                    {lang === "hi"
                      ? "अनुष्ठान का माध्यम चुनें *"
                      : "Select Ritual Mode *"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPujaMode("nalkheda")}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                        pujaMode === "nalkheda"
                          ? "bg-[#FFF4E0] border-2 border-[#EA580C] text-[#7C2D12] shadow-2xs"
                          : "bg-white border-[#E6A145] text-[#4A1808] hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <Building2 className="w-5 h-5 text-[#EA580C] shrink-0" />
                      <div>
                        <p className="font-extrabold text-xs sm:text-sm">
                          {lang === "hi"
                            ? "नलखेड़ा मंदिर आकर"
                            : "Visit Nalkheda Mandir"}
                        </p>
                        <p className="text-[11px] text-[#9A3412]">
                          {lang === "hi"
                            ? "मंदिर में प्रत्यक्ष हवन/पूजा"
                            : "In-person ritual at temple"}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPujaMode("online")}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                        pujaMode === "online"
                          ? "bg-[#F0FDF4] border-2 border-[#16A34A] text-[#14532D] shadow-2xs"
                          : "bg-white border-[#E6A145] text-[#4A1808] hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <Video className="w-5 h-5 text-[#16A34A] shrink-0" />
                      <div>
                        <p className="font-extrabold text-xs sm:text-sm">
                          {lang === "hi"
                            ? "घर से ऑनलाइन संकल्प"
                            : "Online From Home"}
                        </p>
                        <p className="text-[11px] text-[#15803D]">
                          {lang === "hi"
                            ? "नाम व गोत्र से ऑनलाइन पूजा"
                            : "Remote Sankalp via video/call"}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Row 1: Name + Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "आपका पूरा नाम *" : "Your Full Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        lang === "hi" ? "अपना पूरा नाम लिखें" : "Enter full name"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "मोबाइल / WhatsApp *" : "Mobile / WhatsApp *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {/* Row 2: Gotra + City/Sthan + State/Rajya */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "गोत्र (Gotra) *" : "Gotra *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={gotra}
                      onChange={(e) => setGotra(e.target.value)}
                      placeholder={
                        lang === "hi" ? "जैसे: भारद्वाज, कश्यप" : "e.g. Bharadwaj"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "स्थान / शहर *" : "City / Place *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={
                        lang === "hi" ? "जैसे: इंदौर, कोटा, उज्जैन" : "e.g. Indore, Kota"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "राज्य (State) *" : "State *"}
                    </label>
                    <select
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Service + Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "सेवा / हवन का प्रकार *" : "Service / Havan *"}
                    </label>
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
                    >
                      <option value="">
                        {lang === "hi"
                          ? "-- सेवा का प्रकार चुनें --"
                          : "-- Select Service Type --"}
                      </option>
                      {content.havanSection.packages.map((p) => (
                        <option key={p.id} value={`${p.title} (${p.dakshina})`}>
                          {p.title} ({p.dakshina})
                        </option>
                      ))}
                      {content.homeServices.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#3B1206] mb-1">
                      {lang === "hi" ? "संभावित तिथि" : "Preferred Date"}
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-bold text-[#3B1206] mb-1">
                    {lang === "hi" ? "आपका संदेश / उद्देश्य" : "Your Message / Purpose"}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === "hi"
                        ? "कृपया अपनी आवश्यकता या विशेष प्रश्न लिखें..."
                        : "Write your requirement or question..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6A145] focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                {/* Live Sankalp Preview Box */}
                <div className="bg-[#FFF4E0] border border-[#E6A145] rounded-xl p-3.5">
                  <p className="text-[11px] font-extrabold text-[#9A3412] flex items-center gap-1 mb-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {lang === "hi"
                        ? "लाइव संकल्प संदेश प्रीव्यू (WhatsApp पर ऐसा जाएगा):"
                        : "Live Sankalp Message Preview:"}
                    </span>
                  </p>
                  <pre className="text-[11px] text-[#3B1206] whitespace-pre-wrap font-sans leading-relaxed">
                    {builtMessage}
                  </pre>
                </div>

                <button
                  type="submit"
                  className="anim-shimmer-wrap w-full inline-flex items-center justify-center gap-2 bg-orange-cta text-white font-bold py-3 rounded-xl shadow-md transition active:scale-95 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {lang === "hi"
                      ? "संकल्प विवरण WhatsApp पर भेजें"
                      : "Send Sankalp Details on WhatsApp"}
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Direct Help Banner */}
          <div className="max-w-7xl mx-auto mt-8 bg-white border-2 border-[#E6A145] rounded-2xl p-5 sm:p-6 text-center space-y-4 shadow-2xs">
            <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#7C2D12]">
              {content.contactPage.helpHeading}
            </h3>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${COMMON_INFO.phone}`}
                className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>{COMMON_INFO.phoneFormatted}</span>
              </a>

              <a
                href={waQuickHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{content.whatsappLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#FFF4E0] hover:bg-[#FFEDD5] text-[#7C2D12] border border-[#E6A145] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#EA580C] anim-flame" />
                <span>{content.nav.bookBtn}</span>
              </button>
            </div>

            <p className="font-heading font-bold text-sm sm:text-base text-[#C2410C]">
              {content.contactPage.bottomBlessing}
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileActionBar onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}