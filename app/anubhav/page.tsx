import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "भक्तों के अनुभव एवं समीक्षाएं",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में हवन, अनुष्ठान एवं ऑनलाइन संकल्प के अनुभव, प्रमाण और श्रद्धालुओं के रिव्यू पढ़ें।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/anubhav",
  },
};

export default function AnubhavPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          भक्तों के अनुभव
        </h1>
      </section>
    </PageShell>
  );
}
