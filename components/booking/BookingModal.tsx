"use client";

import React, { useState, useEffect } from "react";
import { X, Send, Eye } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export default function BookingModal({
  isOpen,
  initialService = "",
  onClose,
}: BookingModalProps) {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState(
    initialService || "सामान्य हवन (Samanya Havan) - ₹2,850"
  );

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const builtMessage = [
    "|| जय माँ बगलामुखी ||",
    "नई हवन / अनुष्ठान बुकिंग अनुरोध:",
    `• भक्त का नाम: ${name || "—"}`,
    `• मोबाइल नंबर: ${phone || "—"}`,
    gotra ? `• गोत्र: ${gotra}` : null,
    `• अनुष्ठान / हवन: ${service}`,
    date ? `• संभावित तिथि: ${date}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${COMMON_INFO.whatsapp}?text=${encodeURIComponent(
      builtMessage
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#FFFDF9] border-2 border-[#D4A359] rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative my-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#FFF4E0] text-[#5A1405] cursor-pointer"
          aria-label="Close Booking Form"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-bold text-[#C2410C]">|| जय माँ बगलामुखी ||</p>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7C2D12] mt-0.5">
          {lang === "hi" ? "हवन / अनुष्ठान बुकिंग" : "Book Havan / Anushthan"}
        </h3>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#3B1206] mb-1">
                {lang === "hi" ? "पूरा नाम *" : "Full Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "hi" ? "अपना नाम लिखें" : "Enter your name"}
                className="w-full px-3 py-2 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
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
                className="w-full px-3 py-2 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#3B1206] mb-1">
              {lang === "hi" ? "हवन / सेवा चुनें" : "Select Havan / Service"}
            </label>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#3B1206] mb-1">
                {lang === "hi" ? "गोत्र" : "Gotra"}
              </label>
              <input
                type="text"
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
                placeholder={lang === "hi" ? "जैसे: भारद्वाज" : "e.g. Bharadwaj"}
                className="w-full px-3 py-2 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#3B1206] mb-1">
                {lang === "hi" ? "संभावित तिथि" : "Preferred Date"}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E6A145] bg-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          {/* Live Sankalp Preview */}
          <div className="bg-[#FFF4E0] border border-[#E6A145] rounded-xl p-3">
            <p className="text-[11px] font-extrabold text-[#9A3412] flex items-center gap-1 mb-1">
              <Eye className="w-3.5 h-3.5" />
              <span>
                {lang === "hi" ? "लाइव संकल्प संदेश प्रीव्यू:" : "Live Sankalp Preview:"}
              </span>
            </p>
            <pre className="text-[11px] text-[#3B1206] whitespace-pre-wrap font-sans leading-relaxed">
              {builtMessage}
            </pre>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-orange-cta text-white font-bold py-3 rounded-xl shadow-md transition active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>
              {lang === "hi"
                ? "WhatsApp पर बुकिंग भेजें"
                : "Send Booking on WhatsApp"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}