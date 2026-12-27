import type { Metadata } from "next";
import PageShell from "@/components/shared/PageShell";
import GalleryPageClient from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "पूजा एवं हवन गैलरी • नलखेड़ा धाम",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में संपन्न हवन, अनुष्ठान, मंदिर प्रांगण एवं पंडित जी की पावन झलकियों की फ़ोटो गैलरी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/gallery",
  },
};

export default function GalleryPage() {
  return (
    <PageShell>
      <GalleryPageClient />
    </PageShell>
  );
}
