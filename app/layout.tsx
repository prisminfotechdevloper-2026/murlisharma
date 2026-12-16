import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Tiro_Devanagari_Hindi } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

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
  metadataBase: new URL("https://www.baglamukhihawanpandit.com"),
  title: {
    default: "पंडित मुरली शर्मा जी | माँ बगलामुखी हवन पूजा, नलखेड़ा",
    template: "%s | पंडित मुरली शर्मा जी • नलखेड़ा",
  },
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा (म.प्र.) में पंडित मुरली शर्मा जी द्वारा वैदिक एवं तंत्रोक्त हवन, सामान्य हवन (₹2450), विशेष हवन (₹5600), महाविशेष हवन (₹11500), सर्व बाधा निवारण हवन, स्पेशल लाल मिर्च हवन (₹21000) व 36,000 / 1,25,000 महामंत्र अनुष्ठान।",
  keywords: [
    "Maa Baglamukhi Havan Nalkheda",
    "Pandit Murli Sharma Nalkheda",
    "Baglamukhi Havan Pandit",
    "Lal Mirch Havan Nalkheda",
    "Sarva Badha Nivaran Havan",
    "माँ बगलामुखी हवन नलखेड़ा",
    "पंडित मुरली शर्मा जी",
    "नलखेड़ा मंदिर पूजा बुकिंग",
  ],
  alternates: {
    canonical: "https://www.baglamukhihawanpandit.com",
  },
  icons: {
    icon: [{ url: "/images/brand-logo.png", type: "image/png" }],
    shortcut: "/images/brand-logo.png",
    apple: "/images/brand-logo.png",
  },
  openGraph: {
    title: "पंडित मुरली शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    description:
      "वैदिक एवं तंत्रोक्त हवन, विशेष अनुष्ठान एवं नलखेड़ा या ऑनलाइन पूजा बुकिंग के लिए संपर्क करें।",
    url: "https://www.baglamukhihawanpandit.com",
    siteName: "पंडित मुरली शर्मा जी",
    images: [
      {
        url: "/images/brand-logo.png",
        width: 1200,
        height: 630,
        alt: "पंडित मुरली शर्मा जी - माँ बगलामुखी धाम, नलखेड़ा",
      },
    ],
    locale: "hi_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "पंडित मुरली शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    description:
      "वैदिक एवं तंत्रोक्त हवन, विशेष अनुष्ठान एवं नलखेड़ा या ऑनलाइन पूजा बुकिंग के लिए संपर्क करें।",
    images: ["/images/brand-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "पंडित मुरली शर्मा जी - माँ बगलामुखी हवन पूजा, नलखेड़ा",
  url: "https://www.baglamukhihawanpandit.com",
  telephone: "+91-9993438840",
  email: "Sharmamurli758@Gmail.com",
  image: "https://www.baglamukhihawanpandit.com/images/brand-logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "माँ बगलामुखी मंदिर परिसर",
    addressLocality: "Nalkheda",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  areaServed: "India",
  makesOffer: [
    {
      "@type": "Offer",
      name: "सामान्य हवन एवं पूजन",
      price: "2450",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "विशेष बगलामुखी हवन एवं पूजन",
      price: "5600",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "महाविशेष बगलामुखी अनुष्ठान एवं हवन",
      price: "11500",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "सर्व बाधा निवारण हवन",
    },
    {
      "@type": "Offer",
      name: "स्पेशल लाल मिर्च हवन (4 पंडित)",
      price: "21000",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "36,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (21 पंडित)",
      price: "31000",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "1,25,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (35 पंडित)",
      price: "51000",
      priceCurrency: "INR",
    },
  ],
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
      <body className="antialiased selection:bg-[#FFEDD5] selection:text-[#7C2D12]">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-71BRPH25MW"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-71BRPH25MW');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}