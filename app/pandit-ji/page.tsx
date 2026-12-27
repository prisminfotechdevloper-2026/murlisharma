import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import PanditJiPageClient from "@/components/pandit/PanditJiPageClient";

export const metadata: Metadata = {
  title: "पंडित मुरली शर्मा जी • परिचय एवं साधना",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा के वैदिक एवं तांत्रिक साधक पंडित मुरली शर्मा जी का परिचय, कुंडली व हस्तरेखा विशेषज्ञता और अनुष्ठान मार्गदर्शन।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/pandit-ji",
  },
};

export default function PanditJiPage() {
  return (
    <PageShell>
      <PanditJiPageClient />
    </PageShell>
  );
}
