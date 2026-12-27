import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import AnubhavPageClient from "@/components/anubhav/AnubhavPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

const title = "भक्तों के अनुभव एवं समीक्षाएं";
const description =
  "माँ बगलामुखी धाम नलखेड़ा में हवन, अनुष्ठान एवं ऑनलाइन संकल्प के वास्तविक अनुभव, केस समाधान और श्रद्धालुओं के रिव्यू पढ़ें।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/anubhav",
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/anubhav`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AnubhavPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "होम", path: "/" },
          { name: "भक्तों के अनुभव", path: "/anubhav" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: `${SITE_URL}/anubhav`,
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <Breadcrumbs currentLabel="भक्तों के अनुभव" />
      <AnubhavPageClient />
    </PageShell>
  );
}
