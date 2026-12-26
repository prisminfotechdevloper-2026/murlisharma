"use client";

import { useEffect, useState } from "react";
import HeroMobile from "@/components/home/HeroMobile";
import HeroDesktop from "@/components/home/HeroDesktop";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SLIDE_COUNT = 3;
const SLIDE_INTERVAL_MS = 4500;

export default function HeroSection() {
  const { lang } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  const waHref = buildWhatsAppUrl(
    lang === "hi"
      ? "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के लिए संपर्क करना है।"
      : "Jai Maa Baglamukhi! I would like to inquire about Puja / Havan booking."
  );

  return (
    <section className="relative w-full overflow-hidden bg-surface-warm">
      <HeroMobile waHref={waHref} activeSlide={activeSlide} />
      <HeroDesktop waHref={waHref} activeSlide={activeSlide} />
    </section>
  );
}
