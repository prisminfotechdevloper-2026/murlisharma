export interface HavanTierItem {
  id: string;
  tierLabel: string;
  name: string;
  dakshina: string;
  duration: string;
  pandits: string;
  mantraCount: string;
  bestFor: string;
  highlights: string[];
  linkedRitualId: string;
  featured?: boolean;
}

export interface RitualCategoryFilter {
  id: "all" | "havan" | "victory" | "prosperity";
  label: string;
}

export interface PujaFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PujaPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  modeInPersonLabel: string;
  modeOnlineLabel: string;
  modeInPersonDesc: string;
  modeOnlineDesc: string;
  tiersEyebrow: string;
  tiersHeading: string;
  tiersSub: string;
  panditsLabel: string;
  durationLabel: string;
  mantraLabel: string;
  tiers: HavanTierItem[];
  catalogEyebrow: string;
  catalogHeading: string;
  catalogSub: string;
  filters: RitualCategoryFilter[];
  ritualFilterMap: Record<string, "havan" | "victory" | "prosperity">;
  otherHeading: string;
  otherServices: string[];
  faqHeading: string;
  faqs: PujaFaqItem[];
  bookBtn: string;
}

export const PUJA_PAGE_DATA: Record<"hi" | "en", PujaPageContent> = {
  hi: {
    eyebrow: "शास्त्रोक्त हवन, महामंत्र अनुष्ठान एवं दोष शांति",
    heading: "वैदिक पूजा, हवन व विशेष अनुष्ठान",
    subHeading:
      "सामान्य हवन से लेकर 51-औषधि लाल मिर्च हवन व 1,25,000 महामंत्र अनुष्ठान तक — सभी विधि, समय व दक्षिणा की स्पष्ट जानकारी",
    modeInPersonLabel: "प्रत्यक्ष नलखेड़ा धाम",
    modeOnlineLabel: "ऑनलाइन लाइव वीडियो संकल्प",
    modeInPersonDesc:
      "माँ बगलामुखी मंदिर परिसर, नलखेड़ा में स्वयं उपस्थित होकर हवन वेदी पर यजमान संकल्प व पूर्णाहुति करें। समस्त सामग्री मंदिर व्यवस्था से उपलब्ध रहती है।",
    modeOnlineDesc:
      "यदि आप नलखेड़ा नहीं आ सकते तो आपके नाम, गोत्र व फोटो संकल्प से लाइव वीडियो कॉल द्वारा वैदिक हवन संपन्न कराया जाता है और प्रसाद-रक्षा सूत्र भेजा जाता है।",
    tiersEyebrow: "स्तर अनुसार अनुष्ठान तुलना",
    tiersHeading: "प्रमुख हवन व महामंत्र अनुष्ठान श्रेणियाँ",
    tiersSub:
      "अपनी समस्या की गंभीरता और संकल्प के अनुसार उपयुक्त श्रेणी चुनें और उसका विस्तृत विधान देखें",
    panditsLabel: "वैदिक आचार्य",
    durationLabel: "अवधि",
    mantraLabel: "मंत्र / सामग्री",
    tiers: [
      {
        id: "samanya",
        tierLabel: "दैनिक एवं शांति",
        name: "सामान्य हवन व पूजन",
        dakshina: "₹2,450",
        duration: "लगभग 1 घंटा",
        pandits: "1 आचार्य",
        mantraCount: "वैदिक आहुति विधान",
        bestFor: "पारिवारिक सुख-शांति, जन्मदिवस व शुभ आरंभ हेतु",
        highlights: [
          "गणेश पूजन, पीताम्बरा ध्यान व संकल्प विधि",
          "शुद्ध गाय के घी व हवन समिधा से पूर्ण आहुति",
          "आरती व अभिमंत्रित रक्षा सूत्र प्रदान",
        ],
        linkedRitualId: "samanya-havan",
      },
      {
        id: "vishesh",
        tierLabel: "लोकप्रिय विकल्प",
        name: "विशेष हवन",
        dakshina: "₹5,600",
        duration: "लगभग 1.5 घंटे",
        pandits: "1–2 आचार्य",
        mantraCount: "संपुटित विशेष मंत्र",
        bestFor: "रुके कार्यों की सिद्धि, मानसिक स्थिरता व बाधा शांति",
        highlights: [
          "यजमान समस्या के अनुसार विशेष संपुटित जाप",
          "नवग्रह व माँ बगलामुखी तंत्रोक्त आहुति",
          "संपूर्ण पूजन एवं हवन सामग्री सम्मिलित",
        ],
        linkedRitualId: "vishesh-havan",
      },
      {
        id: "mahavishesh",
        tierLabel: "41 जड़ी-बूटी • अनुशंसित",
        name: "महा विशेष हवन",
        dakshina: "₹11,700",
        duration: "लगभग 2 घंटे",
        pandits: "2–3 आचार्य",
        mantraCount: "41 दुर्लभ औषधियां",
        bestFor: "बड़े ग्रह दोष, व्यापार रुकावट व गहन संकट निवारण",
        highlights: [
          "41 दुर्लभ औषधीय जड़ी-बूटियों से महाआहुति",
          "षोडशोपचार व नवग्रह मंडल स्थापन पूजन",
          "प्रत्यक्ष या लाइव वीडियो संकल्प विकल्प",
        ],
        linkedRitualId: "mahavishesh-havan",
        featured: true,
      },
      {
        id: "lal-mirch",
        tierLabel: "51 औषधि • शत्रु व कोर्ट",
        name: "स्पेशल लाल मिर्च हवन",
        dakshina: "₹21,000",
        duration: "2.5 – 3 घंटे",
        pandits: "4 वैदिक पंडित",
        mantraCount: "51 औषधि + लाल मिर्च",
        bestFor: "प्रबल शत्रु बाधा, गुप्त विरोध एवं कोर्ट-कचहरी विजय हेतु",
        highlights: [
          "51 औषधियां, लाल मिर्च, बहेड़ा, सेमर व पलाश पुष्प",
          "4 आचार्यों द्वारा एक साथ स्तम्भन व विजय मंत्रोच्चार",
          "संकल्प व विवरण की 100% गोपनीयता",
        ],
        linkedRitualId: "shatru-badha-nivaran",
      },
      {
        id: "mahamantra-36k",
        tierLabel: "महाअनुष्ठान • 21 पंडित",
        name: "36,000 महामंत्र अनुष्ठान हवन",
        dakshina: "₹31,000",
        duration: "1 विशेष दिवस सत्र",
        pandits: "21 वैदिक पंडित",
        mantraCount: "36,000 जप + अर्चन अभिषेक",
        bestFor: "राजनीतिक सफलता, गंभीर मुकदमे व असाध्य कार्य सिद्धि",
        highlights: [
          "21 आचार्यों द्वारा 36,000 मूल मंत्रों का एकदिवसीय जाप",
          "पीताम्बरा अर्चन, अभिषेक एवं दशांश हवन पूर्णाहुति",
          "बड़ी परियोजना, चुनाव या जटिल बाधा हेतु अत्यंत प्रभावशाली",
        ],
        linkedRitualId: "rajneetik-vijay",
      },
      {
        id: "mahamantra-125k",
        tierLabel: "सर्वोच्च महायज्ञ • 35 पंडित",
        name: "1,25,000 महामंत्र अनुष्ठान हवन",
        dakshina: "₹51,000",
        duration: "विस्तृत महासत्र",
        pandits: "35 वैदिक पंडित",
        mantraCount: "1,25,000 सवा लाख जाप",
        bestFor: "संपूर्ण जीवन रक्षा कवच, महाविजय एवं सवा लाख अनुष्ठान",
        highlights: [
          "35 विद्वान पंडितों द्वारा सवा लाख (1,25,000) महामंत्र जप",
          "अर्चन, विशेष अभिषेक व भव्य महाहवन पूर्णाहुति",
          "नलखेड़ा सिद्ध पीठ का पूर्ण सात्विक-तांत्रिक महायज्ञ",
        ],
        linkedRitualId: "sarva-badha-nivaran",
      },
    ],
    catalogEyebrow: "संपूर्ण वैदिक सूची",
    catalogHeading: "12 विशेष हवन एवं समस्या समाधान अनुष्ठान",
    catalogSub:
      "श्रेणी के अनुसार फ़िल्टर करें या किसी भी अनुष्ठान पर क्लिक कर उसकी सामग्री व 4-चरणीय विधि देखें",
    filters: [
      { id: "all", label: "सभी अनुष्ठान (12)" },
      { id: "havan", label: "हवन व सर्व रक्षा" },
      { id: "victory", label: "शत्रु, कोर्ट व राजनीति" },
      { id: "prosperity", label: "धन, दोष व परिवार" },
    ],
    ritualFilterMap: {
      "vishesh-havan": "havan",
      "mahavishesh-havan": "havan",
      "sarva-badha-nivaran": "havan",
      "shatru-badha-nivaran": "victory",
      "court-kachahari-vijay": "victory",
      "rajneetik-vijay": "victory",
      padonnati: "victory",
      "karj-mukti": "prosperity",
      "lakshmi-prapti": "prosperity",
      "nazar-dosh": "prosperity",
      "kundli-dosh": "prosperity",
      "santan-prapti": "prosperity",
    },
    otherHeading: "अन्य उपलब्ध धार्मिक सेवाएं",
    otherServices: [
      "महामृत्युंजय जप एवं दीर्घायु शांति पाठ",
      "लखुन्दर तट व मंदिर परिसर में रुद्राभिषेक पूजा",
      "गृह प्रवेश, वास्तु शांति एवं प्रतिष्ठान शुभारंभ",
      "मंगल भात पूजन, कालसर्प व पितृ दोष शांति",
      "व्यक्तिगत कुंडली, हस्तरेखा व फेस रीडिंग परामर्श",
      "दूरस्थ यजमानों हेतु लाइव वीडियो ऑनलाइन संकल्प",
    ],
    faqHeading: "हवन व बुकिंग से जुड़े सामान्य प्रश्न",
    faqs: [
      {
        id: "faq-samagri",
        question: "क्या नलखेड़ा आने पर पूजा व हवन सामग्री साथ लानी होती है?",
        answer:
          "नहीं। सामान्य, विशेष, 41-औषधि व 51-औषधि लाल मिर्च हवन की समस्त शुद्ध सामग्री मंदिर व्यवस्था से ही उपलब्ध कराई जाती है।",
      },
      {
        id: "faq-online",
        question: "क्या ऑनलाइन वीडियो संकल्प प्रत्यक्ष हवन जितना ही फलदायी होता है?",
        answer:
          "जी हाँ। वैदिक परंपरा में यजमान का नाम, गोत्र और भाव-संकल्प प्रमुख होता है। लाइव वीडियो कॉल पर पंडित जी आपके सामने विधिवत संकल्प, आहुति व पूर्णाहुति कराते हैं।",
      },
      {
        id: "faq-timing",
        question: "हवन के लिए कितने दिन पहले बुकिंग करना उचित रहता है?",
        answer:
          "सामान्य व विशेष हवन के लिए 1–2 दिन पहले और 21 या 35 पंडितों वाले महामंत्र अनुष्ठान के लिए 3–5 दिन पूर्व तिथि सुरक्षित कराना श्रेष्ठ रहता है।",
      },
      {
        id: "faq-dakshina",
        question: "जिन अनुष्ठानों में 'संकल्प अनुसार' लिखा है उनकी दक्षिणा कैसे तय होती है?",
        answer:
          "कुंडली दोष, कर्ज मुक्ति या विशेष परिस्थिति की तीव्रता और जप संख्या देख कर पंडित जी पहले ही स्पष्ट जानकारी दे देते हैं — कोई छिपा शुल्क नहीं होता।",
      },
    ],
    bookBtn: "बुकिंग / परामर्श लें",
  },
  en: {
    eyebrow: "Scriptural Havan, Mahamantra Anushthan & Dosha Shanti",
    heading: "Vedic Puja, Havan & Sacred Anushthans",
    subHeading:
      "From Samanya Havan to 51-herb Lal Mirch Havan and 1,25,000 Mahamantra Anushthan — transparent Vidhi, timing, and Dakshina",
    modeInPersonLabel: "In-Person at Nalkheda Dham",
    modeOnlineLabel: "Online Live Video Sankalp",
    modeInPersonDesc:
      "Visit Maa Baglamukhi Mandir Campus in Nalkheda and sit directly at the Havan Vedi for personal Sankalp and Purnahuti. All Samagri is prepared on site.",
    modeOnlineDesc:
      "Cannot travel? Join live via video call as Vedic priests invoke your Name, Gotra, and Sankalp, perform the full Havan, and dispatch Prasad & Raksha Sutra.",
    tiersEyebrow: "Ritual Tiers Compared",
    tiersHeading: "Major Havan & Mahamantra Anushthan Tiers",
    tiersSub:
      "Choose an intensity level suited to your situation and review included priests, mantra count, and Samagri",
    panditsLabel: "Vedic Priests",
    durationLabel: "Duration",
    mantraLabel: "Focus / Samagri",
    tiers: [
      {
        id: "samanya",
        tierLabel: "Daily Peace & Start",
        name: "Samanya Havan & Pujan",
        dakshina: "₹2,450",
        duration: "Approx. 1 hour",
        pandits: "1 Acharya",
        mantraCount: "Vedic Ahuti Vidhi",
        bestFor: "Family peace, birthdays, and auspicious new beginnings",
        highlights: [
          "Ganesh Pujan, Pitambara invocation & Sankalp",
          "Pure cow ghee and authentic Havan Samidha",
          "Aarti and consecrated Raksha Sutra",
        ],
        linkedRitualId: "samanya-havan",
      },
      {
        id: "vishesh",
        tierLabel: "Popular Choice",
        name: "Vishesh Havan",
        dakshina: "₹5,600",
        duration: "Approx. 1.5 hours",
        pandits: "1–2 Acharyas",
        mantraCount: "Samputit Mantras",
        bestFor: "Unblocking stalled tasks, mental clarity & obstacle relief",
        highlights: [
          "Personalized Samputit chanting aligned with your goal",
          "Navagraha & Baglamukhi Tantric Ahuti offerings",
          "Complete Puja & Havan Samagri included",
        ],
        linkedRitualId: "vishesh-havan",
      },
      {
        id: "mahavishesh",
        tierLabel: "41 Herbs • Recommended",
        name: "Maha Vishesh Havan",
        dakshina: "₹11,700",
        duration: "Approx. 2 hours",
        pandits: "2–3 Acharyas",
        mantraCount: "41 Rare Herbs",
        bestFor: "Deep planetary doshas, business hurdles & heavy crises",
        highlights: [
          "Maha Ahuti with 41 rare sacred herbs & pure ghee",
          "Shodashopachar & Navagraha Mandal worship",
          "Both in-person and live video Sankalp supported",
        ],
        linkedRitualId: "mahavishesh-havan",
        featured: true,
      },
      {
        id: "lal-mirch",
        tierLabel: "51 Herbs • Enemy & Legal",
        name: "Special Lal Mirch Havan",
        dakshina: "₹21,000",
        duration: "2.5 – 3 hours",
        pandits: "4 Vedic Pandits",
        mantraCount: "51 Herbs + Red Chilli",
        bestFor: "Intense opposition, hidden hurdles & court-case victory",
        highlights: [
          "51 sacred herbs, red chilli, baheda, semar & palash flowers",
          "Synchronized Stambhan & Victory chanting by 4 priests",
          "100% confidentiality of devotee identity & Sankalp",
        ],
        linkedRitualId: "shatru-badha-nivaran",
      },
      {
        id: "mahamantra-36k",
        tierLabel: "Grand Anushthan • 21 Priests",
        name: "36,000 Mahamantra Anushthan",
        dakshina: "₹31,000",
        duration: "Full Day Session",
        pandits: "21 Vedic Pandits",
        mantraCount: "36,000 Japa + Abhishek",
        bestFor: "Political victory, critical legal matters & major breakthroughs",
        highlights: [
          "36,000 Baglamukhi root mantra recitations by 21 priests",
          "Pitambara Archan, Abhishek & Dashansh Havan Purnahuti",
          "High-impact collective spiritual energy",
        ],
        linkedRitualId: "rajneetik-vijay",
      },
      {
        id: "mahamantra-125k",
        tierLabel: "Supreme Mahayagya • 35 Priests",
        name: "1,25,000 Mahamantra Anushthan",
        dakshina: "₹51,000",
        duration: "Extended Grand Session",
        pandits: "35 Vedic Pandits",
        mantraCount: "1,25,000 Sawa Lakh Japa",
        bestFor: "Complete life shield, supreme victory & Sawa Lakh Sankalp",
        highlights: [
          "Sawa Lakh (1,25,000) Mahamantra Japa by 35 scholars",
          "Archan, sacred Abhishek & grand Maha Purnahuti",
          "Pinnacle Vedic-Tantric Mahayagya at Nalkheda Peeth",
        ],
        linkedRitualId: "sarva-badha-nivaran",
      },
    ],
    catalogEyebrow: "Complete Ritual Index",
    catalogHeading: "12 Specialized Havans & Dosha Remedies",
    catalogSub:
      "Filter by category or select any ritual to inspect Samagri & 4-step Vedic process",
    filters: [
      { id: "all", label: "All Rituals (12)" },
      { id: "havan", label: "Havan & Shield" },
      { id: "victory", label: "Legal, Enemy & Career" },
      { id: "prosperity", label: "Wealth, Dosha & Family" },
    ],
    ritualFilterMap: {
      "vishesh-havan": "havan",
      "mahavishesh-havan": "havan",
      "sarva-badha-nivaran": "havan",
      "shatru-badha-nivaran": "victory",
      "court-kachahari-vijay": "victory",
      "rajneetik-vijay": "victory",
      padonnati: "victory",
      "karj-mukti": "prosperity",
      "lakshmi-prapti": "prosperity",
      "nazar-dosh": "prosperity",
      "kundli-dosh": "prosperity",
      "santan-prapti": "prosperity",
    },
    otherHeading: "Additional Sacred Services",
    otherServices: [
      "Mahamrityunjaya Japa & Ayur Shanti Path",
      "Rudrabhishek Puja at Lakhundar Ghat & Mandir",
      "Griha Pravesh, Vastu Shanti & New Business Muhurat",
      "Mangal Bhaat Pujan, Kaalsarp & Pitra Dosha Shanti",
      "Personal Kundli, Palmistry & Face Reading Sessions",
      "Live Video Online Sankalp for Outstation Devotees",
    ],
    faqHeading: "Common Questions About Havan & Booking",
    faqs: [
      {
        id: "faq-samagri",
        question: "Do I need to bring my own Havan Samagri to Nalkheda?",
        answer:
          "No. Pure Samagri for Samanya, Vishesh, 41-herb, and 51-herb Lal Mirch Havans is arranged entirely by the Mandir desk.",
      },
      {
        id: "faq-online",
        question: "Is Live Online Video Sankalp as effective as attending in person?",
        answer:
          "Yes. In Vedic tradition, Sankalp with the devotee's Name, Gotra, and intention is primary. Pandit Ji performs live rituals on video call and dispatches Prasad.",
      },
      {
        id: "faq-timing",
        question: "How early should we book a Havan or Anushthan?",
        answer:
          "1–2 days in advance works well for Samanya/Vishesh Havans, and 3–5 days in advance for 21- or 35-priest Mahamantra Anushthans.",
      },
      {
        id: "faq-dakshina",
        question: "How is Dakshina decided for rituals marked 'As per Sankalp'?",
        answer:
          "After reviewing your Kundli or challenge, Pandit Ji clarifies the required Japa count and Dakshina upfront with zero hidden charges.",
      },
    ],
    bookBtn: "Book / Consult Now",
  },
};
