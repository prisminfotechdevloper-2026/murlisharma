import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ContactPageClient from "@/components/contact/ContactPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "संपर्क, WhatsApp बुकिंग व नलखेड़ा यात्रा मार्ग";
const description =
  "पंडित मुरली मनोहर शर्मा जी से हवन व अनुष्ठान बुकिंग (सीधा WhatsApp फॉर्म) तथा उज्जैन, इंदौर, भोपाल और कोटा से माँ बगलामुखी मंदिर नलखेड़ा पहुँचने की पूरी दूरी, ट्रेन व फ्लाइट जानकारी।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/contact`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "संपर्क व बुकिंग", path: "/contact" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: title,
          url: `${SITE_URL}/contact`,
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <Breadcrumbs currentLabel="संपर्क व बुकिंग" />
      <ContactPageClient />
    </PageShell>
  );
}
