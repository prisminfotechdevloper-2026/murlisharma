"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-surface text-ink overflow-x-clip">
        <Navbar overlay={isHome} />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <WhatsAppFloat revealOnScroll={isHome} />
        <MobileBottomNav />
      </div>
    </LanguageProvider>
  );
}
