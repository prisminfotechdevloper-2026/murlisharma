import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "संपर्क एवं बुकिंग • नलखेड़ा",
  description:
    "पंडित मुरली शर्मा जी से हवन, अनुष्ठान या ऑनलाइन संकल्प बुकिंग के लिए कॉल, WhatsApp, ईमेल व मंदिर पता।",
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com/contact",
  },
  openGraph: {
    title: "संपर्क एवं बुकिंग • पंडित मुरली शर्मा जी",
    description:
      "नलखेड़ा धाम व ऑनलाइन पूजा बुकिंग के लिए सीधे संपर्क करें।",
    url: "https://www.baglamukhihawanpandit.com/contact",
    siteName: "पंडित मुरली शर्मा जी",
    locale: "hi_IN",
    type: "website",
    images: ["/images/brand-logo.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}