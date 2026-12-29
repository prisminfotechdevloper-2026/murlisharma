import { COMMON_INFO } from "@/data/siteData";

export const SITE_URL = "https://www.baglamukhihawanpandit.com";
export const SITE_NAME = "पंडित मुरली मनोहर शर्मा जी • माँ बगलामुखी धाम, नलखेड़ा";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildRootEntityGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ["hi", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#organization`,
        name: "पंडित मुरली मनोहर शर्मा जी - माँ बगलामुखी हवन पूजा, नलखेड़ा",
        alternateName: "Pandit Murli Manohar Sharma Ji Baglamukhi Havan Puja Nalkheda",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: [
          `${SITE_URL}/opengraph-image`,
          `${SITE_URL}/images/gal-pandit-profile.jpg`,
          `${SITE_URL}/images/dham-hero-nalkheda.jpg`,
        ],
        telephone: `+91-${COMMON_INFO.phone}`,
        email: COMMON_INFO.email,
        priceRange: "₹2450 - ₹51000",
        availableLanguage: ["Hindi", "English"],
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Place", name: "Nalkheda, Madhya Pradesh" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "माँ बगलामुखी मंदिर परिसर, लखुन्दर नदी तट",
          addressLocality: "Nalkheda",
          addressRegion: "Madhya Pradesh",
          postalCode: "465445",
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "05:30",
            closes: "21:00",
          },
        ],
        sameAs: [COMMON_INFO.instagramProfileCanonical],
        founder: { "@id": `${SITE_URL}/#pandit-murli-sharma` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#pandit-murli-sharma`,
        name: "पंडित मुरली मनोहर शर्मा जी",
        alternateName: "Pandit Murli Manohar Sharma Ji",
        jobTitle: "ज्योतिषाचार्य एवं वैदिक साधक",
        image: `${SITE_URL}/images/gal-pandit-profile.jpg`,
        url: `${SITE_URL}/pandit-ji`,
        telephone: `+91-${COMMON_INFO.phone}`,
        email: COMMON_INFO.email,
        sameAs: [COMMON_INFO.instagramProfileCanonical],
        worksFor: { "@id": `${SITE_URL}/#organization` },
        workLocation: {
          "@type": "Place",
          name: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (मध्य प्रदेश)",
        },
        knowsAbout: [
          "Vedic Havan and Baglamukhi Anushthan",
          "51-Herb Lal Mirch Havan",
          "Kundli Analysis",
          "Palmistry and Samudrika Face Reading",
          "Vastu Shanti and Navagraha Pujan",
        ],
      },
    ],
  };
}

export function buildPujaCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "माँ बगलामुखी वैदिक पूजा, हवन एवं महामंत्र अनुष्ठान",
    serviceType: "Vedic Havan & Spiritual Anushthan",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "India",
    availableChannel: [
      {
        "@type": "ServiceChannel",
        serviceLocation: {
          "@type": "Place",
          name: "माँ बगलामुखी मंदिर परिसर, नलखेड़ा",
        },
      },
      {
        "@type": "ServiceChannel",
        serviceUrl: `${SITE_URL}/contact`,
        name: "Online Live Video Sankalp",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "बगलामुखी हवन एवं अनुष्ठान श्रेणियाँ",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "सामान्य हवन एवं पूजन" },
          price: "2450",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "विशेष बगलामुखी हवन एवं पूजन" },
          price: "5600",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "महा विशेष बगलामुखी हवन (41 औषधि)",
          },
          price: "11700",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "स्पेशल लाल मिर्च हवन (51 औषधि, 4 पंडित)",
          },
          price: "21000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "36,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (21 पंडित)",
          },
          price: "31000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "1,25,000 महामंत्र अनुष्ठान अर्चन अभिषेक हवन (35 पंडित)",
          },
          price: "51000",
          priceCurrency: "INR",
        },
      ],
    },
  };
}

export function buildMandirPlaceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: "माँ बगलामुखी मंदिर, नलखेड़ा सिद्ध पीठ",
    alternateName: "Maa Baglamukhi Temple Nalkheda",
    url: `${SITE_URL}/mandir`,
    image: [
      `${SITE_URL}/images/dham-hero-nalkheda.jpg`,
      `${SITE_URL}/images/dham-mukhya-mandir.jpg`,
      `${SITE_URL}/images/dham-lakhundar-river.jpg`,
    ],
    description:
      "लखुन्दर नदी के पावन तट पर स्थित महाभारत कालीन माँ बगलामुखी (त्रिशक्ति पीताम्बरा) सिद्ध पीठ, नलखेड़ा, जिला आगर मालवा (मध्य प्रदेश)।",
    address: {
      "@type": "PostalAddress",
      streetAddress: "माँ बगलामुखी मंदिर मार्ग, लखुन्दर नदी तट",
      addressLocality: "Nalkheda",
      addressRegion: "Madhya Pradesh",
      postalCode: "465445",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "05:30",
        closes: "21:00",
      },
    ],
    publicAccess: true,
  };
}
