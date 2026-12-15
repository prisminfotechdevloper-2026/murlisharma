"use client";

import React, { useState } from "react";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import { Phone, MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { COMMON_INFO } from "@/data/siteData";

export default function ContactPage() {
  const [mode, setMode] = useState<"mandir" | "online">("mandir");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [gotra, setGotra] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("राजस्थान (Rajasthan)");
  const [pujaType, setPujaType] = useState("ऑनलाइन हवन अनुष्ठान");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const modeLabel =
    mode === "mandir"
      ? "नलखेड़ा मंदिर आकर (प्रत्यक्ष हवन/पूजा)"
      : "घर से ऑनलाइन संकल्प (नाम व गोत्र से ऑनलाइन पूजा)";

  const formattedWhatsAppText = [
    "॥ जय माँ बगलामुखी ॥",
    "*नई पूजा / हवन बुकिंग अनुरोध*",
    "---------------------------",
    `*अनुष्ठान माध्यम:* ${modeLabel}`,
    `*पूरा नाम:* ${fullName || "-"}`,
    `*मोबाइल / WhatsApp:* ${mobile || "-"}`,
    `*गोत्र (Gotra):* ${gotra || "-"}`,
    `*स्थान / शहर:* ${city || "-"}`,
    `*राज्य (State):* ${stateName || "-"}`,
    `*सेवा / हवन प्रकार:* ${pujaType || "-"}`,
    `*संभावित तिथि:* ${preferredDate || "निर्धारित नहीं"}`,
    `*संदेश / उद्देश्य:* ${message || "-"}`,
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

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/pandit-ji", label: "Pandit ji" },
    { href: "/mandir", label: "Mandir" },
    { href: "/puja-havan", label: "Puja Havan" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206]">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Info Card */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#F3C98B] shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-lg text-center py-3 px-4">
              हमसे संपर्क करें
            </div>

            <div className="p-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 fill-white" />
                </span>
                <div>
                  <p className="text-xs text-[#9A3412] font-semibold">मोबाइल नंबर</p>
                  <a
                    href={`tel:${COMMON_INFO.phone}`}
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
                  <p className="text-xs text-[#9A3412] font-semibold">WhatsApp करें</p>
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
                  <p className="text-xs text-[#9A3412] font-semibold">मंदिर स्थान</p>
                  <p className="font-bold text-[#3B1206]">
                    माँ बगलामुखी मंदिर परिसर, नलखेड़ा, मध्य प्रदेश
                  </p>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs px-3 py-1.5 rounded-lg transition"
                  >
                    Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#F3C98B] shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] text-white font-heading font-bold text-lg text-center py-3 px-4">
              पूजा बुकिंग / पूछताछ के लिए फॉर्म
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="p-5 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#3B1206] mb-2">
                  अनुष्ठान का माध्यम चुनें *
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
                      नलखेड़ा मंदिर आकर
                    </p>
                    <p className="text-xs text-[#9A3412]">
                      मंदिर में प्रत्यक्ष हवन/पूजा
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
                      घर से ऑनलाइन संकल्प
                    </p>
                    <p className="text-xs text-[#166534]">
                      नाम व गोत्र से ऑनलाइन पूजा
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    आपका पूरा नाम *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="अपना पूरा नाम लिखें"
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    मोबाइल / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10 अंकों का मोबाइल नंबर"
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    गोत्र (Gotra) *
                  </label>
                  <input
                    type="text"
                    required
                    value={gotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder="गोत्र लिखें"
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    स्थान / शहर *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="शहर का नाम"
                    className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    राज्य (State) *
                  </label>
                  <select
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    <option>मध्य प्रदेश (Madhya Pradesh)</option>
                    <option>राजस्थान (Rajasthan)</option>
                    <option>महाराष्ट्र (Maharashtra)</option>
                    <option>गुजरात (Gujarat)</option>
                    <option>उत्तर प्रदेश (Uttar Pradesh)</option>
                    <option>दिल्ली (Delhi)</option>
                    <option>अन्य (Other)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    सेवा / हवन का प्रकार *
                  </label>
                  <select
                    value={pujaType}
                    onChange={(e) => setPujaType(e.target.value)}
                    className="w-full rounded-xl border border-[#F3C98B] px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    <option>माँ बगलामुखी विशेष हवन</option>
                    <option>ऑनलाइन हवन अनुष्ठान</option>
                    <option>शत्रु बाधा निवारण अनुष्ठान</option>
                    <option>न्यायालय / कोर्ट केस विजय पूजा</option>
                    <option>व्यापार एवं कार्य सिद्धि हवन</option>
                    <option>नवग्रह शांति एवं विशेष पूजन</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B1206] mb-1">
                    संभावित तिथि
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
                  आपका संदेश / उद्देश्य
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="अपनी मनोकामना या विशेष जानकारी लिखें..."
                  className="w-full rounded-xl border border-[#F3C98B] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
                />
              </div>

              <div className="bg-[#FFF8EB] border border-[#F3C98B] rounded-xl p-3.5 text-xs text-[#7C2D12] whitespace-pre-line">
                <p className="font-bold mb-1 text-[#B43703]">
                  ● लाइव संकल्प संदेश प्रीव्यू (WhatsApp पर ऐसा जाएगा):
                </p>
                {formattedWhatsAppText}
              </div>

              <button
                type="submit"
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm sm:text-base transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>WhatsApp पर पूजा बुकिंग भेजें</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <footer className="mt-12 bg-gradient-to-br from-[#B43703] via-[#EA580C] to-[#9A3412] text-white border-t-4 border-[#F59E0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/brand-logo.png"
                alt="पंडित मुरली शर्मा जी"
                className="w-12 h-12 rounded-full object-cover bg-[#FFF8EB] p-0.5 border-2 border-[#FDE68A] shadow-md shrink-0"
              />
              <div>
                <h3 className="font-heading text-xl font-bold text-white leading-tight">
                  पंडित मुरली शर्मा जी
                </h3>
                <p className="text-xs sm:text-sm text-[#FEF3C7] font-medium">
                  माँ बगलामुखी हवन पूजा, नलखेड़ा
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${COMMON_INFO.phone}`}
                className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#C2410C] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
              >
                <Phone className="w-3.5 h-3.5 fill-[#EA580C] text-[#EA580C]" />
                <span>कॉल करें</span>
              </a>

              <a
                href={`https://wa.me/${COMMON_INFO.whatsapp || "919993438840"}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp</span>
              </a>

              <a
                href="mailto:Sharmamurli758@Gmail.com"
                className="inline-flex items-center gap-1.5 bg-[#FFF8EB] hover:bg-white text-[#D97706] font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm shadow-xs transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Email</span>
              </a>
            </div>

            <div className="bg-[#7C2D12]/65 border border-[#FDE68A]/35 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-[#FFFBEB]">
                <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0" />
                <span>माँ बगलामुखी मंदिर परिसर, नलखेड़ा, मध्य प्रदेश</span>
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="bg-[#EA580C] hover:bg-[#C2410C] border border-[#FDE68A]/40 text-white font-bold px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition shrink-0"
              >
                Google Maps →
              </a>
            </div>
          </div>

          <div className="md:pl-8 space-y-3">
            <h4 className="font-heading text-lg font-bold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-[#FFFBEB] hover:text-[#FDE68A] transition font-medium"
                  >
                    <span className="text-[#FDE68A] text-xs">✦</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:text-right">
            <h4 className="font-heading text-lg font-bold text-white">
              Follow Us
            </h4>
            <div className="flex md:justify-end items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-[#1877F2] hover:opacity-90 text-white font-bold flex items-center justify-center shadow-md transition"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white font-bold flex items-center justify-center shadow-md transition"
              >
                ◎
              </a>
            </div>

            <div className="pt-2">
              <p className="font-heading text-lg font-bold text-[#FDE68A]">
                || जय माँ बगलामुखी ||
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#451404] text-center py-3.5 px-4 text-xs sm:text-sm text-[#FFFBEB]/95 border-t border-[#FDE68A]/20">
          <p>
            © 2026 Pandit Murli Sharma Ji. All Rights Reserved. | Designed with
            devotion ♥
          </p>
          <p className="text-xs text-[#FDE68A] mt-0.5">
            Design &amp; Developed by{" "}
            <span className="underline font-semibold">
              Prism Infotech Solution
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}