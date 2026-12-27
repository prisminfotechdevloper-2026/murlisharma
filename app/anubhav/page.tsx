import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import AnubhavPageClient from "@/components/anubhav/AnubhavPageClient";

export const metadata: Metadata = {
  title: "भक्तों के अनुभव एवं समीक्षाएं",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में हवन, अनुष्ठान एवं ऑनलाइन संकल्प के वास्तविक अनुभव, केस समाधान और श्रद्धालुओं के रिव्यू पढ़ें।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/anubhav",
  },
};

export default function AnubhavPage() {
  return (
    <PageShell>
      <AnubhavPageClient />
    </PageShell>
  );
}
