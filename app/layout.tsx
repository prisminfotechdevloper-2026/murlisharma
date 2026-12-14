import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import MandirDoorPreloader from "@/components/effects/MandirDoorPreloader";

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
  metadataBase: new URL("https://murlisharma.vercel.app"),
  title: "पंडित मुरली शर्मा जी | माँ बगलामुखी हवन पूजा, नलखेड़ा",
  description:
    "माँ बगलामुखी सिद्ध पीठ नलखेड़ा में वैदिक एवं तंत्रोक्त हवन, विशेष अनुष्ठान, ऑनलाइन संकल्प एवं धार्मिक मार्गदर्शन।",
  icons: {
    icon: [{ url: "/images/brand-logo.png", type: "image/png" }],
    shortcut: "/images/brand-logo.png",
    apple: "/images/brand-logo.png",
  },
  openGraph: {
    title: "पंडित मुरली शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    description:
      "वैदिक एवं तंत्रोक्त हवन, विशेष अनुष्ठान एवं नलखेड़ा या ऑनलाइन पूजा बुकिंग के लिए संपर्क करें।",
    url: "https://murlisharma.vercel.app",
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
        <LanguageProvider>
          <MandirDoorPreloader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}