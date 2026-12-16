import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "पूजा एवं हवन गैलरी",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में संपन्न हवन, अनुष्ठान एवं मंदिर झलकियों की गैलरी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/gallery",
  },
  openGraph: {
    title: "पूजा एवं हवन गैलरी • पंडित मुरली शर्मा जी",
    description:
      "नलखेड़ा धाम के हवन और अनुष्ठानों की तस्वीरें देखें।",
    url: "https://www.baglamukhihawanpandit.com/gallery",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}