import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान",
  description:
    "सामान्य हवन (₹2450), विशेष हवन (₹5600), महाविशेष हवन (₹11500), सर्व बाधा निवारण हवन, स्पेशल लाल मिर्च हवन (₹21000) व 36,000 / 1,25,000 महामंत्र अनुष्ठान की संपूर्ण जानकारी व बुकिंग।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/puja-havan",
  },
};

export default function PujaHavanPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          पूजा और हवन
        </h1>
      </section>
    </PageShell>
  );
}
