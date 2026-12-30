import type { Metadata } from "next";
import Script from "next/script";
import { Noto_Sans_Devanagari, Tiro_Devanagari_Hindi } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import AppProviders from "@/providers/AppProviders";
import PhoneClickTracker from "@/components/analytics/PhoneClickTracker";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, buildRootEntityGraph } from "@/lib/seo";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-tiro",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "पंडित मुरली मनोहर शर्मा जी | माँ बगलामुखी हवन पूजा, नलखेड़ा",
    template: "%s | पंडित मुरली मनोहर शर्मा जी • नलखेड़ा",
  },
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (म.प्र.) में पंडित मुरली मनोहर शर्मा जी द्वारा वैदिक एवं तंत्रोक्त हवन, सामान्य हवन (₹2,450), विशेष हवन (₹5,600), महाविशेष हवन (₹11,700), स्पेशल लाल मिर्च हवन (₹21,000) व महामंत्र अनुष्ठान तथा ऑनलाइन संकल्प सेवा।",
  applicationName: "पंडित मुरली मनोहर शर्मा जी",
  keywords: [
    "Maa Baglamukhi Havan Nalkheda",
    "Pandit Murli Manohar Sharma Nalkheda",
    "Baglamukhi Havan Pandit",
    "Lal Mirch Havan Nalkheda",
    "Sarva Badha Nivaran Havan",
    "माँ बगलामुखी हवन नलखेड़ा",
    "पंडित मुरली मनोहर शर्मा जी",
    "नलखेड़ा मंदिर पूजा बुकिंग",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "पंडित मुरली मनोहर शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    description:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में वैदिक हवन, 51-औषधि लाल मिर्च हवन, कुंडली विश्लेषण व प्रत्यक्ष/ऑनलाइन संकल्प सेवा।",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "hi_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "पंडित मुरली मनोहर शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    description:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में वैदिक हवन, विशेष अनुष्ठान व ऑनलाइन संकल्प बुकिंग।",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      data-scroll-behavior="smooth"
      className={`${notoDevanagari.variable} ${tiroDevanagari.variable}`}
    >
      <body className="antialiased selection:bg-surface-tint selection:text-brand">
        <Script
          id="google-tag-gtm-src"
          src="https://www.googletagmanager.com/gtag/js?id=GTM-K246SSDP"
          strategy="afterInteractive"
        />
        <Script id="google-tag-gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GTM-K246SSDP');
          `}
        </Script>
        <JsonLd data={buildRootEntityGraph()} />
        <AppProviders>{children}</AppProviders>
        <PhoneClickTracker />
        <GoogleAnalytics gaId="G-71BRPH25MW" />
      </body>
    </html>
  );
}
