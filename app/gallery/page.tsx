import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import GalleryPageClient from "@/components/gallery/GalleryPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "पूजा एवं हवन गैलरी • नलखेड़ा धाम";
const description =
  "माँ बगलामुखी धाम नलखेड़ा में संपन्न हवन, अनुष्ठान, मंदिर प्रांगण एवं पंडित जी की पावन झलकियों की उच्च-गुणवत्ता फ़ोटो गैलरी।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/gallery`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function GalleryPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "गैलरी", path: "/gallery" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: title,
          url: `${SITE_URL}/gallery`,
          creator: { "@id": `${SITE_URL}/#pandit-murli-sharma` },
        }}
      />
      <Breadcrumbs currentLabel="पूजा एवं हवन गैलरी" />
      <GalleryPageClient />
    </PageShell>
  );
}
