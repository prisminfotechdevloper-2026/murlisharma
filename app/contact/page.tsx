import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "संपर्क, WhatsApp बुकिंग व नलखेड़ा यात्रा मार्ग",
  description:
    "पंडित मुरली शर्मा जी से हवन व अनुष्ठान बुकिंग (सीधा WhatsApp फॉर्म) तथा उज्जैन, इंदौर, भोपाल और कोटा से माँ बगलामुखी मंदिर नलखेड़ा पहुँचने की पूरी दूरी, ट्रेन व फ्लाइट जानकारी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/contact",
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactPageClient />
    </PageShell>
  );
}
