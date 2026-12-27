import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import MandirPageClient from "@/components/mandir/MandirPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildMandirPlaceSchema,
} from "@/lib/seo";

const title = "माँ बगलामुखी मंदिर • नलखेड़ा सिद्ध पीठ";
const description =
  "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (मध्य प्रदेश) का महाभारत कालीन इतिहास, पीताम्बरा स्वरूप, लखुन्दर नदी तट, दैनिक आरती समय एवं हवन अनुष्ठान जानकारी।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/mandir",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/mandir`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function MandirPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "माँ बगलामुखी मंदिर, नलखेड़ा", path: "/mandir" },
        ])}
      />
      <JsonLd data={buildMandirPlaceSchema()} />
      <Breadcrumbs currentLabel="माँ बगलामुखी मंदिर, नलखेड़ा" />
      <MandirPageClient />
    </PageShell>
  );
}
