import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "पंडित मुरली शर्मा जी • परिचय एवं साधना",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा के वैदिक एवं तांत्रिक साधक पंडित मुरली शर्मा जी का परिचय, अनुभव और अनुष्ठान मार्गदर्शन।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/pandit-ji",
  },
};

export default function PanditJiPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          पंडित मुरली शर्मा जी
        </h1>
      </section>
    </PageShell>
  );
}
