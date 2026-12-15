"use client";

import React, { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookingModal, { HAVAN_PACKAGES } from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { Clock, Users, Sparkles, Flame } from "lucide-react";

export default function PujaHavanPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    HAVAN_PACKAGES[0].value
  );

  const openBookingWith = (serviceValue: string) => {
    setSelectedService(serviceValue);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-[#3B1206]">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-bold text-[#C2410C] tracking-wide">
            || जय माँ बगलामुखी • नलखेड़ा सिद्ध पीठ ||
          </p>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#2B0D03]">
            {isHi
              ? "वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान"
              : "Vedic Puja, Havan & Mahamantar Anushthan"}
          </h1>
          <p className="text-xs sm:text-sm text-[#7C2D12]">
            {isHi
              ? "सामान्य हवन (₹2450) से लेकर विशेष लाल मिर्च हवन व 36,000 / 1,25,000 महामंत्र अनुष्ठान तक सभी व्यवस्थाएं उपलब्ध।"
              : "From Standard Havan (₹2450) to Special Lal Mirch Havan and 36,000 / 1,25,000 Mahamantar Anushthan."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HAVAN_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl border border-[#E5A95C] shadow-sm hover:shadow-md transition p-5 sm:p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FFF2DB] text-[#B43703] px-3 py-1 rounded-full border border-[#E5A95C]/60">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{isHi ? "अनुष्ठान सेवा" : "Sacred Service"}</span>
                  </span>
                  <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#C2410C] shrink-0">
                    {pkg.fee}
                  </span>
                </div>

                <h2 className="font-heading text-lg sm:text-xl font-bold text-[#2B0D03] leading-snug">
                  {isHi ? pkg.hiTitle : pkg.enTitle}
                </h2>

                <p className="text-xs sm:text-sm text-[#5A1E08] leading-relaxed">
                  {isHi ? pkg.hiDesc : pkg.enDesc}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="bg-[#FFFBF2] border border-[#F3C98B] rounded-xl p-2.5 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#9A3412]">
                        {isHi ? "समय" : "Duration"}
                      </p>
                      <p className="font-bold text-[#3B1206]">{pkg.duration}</p>
                    </div>
                  </div>

                  <div className="bg-[#FFFBF2] border border-[#F3C98B] rounded-xl p-2.5 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#9A3412]">
                        {isHi ? "पंडित संख्या" : "Pandits"}
                      </p>
                      <p className="font-bold text-[#3B1206]">{pkg.pandits}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFF8EB] border border-[#F3C98B]/70 rounded-xl p-2.5 text-xs flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#7C2D12]">
                      {isHi ? "सामग्री / विशेषता: " : "Samagri / Details: "}
                    </span>
                    <span className="text-[#3B1206]">{pkg.samagri}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBookingWith(pkg.value)}
                className="w-full bg-gradient-to-r from-[#B43703] via-[#EA580C] to-[#C2410C] hover:opacity-95 text-white font-bold py-3 px-4 rounded-xl text-sm shadow-xs transition cursor-pointer"
              >
                {isHi ? "अभी बुक करें" : "Book Now"}
              </button>
            </div>
          ))}
        </div>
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