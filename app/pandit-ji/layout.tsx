import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "पंडित मुरली शर्मा जी • परिचय एवं साधना",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा के वैदिक एवं तांत्रिक साधक पंडित मुरली शर्मा जी का परिचय, अनुभव और अनुष्ठान मार्गदर्शन।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/pandit-ji",
  },
  openGraph: {
    title: "पंडित मुरली शर्मा जी • परिचय एवं साधना",
    description:
      "नलखेड़ा धाम में वैदिक पूजन, हवन और महामंत्र अनुष्ठान के लिए पंडित मुरली शर्मा जी से जुड़ें।",
    url: "https://www.baglamukhihawanpandit.com/pandit-ji",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
};

export default function PanditJiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}