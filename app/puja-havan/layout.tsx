import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान",
  description:
    "सामान्य हवन (₹2450), विशेष हवन (₹5600), महाविशेष हवन (₹11500), सर्व बाधा निवारण हवन, स्पेशल लाल मिर्च हवन (₹21000) व 36,000 / 1,25,000 महामंत्र अनुष्ठान की संपूर्ण जानकारी व बुकिंग।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/puja-havan",
  },
  openGraph: {
    title: "वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान • पंडित मुरली शर्मा जी",
    description:
      "नलखेड़ा सिद्ध पीठ व ऑनलाइन संकल्प हेतु हवन और महामंत्र अनुष्ठान सेवाएं।",
    url: "https://www.baglamukhihawanpandit.com/puja-havan",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
};

export default function PujaHavanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}