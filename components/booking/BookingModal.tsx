"use client";

import React, { useEffect, useState } from "react";
import { X, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  defaultService?: string;
}

export const HAVAN_PACKAGES = [
  {
    id: "samanya-havan",
    value: "Samanya Havan Puja (₹2450)",
    badgeHi: "सामान्य सेवा",
    badgeEn: "Standard Service",
    hiTitle: "सामान्य हवन एवं पूजन",
    enTitle: "Samanya Havan & Puja",
    hiDesc: "दैनिक/सामान्य वैदिक पूजन एवं हवन संकल्प।",
    enDesc: "Standard Vedic puja and havan sankalp.",
    fee: "₹2450",
    duration: "45 मिनट",
    pandits: "",
    samagri: "सामान्य पूजन एवं हवन सामग्री",
  },
  {
    id: "vishesh-havan",
    value: "Vishesh Baglamukhi Havan (₹5600)",
    badgeHi: "विशेष हवन",
    badgeEn: "Vishesh Havan",
    hiTitle: "विशेष बगलामुखी हवन एवं पूजन",
    enTitle: "Vishesh Baglamukhi Havan & Puja",
    hiDesc: "विशेष संकल्प के साथ माँ बगलामुखी वैदिक पूजन, पाठ एवं हवन।",
    enDesc: "Special sankalp Maa Baglamukhi Vedic puja, path, and havan.",
    fee: "₹5600",
    duration: "1 घंटा 15 मिनट",
    pandits: "",
    samagri: "विशेष पूजन व हवन सामग्री",
  },
  {
    id: "mahavishesh-havan",
    value: "Mahavishesh Baglamukhi Havan (₹11500)",
    badgeHi: "महाविशेष हवन",
    badgeEn: "Mahavishesh Havan",
    hiTitle: "महाविशेष बगलामुखी अनुष्ठान एवं हवन",
    enTitle: "Mahavishesh Baglamukhi Anushthan & Havan",
    hiDesc:
      "गंभीर बाधा व विशेष मनोकामना हेतु महाविशेष संकल्प, पाठ, अभिषेक एवं हवन।",
    enDesc:
      "Mahavishesh sankalp, path, abhishek, and havan for major obstacles and wishes.",
    fee: "₹11500",
    duration: "2 घंटा",
    pandits: "",
    samagri: "महाविशेष अनुष्ठान एवं हवन सामग्री",
  },
  {
    id: "sarva-badha-nivaran-havan",
    value: "Sarva Badha Nivaran Havan",
    badgeHi: "बाधा निवारण हवन",
    badgeEn: "Badha Nivaran Havan",
    hiTitle: "सर्व बाधा निवारण हवन",
    enTitle: "Sarva Badha Nivaran Havan",
    hiDesc:
      "जीवन की सभी प्रकार की बाधाओं, विघ्नों व रुकावटों की शांति हेतु विशेष वैदिक हवन।",
    enDesc:
      "Special Vedic havan for peace and relief from all types of obstacles and hurdles.",
    fee: "संपर्क करें",
    duration: "3 घंटा",
    pandits: "",
    samagri: "संपूर्ण वैदिक पूजन एवं हवन सामग्री",
  },
  {
    id: "lal-mirch-havan",
    value: "Special Lal Mirch Havan (₹21000)",
    badgeHi: "शत्रु निवारण हवन",
    badgeEn: "Shatru Nivaran Havan",
    hiTitle: "स्पेशल लाल मिर्च हवन (शत्रु निवारण हेतु)",
    enTitle: "Special Lal Mirch Havan (Shatru Nivaran)",
    hiDesc:
      "शत्रु निवारण हेतु • 51 प्रकार की औषधि, लाल मिर्च, बहेड़ा, सेमर पुष्प, पलाश पुष्प।",
    enDesc:
      "For shatru nivaran • 51 herbs, red chilli, baheda, semar flower, palash flower.",
    fee: "₹21000",
    duration: "3 घंटा",
    pandits: "4 पंडित",
    samagri: "51 औषधि, लाल मिर्च, बहेड़ा, सेमर पुष्प, पलाश पुष्प",
  },
  {
    id: "36000-mahamantar",
    value: "36000 Mahamantar Anushthan Archana Abhishek Havan (₹31000)",
    badgeHi: "महामंत्र अनुष्ठान",
    badgeEn: "Mahamantar Anushthan",
    hiTitle: "36,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन",
    enTitle: "36,000 Mahamantar Anushthan Archana Abhishek Havan",
    hiDesc: "महामंत्र जाप, अर्चन, अभिषेक एवं हवन अनुष्ठान।",
    enDesc: "Mahamantar chanting, archana, abhishek & havan anushthan.",
    fee: "₹31000",
    duration: "6 घंटा",
    pandits: "21 पंडित",
    samagri: "संपूर्ण अभिषेक, अर्चन व हवन सामग्री",
  },
  {
    id: "125000-mahamantar",
    value: "125000 Mahamantar Anushthan Archana Abhishek Havan (₹51000)",
    badgeHi: "वृहद महामंत्र अनुष्ठान",
    badgeEn: "Grand Anushthan",
    hiTitle: "1,25,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन",
    enTitle: "1,25,000 Mahamantar Anushthan Archana Abhishek Havan",
    hiDesc: "वृहद 1,25,000 महामंत्र अनुष्ठान, अर्चन, अभिषेक एवं हवन।",
    enDesc: "Grand 1,25,000 mahamantar anushthan, archana, abhishek & havan.",
    fee: "₹51000",
    duration: "6 घंटा",
    pandits: "35 पंडित",
    samagri: "वृहद अनुष्ठान, अभिषेक व हवन सामग्री",
  },
  {
    id: "shatru-badha-nivaran",
    value: "Baglamukhi Shatru Badha Nivaran Havan",
    badgeHi: "नया अनुष्ठान",
    badgeEn: "New Anushthan",
    hiTitle: "बगलामुखी शत्रु बाधा निवारण विशेष हवन",
    enTitle: "Baglamukhi Shatru Badha Nivaran Special Havan",
    hiDesc:
      "गुप्त व प्रकट शत्रु बाधा, ईर्ष्या व अनावश्यक विरोध शांति हेतु विशेष हवन।",
    enDesc:
      "Special havan for relief from hidden or open opposition, envy, and obstacles.",
    fee: "संपर्क करें",
    duration: "2.5 - 3 घंटा",
    pandits: "",
    samagri: "हल्दी, पीली सरसों, हवन एवं पूजन सामग्री",
  },
  {
    id: "court-case-vijay",
    value: "Court Case & Legal Victory Puja",
    badgeHi: "नया अनुष्ठान",
    badgeEn: "New Anushthan",
    hiTitle: "न्यायालय / कोर्ट केस विजय एवं रक्षा अनुष्ठान",
    enTitle: "Legal / Court Case Victory & Protection Puja",
    hiDesc:
      "कानूनी विवाद, कोर्ट केस व निर्णय में अनुकूलता हेतु बगलामुखी पाठ एवं हवन।",
    enDesc:
      "Baglamukhi path and havan for legal disputes, court cases, and favorable resolution.",
    fee: "संपर्क करें",
    duration: "2.5 - 3.5 घंटा",
    pandits: "",
    samagri: "पीली सामग्री, पाठ एवं हवन सामग्री",
  },
  {
    id: "vyapar-rin-mukti",
    value: "Vyapar Vriddhi & Rin Mukti Havan",
    badgeHi: "नया अनुष्ठान",
    badgeEn: "New Anushthan",
    hiTitle: "व्यापार वृद्धि, कर्ज मुक्ति एवं धन सिद्धि हवन",
    enTitle: "Business Growth, Debt Relief & Prosperity Havan",
    hiDesc:
      "व्यापार में स्थिरता, रुके कार्य पूर्णता और आर्थिक बाधा निवारण हेतु हवन।",
    enDesc:
      "Havan for business stability, completion of stalled work, and financial relief.",
    fee: "संपर्क करें",
    duration: "2 - 3 घंटा",
    pandits: "",
    samagri: "वैदिक पूजन व हवन सामग्री",
  },
  {
    id: "navagraha-rudrabhishek",
    value: "Navagraha Shanti & Rudrabhishek Puja",
    badgeHi: "नया अनुष्ठान",
    badgeEn: "New Anushthan",
    hiTitle: "नवग्रह शांति, कालसर्प दोष निवारण एवं रुद्राभिषेक",
    enTitle: "Navagraha Shanti, Kaalsarp Dosh & Rudrabhishek",
    hiDesc:
      "ग्रह दोष शांति, पारिवारिक सुख-समृद्धि व स्वास्थ्य कल्याण हेतु विशेष पूजन।",
    enDesc:
      "Special puja for planetary peace, family harmony, and health well-being.",
    fee: "संपर्क करें",
    duration: "2.5 - 4 घंटा",
    pandits: "",
    samagri: "नवग्रह, अभिषेक व वैदिक पूजन सामग्री",
  },
];

export default function BookingModal({
  isOpen,
  onClose,
  initialService,
  defaultService,
}: BookingModalProps) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const activeServiceProp = initialService || defaultService;

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [selectedService, setSelectedService] = useState(
    HAVAN_PACKAGES[0].value
  );
  const [gotra, setGotra] = useState("");
  const [preferredDate, setPreferredDate] = useState("");

  useEffect(() => {
    if (!activeServiceProp) return;

    const matched = HAVAN_PACKAGES.find(
      (item) =>
        item.value.toLowerCase() === activeServiceProp.toLowerCase() ||
        item.hiTitle === activeServiceProp ||
        item.enTitle.toLowerCase() === activeServiceProp.toLowerCase()
    );

    if (matched) {
      setSelectedService(matched.value);
    } else {
      setSelectedService(activeServiceProp);
    }
  }, [activeServiceProp, isOpen]);

  if (!isOpen) return null;

  const customServiceNotInList = !HAVAN_PACKAGES.some(
    (item) => item.value === selectedService
  );

  const selectedPkg = HAVAN_PACKAGES.find(
    (item) => item.value === selectedService
  );

  const displayServiceLabel = selectedPkg
    ? `${isHi ? selectedPkg.hiTitle : selectedPkg.enTitle} (${selectedPkg.fee})`
    : selectedService;

  const whatsappMessage = isHi
    ? [
        "|| जय माँ बगलामुखी ||",
        "नई हवन / अनुष्ठान बुकिंग अनुरोध:",
        `• भक्त का नाम: ${fullName || "—"}`,
        `• मोबाइल नंबर: ${mobile || "—"}`,
        `• अनुष्ठान / हवन: ${displayServiceLabel}`,
        selectedPkg ? `• समय: ${selectedPkg.duration}` : "",
        selectedPkg && selectedPkg.pandits
          ? `• पंडित संख्या: ${selectedPkg.pandits}`
          : "",
        `• गोत्र: ${gotra || "—"}`,
        `• संभावित तिथि: ${preferredDate || "—"}`,
      ]
        .filter(Boolean)
        .join("\n")
    : [
        "|| Jai Maa Baglamukhi ||",
        "New Havan / Anushthan Booking Request:",
        `• Devotee Name: ${fullName || "—"}`,
        `• Mobile Number: ${mobile || "—"}`,
        `• Havan / Service: ${displayServiceLabel}`,
        selectedPkg ? `• Duration: ${selectedPkg.duration}` : "",
        selectedPkg && selectedPkg.pandits
          ? `• Pandits: ${selectedPkg.pandits}`
          : "",
        `• Gotra: ${gotra || "—"}`,
        `• Preferred Date: ${preferredDate || "—"}`,
      ]
        .filter(Boolean)
        .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = COMMON_INFO.whatsapp || "919993438840";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FFFBF2] border-2 border-[#E5A95C] rounded-2xl shadow-2xl p-5 sm:p-6 text-[#3B1206] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg text-[#7C2D12] hover:bg-[#FFF0D6] flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-bold text-[#C2410C] tracking-wide">
          || जय माँ बगलामुखी ||
        </p>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#2B0D03] mt-0.5 mb-4">
          {isHi ? "हवन / अनुष्ठान बुकिंग" : "Havan / Anushthan Booking"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div>
            <label className="block font-bold text-xs sm:text-sm text-[#3B1206] mb-1">
              {isHi ? "पूरा नाम *" : "Full Name *"}
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={isHi ? "अपना नाम लिखें" : "Enter your name"}
              className="w-full rounded-xl border border-[#E5A95C] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div>
            <label className="block font-bold text-xs sm:text-sm text-[#3B1206] mb-1">
              {isHi ? "मोबाइल / WhatsApp *" : "Mobile / WhatsApp *"}
            </label>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="98XXXXXXXX"
              className="w-full rounded-xl border border-[#E5A95C] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div>
            <label className="block font-bold text-xs sm:text-sm text-[#3B1206] mb-1">
              {isHi ? "हवन / सेवा चुनें *" : "Select Havan / Service *"}
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full rounded-xl border border-[#E5A95C] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3B1206] focus:outline-none focus:border-[#EA580C]"
            >
              {customServiceNotInList && (
                <option value={selectedService}>{selectedService}</option>
              )}
              {HAVAN_PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.value}>
                  {`${isHi ? pkg.hiTitle : pkg.enTitle} — ${pkg.fee}`}
                </option>
              ))}
            </select>
            {selectedPkg && (
              <p className="text-xs text-[#9A3412] mt-1.5 font-medium">
                {isHi
                  ? `शुल्क: ${selectedPkg.fee} • समय: ${selectedPkg.duration}${
                      selectedPkg.pandits
                        ? ` • पंडित संख्या: ${selectedPkg.pandits}`
                        : ""
                    }`
                  : `Fee: ${selectedPkg.fee} • Duration: ${selectedPkg.duration}${
                      selectedPkg.pandits
                        ? ` • Pandits: ${selectedPkg.pandits}`
                        : ""
                    }`}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-xs sm:text-sm text-[#3B1206] mb-1">
                {isHi ? "गोत्र" : "Gotra"}
              </label>
              <input
                type="text"
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
                placeholder={isHi ? "जैसे: भारद्वाज" : "e.g. Bharadwaj"}
                className="w-full rounded-xl border border-[#E5A95C] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
              />
            </div>

            <div>
              <label className="block font-bold text-xs sm:text-sm text-[#3B1206] mb-1">
                {isHi ? "संभावित तिथि" : "Preferred Date"}
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-[#E5A95C] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          <div className="bg-[#FFF2DB] border border-[#E5A95C]/70 rounded-xl p-3 text-xs text-[#5A1E08] whitespace-pre-line">
            <p className="font-bold text-[#B43703] mb-1">
              {isHi
                ? "◎ लाइव संकल्प संदेश प्रीव्यू:"
                : "◎ Live Sankalp Message Preview:"}
            </p>
            {whatsappMessage}
          </div>

          <button
            type="submit"
            style={{
              background:
                "linear-gradient(90deg, #D97706 0%, #EA580C 55%, #C2410C 100%)",
            }}
            className="w-full hover:brightness-105 text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>
              {isHi
                ? "WhatsApp पर बुकिंग भेजें →"
                : "Send Booking on WhatsApp →"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}