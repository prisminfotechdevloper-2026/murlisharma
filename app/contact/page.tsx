import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "संपर्क एवं बुकिंग • नलखेड़ा",
  description:
    "पंडित मुरली शर्मा जी से हवन, अनुष्ठान या ऑनलाइन संकल्प बुकिंग के लिए कॉल, WhatsApp, ईमेल व मंदिर पता।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/contact",
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          संपर्क करें
        </h1>
      </section>
    </PageShell>
  );
}
