export type AnubhavCategoryId = "all" | "victory" | "wealth" | "dosha";

export interface AnubhavCategoryFilter {
  id: AnubhavCategoryId;
  label: string;
}

export interface AnubhavSpotlightItem {
  id: string;
  name: string;
  city: string;
  ritual: string;
  ritualId: string;
  image: string;
  quote: string;
}

export interface TrustGuarantee {
  title: string;
  detail: string;
}

export interface AnubhavPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  spotlightHeading: string;
  filters: AnubhavCategoryFilter[];
  storyCategoryMap: Record<string, Exclude<AnubhavCategoryId, "all">>;
  storyRitualMap: Record<string, string>;
  spotlights: AnubhavSpotlightItem[];
  guaranteesHeading: string;
  guarantees: TrustGuarantee[];
  inquireRitualBtn: string;
  shareExperienceTitle: string;
  shareExperienceSub: string;
  shareExperienceBtn: string;
}

export const ANUBHAV_PAGE_DATA: Record<"hi" | "en", AnubhavPageContent> = {
  hi: {
    eyebrow: "सत्यापित यजमान कथाएं • प्रत्यक्ष व ऑनलाइन संकल्प",
    heading: "भक्तों के अनुभव एवं परिणाम",
    subHeading:
      "नलखेड़ा सिद्ध पीठ में पंडित मुरली मनोहर शर्मा जी के मार्गदर्शन में संपन्न हवन व अनुष्ठान से श्रद्धालुओं को मिले वास्तविक अनुभव",
    spotlightHeading: "विशेष यजमान झलकियाँ",
    filters: [
      { id: "all", label: "सभी अनुभव (9)" },
      { id: "victory", label: "शत्रु, कोर्ट व पदोन्नति" },
      { id: "wealth", label: "कर्ज मुक्ति व लक्ष्मी" },
      { id: "dosha", label: "दोष शांति व परिवार" },
    ],
    storyCategoryMap: {
      "rohit-nalkheda": "dosha",
      "amit-indore": "victory",
      "sunita-ujjain": "dosha",
      "rajesh-jaipur": "wealth",
      "vikram-bhopal": "victory",
      "neha-mumbai": "wealth",
      "deepak-ahmedabad": "wealth",
      "manish-delhi": "victory",
      "kavita-kota": "dosha",
    },
    storyRitualMap: {
      "rohit-nalkheda": "vishesh-havan",
      "amit-indore": "shatru-badha-nivaran",
      "sunita-ujjain": "mahavishesh-havan",
      "rajesh-jaipur": "karj-mukti",
      "vikram-bhopal": "rajneetik-vijay",
      "neha-mumbai": "lakshmi-prapti",
      "deepak-ahmedabad": "nazar-dosh",
      "manish-delhi": "padonnati",
      "kavita-kota": "santan-prapti",
    },
    spotlights: [
      {
        id: "sp-amit",
        name: "अमित वर्मा",
        city: "इंदौर (म.प्र.)",
        ritual: "51-औषधि लाल मिर्च हवन",
        ritualId: "shatru-badha-nivaran",
        image: "/images/review-1.jpg",
        quote:
          "3 वर्ष से अटका प्रॉपर्टी विवाद माँ बगलामुखी अनुष्ठान और पंडित जी के मार्गदर्शन से हमारे पक्ष में सुलझा।",
      },
      {
        id: "sp-sunita",
        name: "सुनीता पाटीदार",
        city: "उज्जैन (म.प्र.)",
        ritual: "महा विशेष हवन (41 औषधि)",
        ritualId: "mahavishesh-havan",
        image: "/images/review-2.jpg",
        quote:
          "बिना किसी दिखावे के पूर्ण वैदिक विधि से मंगल व पितृ दोष शांति हुई — अब पूरे घर में सुखद शांति है।",
      },
      {
        id: "sp-rajesh",
        name: "राजेश अग्रवाल",
        city: "जयपुर (राज.)",
        ritual: "ऑनलाइन कर्ज मुक्ति संकल्प",
        ritualId: "karj-mukti",
        image: "/images/review-3.jpg",
        quote:
          "जयपुर से लाइव वीडियो संकल्प द्वारा हवन कराया; व्यापार का फंसा भुगतान वापस मिलने लगा और मन हल्का हुआ।",
      },
    ],
    guaranteesHeading: "हर अनुष्ठान के साथ 3 आध्यात्मिक विश्वास",
    guarantees: [
      {
        title: "संकल्प की पूर्ण गोपनीयता",
        detail: "यजमान का नाम, गोत्र, समस्या व केस विवरण सदैव गोपनीय रखे जाते हैं।",
      },
      {
        title: "सीधा मंदिर आचार्य संपर्क",
        detail: "कोई मध्यस्थ नहीं — सीधे पंडित मुरली मनोहर शर्मा जी से विधि, समय व दक्षिणा तय होती है।",
      },
      {
        title: "लाइव वीडियो प्रमाण व प्रसाद",
        detail: "ऑनलाइन संकल्प में लाइव दर्शन के साथ हवन संपन्न होकर रक्षा सूत्र भेजा जाता है।",
      },
    ],
    inquireRitualBtn: "इस हवन की जानकारी लें",
    shareExperienceTitle: "अपना हवन बुक करें या अनुभव साझा करें",
    shareExperienceSub:
      "अपनी परिस्थिति के अनुसार सही वैदिक समाधान जानने के लिए आज ही पंडित जी से बात करें।",
    shareExperienceBtn: "पंडित जी से संपर्क करें",
  },
  en: {
    eyebrow: "Verified Yajman Journeys • In-Person & Online Sankalp",
    heading: "Devotees' Real Experiences & Outcomes",
    subHeading:
      "True stories of challenges overcome through authentic Havan and Vedic Anushthan guided by Pandit Murli Manohar Sharma Ji",
    spotlightHeading: "Featured Devotee Spotlights",
    filters: [
      { id: "all", label: "All Experiences (9)" },
      { id: "victory", label: "Legal, Career & Victory" },
      { id: "wealth", label: "Debt Relief & Business" },
      { id: "dosha", label: "Dosha & Family Peace" },
    ],
    storyCategoryMap: {
      "rohit-nalkheda": "dosha",
      "amit-indore": "victory",
      "sunita-ujjain": "dosha",
      "rajesh-jaipur": "wealth",
      "vikram-bhopal": "victory",
      "neha-mumbai": "wealth",
      "deepak-ahmedabad": "wealth",
      "manish-delhi": "victory",
      "kavita-kota": "dosha",
    },
    storyRitualMap: {
      "rohit-nalkheda": "vishesh-havan",
      "amit-indore": "shatru-badha-nivaran",
      "sunita-ujjain": "mahavishesh-havan",
      "rajesh-jaipur": "karj-mukti",
      "vikram-bhopal": "rajneetik-vijay",
      "neha-mumbai": "lakshmi-prapti",
      "deepak-ahmedabad": "nazar-dosh",
      "manish-delhi": "padonnati",
      "kavita-kota": "santan-prapti",
    },
    spotlights: [
      {
        id: "sp-amit",
        name: "Amit Verma",
        city: "Indore (M.P.)",
        ritual: "51-Herb Lal Mirch Havan",
        ritualId: "shatru-badha-nivaran",
        image: "/images/review-1.jpg",
        quote:
          "A three-year-old property dispute finally turned in our favor soon after performing the Lal Mirch Havan at Nalkheda.",
      },
      {
        id: "sp-sunita",
        name: "Sunita Patidar",
        city: "Ujjain (M.P.)",
        ritual: "Maha Vishesh Havan (41 Herbs)",
        ritualId: "mahavishesh-havan",
        image: "/images/review-2.jpg",
        quote:
          "Performed purely with Vedic chanting without any showmanship — our family feels calm and protected now.",
      },
      {
        id: "sp-rajesh",
        name: "Rajesh Agrawal",
        city: "Jaipur (Raj.)",
        ritual: "Online Karj Mukti Sankalp",
        ritualId: "karj-mukti",
        image: "/images/review-3.jpg",
        quote:
          "Joined via live video Sankalp from Jaipur; stalled business payments started recovering and relief returned.",
      },
    ],
    guaranteesHeading: "Three Commitments Behind Every Sankalp",
    guarantees: [
      {
        title: "Strict Confidentiality",
        detail: "Every devotee's name, Gotra, and personal case remain completely private.",
      },
      {
        title: "Direct Acharya Communication",
        detail: "Zero middlemen — speak directly with Pandit Ji about vidhi, schedule, and Dakshina.",
      },
      {
        title: "Live Video Transparency",
        detail: "Remote devotees witness their Sankalp and Ahuti live before receiving Raksha Sutra.",
      },
    ],
    inquireRitualBtn: "Explore This Havan",
    shareExperienceTitle: "Ready to Book Your Sankalp or Share Feedback?",
    shareExperienceSub:
      "Connect directly with Pandit Murli Manohar Sharma Ji for clear Vedic guidance tailored to your challenge.",
    shareExperienceBtn: "Connect with Pandit Ji",
  },
};
