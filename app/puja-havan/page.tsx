import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import PujaHavanPageClient from "@/components/puja/PujaHavanPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildPujaCatalogSchema,
} from "@/lib/seo";

const title = "वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान";
const description =
  "सामान्य हवन (₹2,450), विशेष हवन (₹5,600), महाविशेष हवन (₹11,700), स्पेशल लाल मिर्च हवन (₹21,000) व 36,000 / 1,25,000 महामंत्र अनुष्ठान की विधि, समय व बुकिंग।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/puja-havan",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/puja-havan`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function PujaHavanPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "पूजा और हवन", path: "/puja-havan" },
        ])}
      />
      <JsonLd data={buildPujaCatalogSchema()} />
      <Breadcrumbs currentLabel="पूजा और हवन" />
      <PujaHavanPageClient />
    </PageShell>
  );
}
