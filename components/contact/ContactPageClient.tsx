"use client";

import { Suspense } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_CONTENT } from "@/data/contactContent";
import { COMMON_INFO } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppBookingForm from "@/components/contact/WhatsAppBookingForm";
import TravelGuideSection from "@/components/contact/TravelGuideSection";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";
import { InstagramGlyph } from "@/components/shared/InstagramGlyph";

export default function ContactPageClient() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const content = CONTACT_CONTENT[lang];

  const directWaUrl = buildWhatsAppUrl(
    isHi
      ? "जय माँ बगलामुखी! मुझे पूजा / हवन बुकिंग के संबंध में संपर्क करना है।"
      : "Jai Maa Baglamukhi! I would like to inquire about Puja / Havan booking."
  );

  return (
    <div className="w-full">
      {/* Top Sacred Maroon Editorial Banner */}
      <section className="relative w-full bg-gradient-to-br from-[#5A0404] via-brand to-[#440303] text-white pt-8 sm:pt-10 pb-14 sm:pb-16 overflow-hidden">
        <Image
          src="/images/hero-temple-bg.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.08] mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[360px] h-[360px] rounded-full bg-gold/15 blur-3xl anim-ember-glow"
        />

        <div className="relative z-10 site-container space-y-5">
          <div className="max-w-3xl space-y-2 text-left anim-stage-reveal">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-light">
              <span>ॐ</span>
              <span>{content.eyebrow}</span>
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-tight">
              {content.heading}
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {content.subHeading}
            </p>
          </div>

          {/* 4 Instant Contact Pills — Clean 2x2 Grid on Mobile, Flex Row on Tablet+ */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
            <a
              href={`tel:+91${COMMON_INFO.phone}`}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white text-brand hover:bg-surface-warm font-bold text-[11.5px] sm:text-sm px-3 sm:px-5 py-2.5 shadow-md transition-[transform,background-color] active:scale-95 whitespace-nowrap min-w-0"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-saffron shrink-0" />
              <span className="truncate">{COMMON_INFO.phoneFormatted}</span>
            </a>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-bold text-[11.5px] sm:text-sm px-3 sm:px-5 py-2.5 border border-white/40 shadow-[0_8px_22px_rgba(18,140,126,0.38),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-[transform,filter] hover:brightness-105 active:scale-95 whitespace-nowrap min-w-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 nav-cta-sweep-hover"
              />
              <WhatsAppBrandGlyph className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="relative z-10 truncate">{content.quickWaLabel}</span>
            </a>

            <a
              href={COMMON_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white/15 hover:bg-white/25 text-gold-light border border-gold/55 font-bold text-[11px] sm:text-sm px-3 sm:px-5 py-2.5 transition-colors whitespace-nowrap min-w-0"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">{content.quickMapLabel}</span>
            </a>

            <a
              href={COMMON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/35 font-bold text-[11px] sm:text-sm px-3 sm:px-4 py-2.5 transition-colors whitespace-nowrap min-w-0"
            >
              <InstagramGlyph className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-light shrink-0" />
              <span className="truncate">{COMMON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Sweeping Gold-Trimmed Curve */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 block"
          >
            <path d="M0 10 Q720 56 1440 10 L1440 48 L0 48 Z" fill="#FDF1E3" />
            <path
              d="M0 10 Q720 56 1440 10"
              stroke="#E2A23B"
              strokeWidth="4"
              fill="none"
            />
          </svg>
        </div>
      </section>

      {/* Main Contact Form & Mandir Direct Info Band */}
      <section className="w-full bg-surface-warm pt-4 pb-10 sm:pb-12">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 cols: Direct WhatsApp Redirect Booking Form */}
          <div className="lg:col-span-7 anim-stage-reveal">
            <Suspense
              fallback={
                <div className="rounded-3xl bg-white border border-border-warm p-8 text-sm text-ink-muted">
                  Loading form...
                </div>
              }
            >
              <WhatsAppBookingForm key={lang} content={content} lang={lang} />
            </Suspense>
          </div>

          {/* Right 5 cols: Direct Mandir Desk Card & Live Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white/95 border border-border-warm p-6 sm:p-7 shadow-md space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-saffron">
                  {isHi ? "सीधा संपर्क केंद्र" : "Mandir Contact Desk"}
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-brand">
                  {isHi
                    ? "पंडित मुरली मनोहर शर्मा जी"
                    : "Pandit Murli Manohar Sharma Ji"}
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted">
                  {isHi
                    ? "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (म.प्र.)"
                    : "Maa Baglamukhi Siddha Peeth, Nalkheda (M.P.)"}
                </p>
              </div>

              <ul className="divide-y divide-border-subtle text-sm">
                <li className="py-3 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] font-bold text-ink-muted uppercase">
                      {content.quickCallLabel}
                    </span>
                    <a
                      href={`tel:+91${COMMON_INFO.phone}`}
                      className="font-extrabold text-brand hover:text-saffron transition-colors"
                    >
                      {COMMON_INFO.phoneFormatted}
                    </a>
                  </div>
                </li>

                <li className="py-3 flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] font-bold text-ink-muted uppercase">
                      Email
                    </span>
                    <a
                      href={`mailto:${COMMON_INFO.email}`}
                      className="font-bold text-ink hover:text-brand break-all transition-colors"
                    >
                      {COMMON_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="py-3 flex items-start gap-3">
                  <InstagramGlyph className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] font-bold text-ink-muted uppercase">
                      Instagram
                    </span>
                    <a
                      href={COMMON_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-brand hover:text-saffron transition-colors"
                    >
                      <span>{COMMON_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </li>

                <li className="py-3 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <span className="block text-[11px] font-bold text-ink-muted uppercase">
                      {isHi ? "मंदिर पता" : "Temple Address"}
                    </span>
                    <p className="text-ink/90 leading-snug font-medium">
                      {isHi
                        ? "माँ बगलामुखी मंदिर परिसर, लखुन्दर नदी तट, नलखेड़ा, जिला आगर मालवा (मध्य प्रदेश) 465445"
                        : "Maa Baglamukhi Mandir Campus, Lakhundar River Bank, Nalkheda, Dist. Agar Malwa (M.P.) 465445"}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="rounded-2xl bg-surface-soft border border-gold/50 p-4 space-y-1.5">
                <p className="font-heading text-sm font-extrabold text-brand">
                  {isHi
                    ? "ऑनलाइन हवन व संकल्प सुविधा"
                    : "Live Online Havan & Sankalp"}
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {isHi
                    ? "यदि आप नलखेड़ा नहीं आ सकते तो नाम-गोत्र के साथ लाइव वीडियो कॉल के माध्यम से भी अनुष्ठान संपन्न कराया जाता है।"
                    : "Cannot travel to Nalkheda? Participate remotely via live video call Sankalp with Vedic priests."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive How-to-Reach Nalkheda Route & Distance Guide */}
      <TravelGuideSection content={content} isHi={isHi} />
    </div>
  );
}
