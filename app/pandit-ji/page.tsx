import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import PanditJiPageClient from "@/components/pandit/PanditJiPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "पंडित मुरली मनोहर शर्मा जी • परिचय एवं साधना";
const description =
  "माँ बगलामुखी सिद्ध पीठ नलखेड़ा के वैदिक एवं तांत्रिक साधक पंडित मुरली मनोहर शर्मा जी का परिचय, कुंडली व हस्तरेखा विशेषज्ञता और अनुष्ठान मार्गदर्शन।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pandit-ji",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/pandit-ji`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function PanditJiPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "पंडित मुरली मनोहर शर्मा जी", path: "/pandit-ji" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${SITE_URL}/pandit-ji`,
          mainEntity: { "@id": `${SITE_URL}/#pandit-murli-sharma` },
        }}
      />
      <Breadcrumbs currentLabel="पंडित मुरली मनोहर शर्मा जी" />
      <PanditJiPageClient />
    </PageShell>
  );
}
