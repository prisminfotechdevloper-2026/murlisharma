"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMON_INFO } from "@/data/siteData";
import { InstagramGlyph } from "@/components/shared/InstagramGlyph";

const FOOTER_TEXT = {
  hi: {
    brandName: "पंडित मुरली मनोहर शर्मा जी",
    subBrand: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा",
    tagline:
      "वैदिक विधि-विधान से हवन, विशेष अनुष्ठान, कुंडली विश्लेषण व ऑनलाइन संकल्प सेवा।",
    bookCta: "पूजा बुक करें",
    linksHeading: "त्वरित लिंक",
    contactHeading: "संपर्क एवं स्थान",
    policiesHeading: "नीति एवं सहायता",
    address: "माँ बगलामुखी मंदिर परिसर, नलखेड़ा, जिला आगर मालवा (म.प्र.)",
    mapsLabel: "Google Maps पर देखें",
    confidentiality: "संकल्प व विवरण पूर्णतः गोपनीय रखा जाता है।",
    rights: "सर्वाधिकार सुरक्षित।",
    quickLinks: [
      { href: "/", label: "होम" },
      { href: "/pandit-ji", label: "पंडित जी परिचय" },
      { href: "/puja-havan", label: "पूजा और हवन" },
      { href: "/mandir", label: "मंदिर दर्शन" },
      { href: "/anubhav", label: "भक्त अनुभव" },
      { href: "/gallery", label: "गैलरी" },
      { href: "/contact", label: "संपर्क व बुकिंग" },
    ],
    policyLinks: [
      { href: "/privacy-policy", label: "गोपनीयता नीति" },
      { href: "/terms", label: "नियम एवं शर्तें" },
      { href: "/puja-havan", label: "दक्षिणा एवं विधि" },
    ],
  },
  en: {
    brandName: "Pandit Murli Manohar Sharma Ji",
    subBrand: "Maa Baglamukhi Siddha Peeth, Nalkheda",
    tagline:
      "Authentic Vedic Havan, Special Anushthan, Kundli consultation & live online Sankalp.",
    bookCta: "Book Puja",
    linksHeading: "Quick Links",
    contactHeading: "Contact & Mandir",
    policiesHeading: "Policies",
    address: "Maa Baglamukhi Mandir Campus, Nalkheda, Dist. Agar Malwa (M.P.)",
    mapsLabel: "Open in Google Maps",
    confidentiality: "All Sankalp & personal details remain confidential.",
    rights: "All Rights Reserved.",
    quickLinks: [
      { href: "/", label: "Home" },
      { href: "/pandit-ji", label: "About Pandit Ji" },
      { href: "/puja-havan", label: "Puja & Havan" },
      { href: "/mandir", label: "Mandir" },
      { href: "/anubhav", label: "Testimonials" },
      { href: "/gallery", label: "Gallery" },
      { href: "/contact", label: "Contact & Booking" },
    ],
    policyLinks: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/puja-havan", label: "Dakshina & Vidhi" },
    ],
  },
} as const;

function FooterBottomBar({
  brandName,
  rights,
}: {
  brandName: string;
  rights: string;
}) {
  return (
    <div className="pt-4 border-t border-border-warm/70 flex flex-col items-center justify-center gap-2.5 text-[11px] sm:text-xs text-ink-muted text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <p className="font-medium">
          © 2026 <span className="font-bold text-ink">{brandName}</span>.{" "}
          {rights}
        </p>

        <span aria-hidden="true" className="hidden sm:inline text-border-warm">
          |
        </span>

        <div className="inline-flex items-center justify-center gap-2.5">
          <Link
            href="/privacy-policy"
            className="hover:text-brand font-medium transition-colors"
          >
            Privacy Policy
          </Link>
          <span aria-hidden="true" className="text-border-warm">
            •
          </span>
          <Link
            href="/terms"
            className="hover:text-brand font-medium transition-colors"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>

      <p className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/80 border border-border-subtle px-3.5 py-1 font-medium shadow-2xs">
        <span>Designed by</span>
        <a
          href="https://prisminfotechsolution.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-extrabold text-brand hover:text-saffron transition-colors"
        >
          <span>Prism Infotech Solution</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </p>
    </div>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const t = FOOTER_TEXT[lang];

  return (
    <footer className="relative w-full bg-gradient-to-b from-surface via-surface-soft to-surface-warm/90 text-ink border-t border-border-warm/70 overflow-hidden">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold/75 to-transparent"
      />

      <div className="site-container pt-7 pb-24 lg:py-10 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          <div className="sm:col-span-2 lg:col-span-4 space-y-3 text-left">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <Image
                src="/images/om-logo.png"
                alt={t.brandName}
                width={40}
                height={36}
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0 transition-transform duration-300 group-hover:rotate-12"
              />
              <div>
                <p className="font-heading text-base sm:text-lg font-extrabold text-brand leading-tight">
                  {t.brandName}
                </p>
                <p className="text-[11px] font-bold text-saffron tracking-wide">
                  {t.subBrand}
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed max-w-md">
              {t.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs px-4 py-2 shadow-2xs transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                <span>{t.bookCta}</span>
              </Link>
              <a
                href={`tel:+91${COMMON_INFO.phone}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-surface-tint text-brand font-bold text-xs px-4 py-2 border border-border-warm shadow-2xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-saffron" />
                <span>{COMMON_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-left">
            <h3 className="font-heading text-xs sm:text-sm font-extrabold uppercase tracking-wider text-brand">
              {t.linksHeading}
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2">
              {t.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-[13px] font-medium text-ink/85 hover:text-brand hover:underline decoration-gold underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5 text-left">
            <h3 className="font-heading text-xs sm:text-sm font-extrabold uppercase tracking-wider text-brand">
              {t.contactHeading}
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-ink/85">
              <li>
                <a
                  href={`tel:+91${COMMON_INFO.phone}`}
                  className="inline-flex items-center gap-2 hover:text-brand font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-saffron shrink-0" />
                  <span>{COMMON_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMMON_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-brand font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-saffron shrink-0" />
                  <span>{COMMON_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMMON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-brand font-semibold transition-colors"
                >
                  <InstagramGlyph className="w-3.5 h-3.5 text-saffron shrink-0" />
                  <span>{COMMON_INFO.instagramHandle}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                <span>{t.address}</span>
              </li>
              <li>
                <a
                  href={COMMON_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-saffron transition-colors"
                >
                  <span>{t.mapsLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2 space-y-2.5 text-left">
            <h3 className="hidden lg:block font-heading text-sm font-extrabold uppercase tracking-wider text-brand">
              {t.policiesHeading}
            </h3>
            <ul className="hidden lg:block space-y-2">
              {t.policyLinks.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-[13px] font-medium text-ink/85 hover:text-brand hover:underline decoration-gold underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted leading-snug">
              <ShieldCheck className="w-3.5 h-3.5 text-saffron shrink-0" />
              <span>{t.confidentiality}</span>
            </p>
          </div>
        </div>

        <FooterBottomBar brandName={t.brandName} rights={t.rights} />
      </div>
    </footer>
  );
}
