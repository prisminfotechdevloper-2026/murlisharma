import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "माँ बगलामुखी मंदिर • नलखेड़ा सिद्ध पीठ",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (मध्य प्रदेश) का धार्मिक महत्व, दर्शन एवं हवन/अनुष्ठान जानकारी।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/mandir",
  },
  openGraph: {
    title: "माँ बगलामुखी मंदिर • नलखेड़ा सिद्ध पीठ",
    description:
      "नलखेड़ा धाम में माँ बगलामुखी पूजन, हवन और यात्रा मार्गदर्शन।",
    url: "https://www.baglamukhihawanpandit.com/mandir",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
};

export default function MandirLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}