import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "माँ बगलामुखी मंदिर • नलखेड़ा सिद्ध पीठ",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (मध्य प्रदेश) का धार्मिक महत्व, दर्शन एवं हवन/अनुष्ठान जानकारी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/mandir",
  },
};

export default function MandirPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          माँ बगलामुखी मंदिर, नलखेड़ा
        </h1>
      </section>
    </PageShell>
  );
}
