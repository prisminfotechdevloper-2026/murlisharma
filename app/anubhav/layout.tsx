import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "भक्तों के अनुभव एवं समीक्षाएं",
  description:
    "माँ बगलामुखी धाम नलखेड़ा में हवन, अनुष्ठान एवं ऑनलाइन संकल्प के अनुभव, प्रमाण और श्रद्धालुओं के रिव्यू पढ़ें।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/anubhav",
  },
  openGraph: {
    title: "भक्तों के अनुभव एवं समीक्षाएं • पंडित मुरली शर्मा जी",
    description:
      "नलखेड़ा मंदिर व ऑनलाइन अनुष्ठान के श्रद्धालुओं के अनुभव और समीक्षाएं।",
    url: "https://www.baglamukhihawanpandit.com/anubhav",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "भक्तों के अनुभव एवं समीक्षाएं • पंडित मुरली शर्मा जी",
    description:
      "नलखेड़ा मंदिर व ऑनलाइन अनुष्ठान के श्रद्धालुओं के अनुभव और समीक्षाएं।",
    images: ["/images/brand-logo.png"],
  },
};

export default function AnubhavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}