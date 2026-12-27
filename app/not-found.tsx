import Link from "next/link";
import { ArrowRight, CalendarDays, Flame, Home, Phone } from "lucide-react";
import { COMMON_INFO } from "@/data/siteData";

export default function NotFound() {
  return (
    <section className="w-full bg-surface py-16 sm:py-24">
      <div className="site-container flex flex-col items-center text-center max-w-2xl mx-auto space-y-6 anim-stage-reveal">
        <span className="inline-flex items-center gap-2 rounded-full bg-surface-warm border border-border-warm px-4 py-1 text-xs font-extrabold text-saffron uppercase tracking-wider">
          <span>ॐ</span>
          <span>404 • पृष्ठ उपलब्ध नहीं है</span>
        </span>

        <div className="space-y-2.5">
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand leading-tight">
            क्षमा करें, यह लिंक उपलब्ध नहीं है
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            हो सकता है लिंक बदल गया हो या पता गलत टाइप हुआ हो। आप नीचे दिए गए विकल्पों
            से सीधे पूजा-हवन जानकारी, मंदिर दर्शन या बुकिंग पृष्ठ पर जा सकते हैं।
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-6 py-3 shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>होम पेज पर जाएं</span>
          </Link>

          <Link
            href="/puja-havan"
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-brand text-brand hover:bg-brand hover:text-white font-bold text-xs sm:text-sm px-5 py-3"
          >
            <Flame className="w-4 h-4" />
            <span>पूजा और हवन</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/contact"
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface-warm hover:border-brand text-brand font-bold text-xs sm:text-sm px-5 py-3"
          >
            <CalendarDays className="w-4 h-4 text-saffron" />
            <span>संपर्क व बुकिंग</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-border-subtle w-full flex items-center justify-center">
          <a
            href={`tel:+91${COMMON_INFO.phone}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-ink-muted hover:text-brand transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-saffron" />
            <span>सहायता हेतु कॉल करें: {COMMON_INFO.phoneFormatted}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
