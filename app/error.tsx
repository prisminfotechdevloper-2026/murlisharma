"use client";

import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="w-full bg-surface py-16 sm:py-24">
      <div className="site-container flex flex-col items-center text-center max-w-xl mx-auto space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-surface-warm border border-border-warm px-4 py-1 text-xs font-extrabold text-saffron">
          <span>ॐ</span>
          <span>माँ बगलामुखी हवन पूजा, नलखेड़ा</span>
        </span>

        <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-brand">
          पृष्ठ लोड करने में अस्थायी समस्या आई
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          कृपया पुनः प्रयास करें या सीधे होम पेज पर वापस जाएं।
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-hover text-white font-bold text-xs sm:text-sm px-6 py-2.5 shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>पुनः प्रयास करें</span>
          </button>

          <Link
            href="/"
            className="anim-cta-windup inline-flex items-center gap-2 rounded-full border border-border-warm bg-white text-brand hover:border-brand font-bold text-xs sm:text-sm px-5 py-2.5"
          >
            <Home className="w-4 h-4" />
            <span>होम पेज</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
