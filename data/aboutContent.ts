export interface AboutHighlightPillar {
  numeral: string;
  title: string;
  detail: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  name: string;
  location: string;
  paragraphs: string[];
  objectiveLabel: string;
  objectiveText: string;
  pillars: AboutHighlightPillar[];
  moreBtn: string;
  contactBtn: string;
}

export interface AboutAudioCue {
  paragraphIndex: number;
  startSec: number;
}

export interface AboutAudioTrack {
  src: string;
  durationSec: number;
  cues: AboutAudioCue[];
}

export const ABOUT_AUDIO_TRACKS: Record<"hi" | "en", AboutAudioTrack> = {
  hi: {
    src: "/audio/about-pandit-hi.mp3",
    durationSec: 75.67,
    cues: [
      { paragraphIndex: 0, startSec: 0 },
      { paragraphIndex: 1, startSec: 27.55 },
      { paragraphIndex: 2, startSec: 51.05 },
      { paragraphIndex: 3, startSec: 65.76 },
    ],
  },
  en: {
    src: "/audio/about-pandit-en.mp3",
    durationSec: 70.66,
    cues: [
      { paragraphIndex: 0, startSec: 0 },
      { paragraphIndex: 1, startSec: 26.11 },
      { paragraphIndex: 2, startSec: 48.22 },
      { paragraphIndex: 3, startSec: 61.82 },
    ],
  },
};

export const ABOUT_SECTION_DATA: Record<"hi" | "en", AboutSectionContent> = {
  hi: {
    eyebrow: "पंडित जी परिचय",
    heading: "About Pandit Ji",
    subHeading: "पंडित मुरली मनोहर शर्मा जी – ज्योतिषाचार्य एवं वैदिक साधक",
    name: "पंडित मुरली मनोहर शर्मा जी",
    location: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (म.प्र.)",
    paragraphs: [
      "नमस्कार, जय माँ बगलामुखी। मैं पंडित मुरली मनोहर शर्मा, माँ बगलामुखी सिद्ध पीठ, नलखेड़ा, मध्य प्रदेश में वैदिक विधि-विधान से पूजा, हवन और अनुष्ठान कराता हूँ। मुझे कुंडली विश्लेषण, हस्तरेखा और फेस रीडिंग का विशेष अनुभव है। मेरे द्वारा वास्तु पूजन, नवग्रह शांति, मंगल दोष, कालसर्प दोष और पितृ दोष निवारण की पूजा भी कराई जाती है।",
      "शत्रु बाधा से मुक्ति, कोर्ट कचहरी में विजय, राजनीति में सफलता, कर्ज मुक्ति और लक्ष्मी प्राप्ति के लिए यहाँ विशेष वैदिक हवन और अनुष्ठान किए जाते हैं। इनमें प्रसिद्ध लाल मिर्च हवन भी शामिल है, जिसमें 51 प्रकार की जड़ी-बूटियों, लाल मिर्च, बहेड़ा, सेमर और पलाश के फूलों का उपयोग विधि अनुसार किया जाता है।",
      "हर पूजा और अनुष्ठान पूरी श्रद्धा और वैदिक परंपरा के साथ कराया जाता है। आपकी जरूरत के अनुसार सामान्य हवन से लेकर विशेष और महाविशेष अनुष्ठान तक की पूरी व्यवस्था उपलब्ध है।",
    ],
    objectiveLabel: "हमारा उद्देश्य",
    objectiveText:
      "श्रद्धालुओं को सनातन वैदिक परंपरा के अनुसार पूजा, हवन और धार्मिक अनुष्ठान की सही और व्यवस्थित सेवा देना है।",
    pillars: [
      {
        numeral: "०१",
        title: "ज्योतिष एवं दोष निवारण",
        detail: "कुंडली, हस्तरेखा, फेस रीडिंग, वास्तु, नवग्रह, मंगल, कालसर्प व पितृ दोष शांति।",
      },
      {
        numeral: "०२",
        title: "विशेष हवन एवं सिद्धि",
        detail: "शत्रु बाधा, कोर्ट विजय, कर्ज मुक्ति, लक्ष्मी प्राप्ति व 51-औषधि लाल मिर्च हवन।",
      },
      {
        numeral: "०३",
        title: "शास्त्रोक्त व्यवस्था",
        detail: "श्रद्धालुओं की आवश्यकतानुसार सामान्य, विशेष व महा विशेष अनुष्ठान।",
      },
    ],
    moreBtn: "पूरा परिचय पढ़ें",
    contactBtn: "संपर्क करें",
  },
  en: {
    eyebrow: "Sacred Introduction",
    heading: "About Pandit Ji",
    subHeading: "Pandit Murli Manohar Sharma Ji – Astrologer & Vedic Sadhak",
    name: "Pandit Murli Manohar Sharma Ji",
    location: "Maa Baglamukhi Siddha Peeth, Nalkheda (M.P.)",
    paragraphs: [
      "Namaskar, Jai Maa Baglamukhi. I am Pandit Murli Manohar Sharma. I perform Vedic Puja, Havan, and sacred Anushthan at Maa Baglamukhi Siddha Peeth, Nalkheda in Madhya Pradesh. I specialize in Kundli analysis, Palmistry, and Face Reading, and conduct rituals including Vastu Pujan, Navagraha Shanti, Mangal Dosha, Kaalsarp Dosha, and Pitra Dosha Nivaran.",
      "Special Vedic Havans and Anushthan are performed here for protection from enemies, victory in court cases, political success, relief from debt, and Maa Lakshmi blessings. This includes our renowned Lal Mirch Havan, prepared authentically with 51 sacred herbs, red chilli, baheda, semar, and palash flowers.",
      "Every Puja and ritual is performed with pure devotion and Vedic discipline. From simple Samanya Havan to Vishesh and Mahavishesh Anushthan, all arrangements are customized according to your needs.",
    ],
    objectiveLabel: "Our Objective",
    objectiveText:
      "To serve devotees with authentic Puja, Havan, and Vedic ritual arrangements in accordance with Sanatan traditions.",
    pillars: [
      {
        numeral: "01",
        title: "Astrology & Dosha Shanti",
        detail: "Kundli, Palmistry, Face Reading, Vastu, Navagraha, Mangal, Kaalsarp & Pitra Dosh.",
      },
      {
        numeral: "02",
        title: "Special Havan & Remedies",
        detail: "Enemy protection, legal victory, debt relief, prosperity & 51-herb Lal Mirch Havan.",
      },
      {
        numeral: "03",
        title: "Scriptural Arrangements",
        detail: "Samanya, Vishesh, and Mahavishesh Anushthans tailored to devotee needs.",
      },
    ],
    moreBtn: "Read Full Profile",
    contactBtn: "Contact Us",
  },
};
