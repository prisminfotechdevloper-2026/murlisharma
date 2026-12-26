import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

interface PageShellProps {
  children: React.ReactNode;
  overlayNavbar?: boolean;
}

export default function PageShell({
  children,
  overlayNavbar = false,
}: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink overflow-x-clip">
      <Navbar overlay={overlayNavbar} />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
      <WhatsAppFloat revealOnScroll={overlayNavbar} />
      <MobileBottomNav />
    </div>
  );
}
