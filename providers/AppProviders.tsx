"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { BookingProvider } from "@/context/BookingContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isHome = pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-brand focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:shadow-lg"
      >
        {lang === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to main content"}
      </a>
      <Navbar overlay={isHome} />
      <main id="main-content" tabIndex={-1} className="flex-1 w-full outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat revealOnScroll={isHome} />
      <MobileBottomNav />
    </div>
  );
}

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <BookingProvider>
        <SiteChrome>{children}</SiteChrome>
      </BookingProvider>
    </LanguageProvider>
  );
}
