"use client";

import React, { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Phone, MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";

const CONTACT_PUJA_OPTIONS = [
  {
    value: "Samanya Havan Puja (₹2450)",
    hi: "सामान्य हवन एवं पूजन — ₹2450",
    en: "Samanya Havan & Puja — ₹2450",
  },
  {
    value: "Special Lal Mirch Havan (₹21000)",
    hi: "स्पेशल लाल मिर्च हवन (3 घंटा, 4 पंडित) — ₹21000",
    en: "Special Lal Mirch Havan (3 hrs, 4 Pandits) — ₹21000",
  },
  {
    value: "36000 Mahamantar Anushthan Archana Abhishek Havan (₹31000)",
    hi: "36,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (6 घंटा, 21 पंडित) — ₹31000",
    en: "36,000 Mahamantar Anushthan Archana Abhishek Havan (6 hrs, 21 Pandits) — ₹31000",
  },
  {
    value: "125000 Mahamantar Anushthan Archana Abhishek Havan (₹51000)",
    hi: "1,25,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (6 घंटा, 35 पंडित) — ₹51000",
    en: "1,25,000 Mahamantar Anushthan Archana Abhishek Havan (6 hrs, 35 Pandits) — ₹51000",
  },
  {
    value: "Maa Baglamukhi Special Havan",
    hi: "माँ बगलामुखी विशेष हवन",
    en: "Maa Baglamukhi Special Havan",
  },
  {
    value: "Online Havan Anushthan",
    hi: "ऑनलाइन हवन अनुष्ठान",
    en: "Online Havan Anushthan",
  },
  {
    value: "Shatru Badha Nivaran Anushthan",
    hi: "शत्रु बाधा निवारण अनुष्ठान",
    en: "Shatru Badha Nivaran Anushthan",
  },
  {
    value: "Legal / Court Case Victory Puja",
    hi: "न्यायालय / कोर्ट केस विजय पूजा",
    en: "Legal / Court Case Victory Puja",
  },
  {
    value: "Business & Career Siddhi Havan",
    hi: "व्यापार एवं कार्य सिद्धि हवन",
    en: "Business & Career Siddhi Havan",
  },
  {
    value: "Navagraha Shanti & Special Puja",
    hi: "नवग्रह शांति एवं विशेष पूजन",
    en: "Navagraha Shanti & Special Puja",
  },
];

export default function ContactPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [mode, setMode] = useState<"mandir" | "online">("mandir");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [gotra, setGotra] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Rajasthan");
  const [pujaType, setPujaType] = useState(CONTACT_PUJA_OPTIONS[0].value);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const stateOptions = [
    { value: "Madhya Pradesh", hi: "मध्य प्रदेश (Madhya Pradesh)", en: "Madhya Pradesh" },
    { value: "Rajasthan", hi: "राजस्थान (Rajasthan)", en: "Rajasthan" },
    { value: "Maharashtra", hi: "महाराष्ट्र (Maharashtra)", en: "Maharashtra" },
    { value: "Gujarat", hi: "गुजरात (Gujarat)", en: "Gujarat" },
    { value: "Uttar Pradesh", hi: "उत्तर प्रदेश (Uttar Pradesh)", en: "Uttar Pradesh" },
    { value: "Delhi", hi: "दिल्ली (Delhi)", en: "Delhi" },
    { value: "Other", hi: "अन्य (Other)", en: "Other" },
  ];

  const selectedStateLabel =
    stateOptions.find((s) => s.value === stateName)?.[isHi ? "hi" : "en"] || stateName;

  const selectedPujaLabel =
    CONTACT_PUJA_OPTIONS.find((p) => p.value === pujaType)?.[isHi ? "hi" : "en"] ||
    pujaType;

  const modeLabel = isHi
    ? mode === "mandir"
      ? "नलखेड़ा मंदिर आकर (प्रत्यक्ष हवन/पूजा)"
      : "घर से ऑनलाइन संकल्प (नाम व गोत्र से ऑनलाइन पूजा)"
    : mode === "mandir"
    ? "Visit Nalkheda Temple (In-person Havan / Puja)"
    : "Online Sankalp from Home (Puja by Name & Gotra)";

  const formattedWhatsAppText = isHi
    ? [
        "॥ जय माँ बगलामुखी ॥",
        "*नई पूजा / हवन बुकिंग अनुरोध*",
        "---------------------------",
        `*अनुष्ठान माध्यम:* ${modeLabel}`,
        `*पूरा नाम:* ${fullName || "-"}`,
        `*मोबाइल / WhatsApp:* ${mobile || "-"}`,
        `*गोत्र (Gotra):* ${gotra || "-"}`,
        `*स्थान / शहर:* ${city || "-"}`,
        `*राज्य (State):* ${selectedStateLabel}`,
        `*सेवा / हवन प्रकार:* ${selectedPujaLabel}`,
        `*संभावित तिथि:* ${preferredDate || "निर्धारित नहीं"}`,
        `*संदेश / उद्देश्य:* ${message || "-"}`,
      ].join("\n")
    : [
        "|| Jai Maa Baglamukhi ||",
        "*New Puja / Havan Booking Request*",
        "--------------------------------",
        `*Mode:* ${modeLabel}`,
        `*Full Name:* ${fullName || "-"}`,
        `*Mobile / WhatsApp:* ${mobile || "-"}`,
        `*Gotra:* ${gotra || "-"}`,
        `*City / Town:* ${city || "-"}`,
        `*State:* ${selectedStateLabel}`,
        `*Service / Havan Type:* ${selectedPujaLabel}`,
        `*Preferred Date:* ${preferredDate || "Not specified"}`,
        `*Message / Purpose:* ${message || "-"}`,
      ].join("\n");

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = COMMON_INFO.whatsapp || "919993438840";
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      formattedWhatsAppText
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const mapsHref =
    COMMON_INFO.mapUrl ||
    "https://maps.google.com/?q=Maa+Baglamukhi+Mandir+Nalkheda";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206]">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Info Card */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#F3C98B] shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-lg text-center py-3 px-4">
              {isHi ? "हमसे संपर्क करें" : "Contact Us"}
            </div>

            <div className="p-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 fill-white" />
                </span>
                <div>
                  <p className="text-xs text-[#9A3412] font-semibold">
                    {isHi ? "मोबाइल नंबर" : "Mobile Number"}
                  </p>
                  <a
                    href={`tel:${COMMON_INFO.phone || "9993438840"}`}
                    className="font-bold text-base text-[#3B1206] hover:text-[#EA580C]"
                  >
                    9993438840
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 fill-white" />
                </span>
                <div>
                  <p className="text-xs text-[#9A3412] font-semibold">
                    {isHi ? "WhatsApp करें" : "WhatsApp"}
                  </p>
                  <a
                    href={`https://wa.me/${COMMON_INFO.whatsapp || "919993438840"}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-base text-[#3B1206] hover:text-[#16A34A]"
                  >
                    9993438840
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#9A3412] font-semibold">Email</p>
                  <a
                    href="mailto:Sharmamurli758@Gmail.com"
                    className="font-bold text-[#3B1206] break-all hover:text-[#EA580C]"
                  >
                    Sharmamurli758@Gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="space-y-2">
                  <p className="text-xs text-[#9A3412] font-semibold">
                    {isHi ? "मंदिर स्थान" : "Temple Location"}
                  </p>
                  <p className="font-bold text-[#3B1206]">
                    {isHi
                      ? "माँ बगलामुखी मंदिर परिसर, नलखेड़ा, मध्य प्रदेश"
                      : "Maa Baglamukhi Temple Campus, Nalkheda, Madhya Pradesh"}
                  </p>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs px-3 py-1.5 rounded-lg transition"
                  >
                    Google Maps -&gt;
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#F3C98B] shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-lg text-center py-3 px-4">
              {isHi
                ? "पूजा बुकिंग / पूछताछ के लिए फॉर्म"
                : "Puja Booking / Inquiry Form"}
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="p-5 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#3B1206] mb-2">
                  {isHi ? "अनुष्ठान का माध्यम चुनें *" : "Select Anushthan Mode *"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMode("mandir")}
                    className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                      mode === "mandir"
                        ? "border-[#EA580C] bg-[#FFF8EB]"
                        : "border-[#F3C98B]/60 bg-white"
                    }`}
                  >
                    <p className="font-bold text-sm text-[#7C2D12]">
                      {isHi ? "नलखेड़ा मंदिर आकर" : "Visit Nalkheda Temple"}
                    </p>
                    <p className="text-xs text-[#9A3412]">
                      {isHi
                        ? "मंदिर में प्रत्यक्ष हवन/पूजा"
                        : "In-person Havan / Puja at temple"}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode("online")}
                    className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                      mode === "online"
                        ? "border-[#22C55E] bg-[#F0FDF4]"
                        : "border-[#F3C98B]/60 bg-white"
                    }`}
                  >
                    <p className="font-bold text-sm text-[#15803D]">
                      {isHi ? "घर से ऑनलाइन संकल्प" : "Online Sankalp from Home"}
                    </p>
                    <p className="text-xs text-[#166534]">
                      {isHi
                        ? "नाम व गोत्र से ऑनलाइन पूजा"
                        : "Online puja with your name & gotra"}
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "आपका पूरा नाम *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={
                      isHi ? "अपना पूरा नाम लिखें" : "Enter your full name"
                    }
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "मोबाइल / WhatsApp *" : "Mobile / WhatsApp *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={
                      isHi ? "10 अंकों का मोबाइल नंबर" : "10-digit mobile number"
                    }
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "गोत्र (Gotra) *" : "Gotra *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder={isHi ? "गोत्र लिखें" : "Enter gotra"}
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "स्थान / शहर *" : "City / Town *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={isHi ? "शहर का नाम" : "Enter city name"}
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "राज्य (State) *" : "State *"}
                  </label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    {stateOptions.map((st) => (
                      <option key={st.value} value={st.value}>
                        {isHi ? st.hi : st.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "सेवा / हवन का प्रकार *" : "Service / Havan Type *"}
                  </label>
                  <select
                    value={pujaType}
                    onChange={(e) => setPujaType(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    {CONTACT_PUJA_OPTIONS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {isHi ? item.hi : item.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    {isHi ? "संभावित तिथि" : "Preferred Date"}
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1206] mb-1">
                  {isHi ? "आपका संदेश / उद्देश्य" : "Message / Purpose"}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isHi
                      ? "अपनी मनोकामना या विशेष जानकारी लिखें..."
                      : "Write your request or additional details..."
                  }
                  className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm sm:text-base transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isHi
                    ? "WhatsApp पर पूजा बुकिंग भेजें"
                    : "Send Puja Booking on WhatsApp"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}