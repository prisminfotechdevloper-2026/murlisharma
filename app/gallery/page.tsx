import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";

export const metadata: Metadata = {
  title: "पूजा एवं हवन गैलरी",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में संपन्न हवन, अनुष्ठान एवं मंदिर झलकियों की गैलरी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/gallery",
  },
};

export default function GalleryPage() {
  return (
    <PageShell>
      <section className="site-container py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">
          गैलरी
        </h1>
      </section>
    </PageShell>
  );
}
