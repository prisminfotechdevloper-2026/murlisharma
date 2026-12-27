import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import MandirPageClient from "@/components/mandir/MandirPageClient";

export const metadata: Metadata = {
  title: "माँ बगलामुखी मंदिर • नलखेड़ा सिद्ध पीठ",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (मध्य प्रदेश) का महाभारत कालीन इतिहास, पीताम्बरा स्वरूप, दैनिक आरती समय एवं हवन अनुष्ठान जानकारी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/mandir",
  },
};

export default function MandirPage() {
  return (
    <PageShell>
      <MandirPageClient />
    </PageShell>
  );
}
