export interface PanditSpecialization {
  id: string;
  numeral: string;
  tabTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  symptoms: string[];
  methods: string[];
  linkedRitualId: string;
  linkedRitualLabel: string;
}

export interface ConsultationStep {
  stepNo: string;
  title: string;
  detail: string;
}

export interface PanditStatItem {
  value: string;
  label: string;
}

export interface PanditPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  lineageBadge: string;
  quote: string;
  stats: PanditStatItem[];
  introHeading: string;
  introParagraphs: string[];
  masteryEyebrow: string;
  masteryHeading: string;
  masterySub: string;
  specializations: PanditSpecialization[];
  workflowEyebrow: string;
  workflowHeading: string;
  workflowSub: string;
  workflowSteps: ConsultationStep[];
  sankalpTitle: string;
  sankalpDesc: string;
  bookBtn: string;
  callBtn: string;
}

export const PANDIT_PAGE_DATA: Record<"hi" | "en", PanditPageContent> = {
  hi: {
    eyebrow: "ज्योतिषाचार्य एवं वैदिक साधक • नलखेड़ा",
    heading: "पंडित मुरली मनोहर शर्मा जी",
    subHeading:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में सनातन वैदिक एवं तंत्रोक्त विधि से पूजा, हवन, कुंडली विश्लेषण और संकल्प सेवा",
    lineageBadge: "पिता श्री दुर्गा प्रसाद शर्मा • वैदिक परंपरा",
    quote:
      "“धर्म, सच्ची श्रद्धा और शास्त्रोक्त विधि से किया गया संकल्प ही जीवन के कठिनतम संकटों का समाधान बनता है।”",
    stats: [
      { value: "12+", label: "प्रमुख वैदिक अनुष्ठान" },
      { value: "51", label: "दुर्लभ हवन औषधियां" },
      { value: "प्रत्यक्ष + ऑनलाइन", label: "दोनों माध्यम उपलब्ध" },
    ],
    introHeading: "जीवन परिचय एवं साधना पथ",
    introParagraphs: [
      "पंडित मुरली मनोहर शर्मा जी (पिता श्री दुर्गा प्रसाद शर्मा) माँ बगलामुखी सिद्ध पीठ, नलखेड़ा (मध्य प्रदेश) के निष्ठावान वैदिक आचार्य एवं ज्योतिषाचार्य हैं। वर्षों से वे देश-विदेश से आने वाले श्रद्धालुओं के लिए शास्त्रोक्त हवन, विशेष महापूजा और दोष निवारण अनुष्ठान संपन्न करा रहे हैं।",
      "केवल कर्मकांड ही नहीं, बल्कि यजमान की जन्मकुंडली, हस्तरेखा और मुख-मुद्रा (फेस रीडिंग) का सूक्ष्म अध्ययन कर वे सही समस्या की जड़ तक पहुँचते हैं — ताकि अनावश्यक उपायों के बजाय सटीक वैदिक समाधान मिल सके।",
      "चाहे नलखेड़ा मंदिर परिसर में प्रत्यक्ष उपस्थित होकर हवन कराना हो या दूर बैठे परिवार के लिए लाइव वीडियो कॉल द्वारा संकल्प लेना हो, प्रत्येक अनुष्ठान पूर्ण शुद्धता व गोपनीयता के साथ कराया जाता है।",
    ],
    masteryEyebrow: "चतुर्मुखी वैदिक दक्षता",
    masteryHeading: "पंडित जी की 4 प्रमुख विशेषज्ञताएं",
    masterySub:
      "किसी भी विधा को चुनें और जानें कि पंडित जी किस प्रकार सटीक विश्लेषण व हवन मार्गदर्शन करते हैं",
    specializations: [
      {
        id: "kundli",
        numeral: "०१",
        tabTitle: "कुंडली विश्लेषण",
        title: "जन्मकुंडली एवं ग्रह दशा अध्ययन",
        subtitle: "मंगल, कालसर्प, पितृ व नवग्रह दोष की सटीक पहचान",
        summary:
          "जन्म तिथि, समय और स्थान के आधार पर लग्न, महादशा, अंतरदशा तथा ग्रह-योग का गहन विश्लेषण कर निर्धारित किया जाता है कि कौन-सा शांति पाठ या हवन शीघ्र फलदायी होगा।",
        symptoms: ["विवाह व संतान विलंब", "नौकरी में अस्थिरता", "मंगल / कालसर्प दोष", "पितृ दोष"],
        methods: [
          "मांगलिक, कालसर्प व पितृ दोष की मूल वजह की जांच",
          "व्यापार, नौकरी, पदोन्नति व संतान योग का स्पष्ट आकलन",
          "अनावश्यक रत्न या खर्च के बजाय सरल वैदिक उपाय",
        ],
        linkedRitualId: "kundli-dosh",
        linkedRitualLabel: "कुंडली दोष अनुष्ठान देखें",
      },
      {
        id: "havan-tantra",
        numeral: "०२",
        tabTitle: "हवन व तांत्रिक विधि",
        title: "51-औषधि लाल मिर्च एवं विशेष हवन",
        subtitle: "माँ बगलामुखी स्तम्भन व कार्य सिद्धि विधान",
        summary:
          "माँ बगलामुखी सिद्ध पीठ की विशिष्ट परंपरा के अनुसार सामान्य हवन से लेकर 41-जड़ी-बूटी महाविशेष हवन और 51-औषधि लाल मिर्च हवन तक शास्त्रोक्त रीति से संपन्न कराए जाते हैं।",
        symptoms: ["शत्रु व गुप्त विरोध", "कोर्ट-कचहरी मुकदमे", "राजनीतिक अवरोध", "गंभीर बाधा शमन"],
        methods: [
          "लाल मिर्च, बहेड़ा, सेमर, पलाश पुष्प व शुद्ध गोघृत आहुति",
          "शत्रु बाधा शमन, कोर्ट-कचहरी विजय व राजनीतिक सफलता",
          "यजमान के नाम व गोत्र से व्यक्तिगत संपुटित मंत्रोच्चार",
        ],
        linkedRitualId: "shatru-badha-nivaran",
        linkedRitualLabel: "शत्रु बाधा / लाल मिर्च हवन",
      },
      {
        id: "palmistry",
        numeral: "०३",
        tabTitle: "हस्तरेखा एवं फेस रीडिंग",
        title: "सामुद्रिक शास्त्र, हस्तरेखा व मुख-मुद्रा परीक्षा",
        subtitle: "बिना जन्म-समय वाले यजमानों के लिए सटीक मार्गदर्शन",
        summary:
          "अनेक श्रद्धालुओं के पास सटीक जन्म समय उपलब्ध नहीं होता। ऐसे में हस्तरेखा की भाग्य, आयु व धन रेखाओं तथा सामुद्रिक फेस रीडिंग द्वारा स्थिति और बाधा का विश्लेषण किया जाता है।",
        symptoms: ["बिना जन्म-समय मार्गदर्शन", "नजर व नकारात्मक प्रभाव", "निर्णय लेने में भ्रम", "मानसिक अशांति"],
        methods: [
          "हथेली के पर्वत, रेखाएं व तात्कालिक अवरोधों का परीक्षण",
          "नजर दोष, मानसिक तनाव व नकारात्मक प्रभाव की पहचान",
          "व्यक्तिगत परिस्थिति के अनुरूप सरल संकल्प व रक्षा सूत्र",
        ],
        linkedRitualId: "nazar-dosh",
        linkedRitualLabel: "नजर व सर्व बाधा निवारण",
      },
      {
        id: "vastu-lakshmi",
        numeral: "०४",
        tabTitle: "वास्तु व आर्थिक सिद्धि",
        title: "वास्तु संतुलन, कर्ज मुक्ति व लक्ष्मी अनुष्ठान",
        subtitle: "व्यापार वृद्धि, धन स्थिरता व गृह शांति",
        summary:
          "घर या प्रतिष्ठान के वास्तु असंतुलन, लगातार व्यापारिक हानि या रुके हुए धन के लिए वैदिक वास्तु पूजन, कनकधारा/श्रीसूक्त आहुति एवं कर्ज मुक्ति हवन का विधान किया जाता है।",
        symptoms: ["बढ़ता व्यापारिक कर्ज", "अटका हुआ भुगतान", "दुकान/घर में अशांति", "नया कार्य मुहूर्त"],
        methods: [
          "गृह व दुकान में सकारात्मक ऊर्जा संचार हेतु वास्तु शांति",
          "अटके भुगतान और कर्ज से राहत के लिए विशेष संकल्प",
          "नए कार्य या प्रतिष्ठान शुभारंभ हेतु शुभ मुहूर्त निर्णय",
        ],
        linkedRitualId: "karj-mukti",
        linkedRitualLabel: "कर्ज मुक्ति हवन देखें",
      },
    ],
    workflowEyebrow: "सरल व पारदर्शी प्रक्रिया",
    workflowHeading: "संपर्क से पूर्णाहुति तक 4 चरण",
    workflowSub:
      "बिना किसी भ्रम के — सीधे पंडित जी से बात कर सही दिन, सामग्री और विधि तय होती है।",
    workflowSteps: [
      {
        stepNo: "01",
        title: "सीधा संवाद व समस्या वर्णन",
        detail:
          "फ़ोन या WhatsApp पर अपनी परिस्थिति, कुंडली विवरण या प्रश्न सीधे पंडित जी के साथ साझा करें।",
      },
      {
        stepNo: "02",
        title: "शास्त्रोक्त अनुष्ठान निर्धारण",
        detail:
          "आवश्यकता अनुसार सामान्य, विशेष, लाल मिर्च या दोष शांति हवन व शुभ तिथि का चयन किया जाता है।",
      },
      {
        stepNo: "03",
        title: "संपूर्ण सामग्री व वेदी व्यवस्था",
        detail:
          "शुद्ध समिधा, औषधियां, घी और पूजन सामग्री मंदिर व्यवस्था से ही तैयार रहती है — आपको भटकना नहीं पड़ता।",
      },
      {
        stepNo: "04",
        title: "प्रत्यक्ष या लाइव संकल्प पूर्णाहुति",
        detail:
          "नलखेड़ा धाम में प्रत्यक्ष उपस्थिति अथवा वीडियो कॉल पर लाइव संकल्प के साथ हवन व रक्षा सूत्र प्रदान होता है।",
      },
    ],
    sankalpTitle: "व्यक्तिगत परामर्श एवं पूजा निर्धारण",
    sankalpDesc:
      "किसी भी अनुष्ठान से पहले पंडित जी से परामर्श लेकर जानें कि आपकी परिस्थिति के लिए कौन-सी विधि सर्वोत्तम है।",
    bookBtn: "पंडित जी से बुकिंग करें",
    callBtn: "सीधे कॉल करें",
  },
  en: {
    eyebrow: "Vedic Astrologer & Sadhak • Nalkheda",
    heading: "Pandit Murli Manohar Sharma Ji",
    subHeading:
      "Authentic Vedic & Tantric Puja, Havan, Kundli consultation and live Sankalp at Maa Baglamukhi Siddha Peeth, Nalkheda",
    lineageBadge: "S/o Shri Durga Prasad Sharma • Sanatan Tradition",
    quote:
      "“A Sankalp taken with pure faith, Dharma, and authentic scriptural discipline transforms even the toughest obstacles into calm victory.”",
    stats: [
      { value: "12+", label: "Sacred Vedic Rituals" },
      { value: "51", label: "Rare Havan Herbs" },
      { value: "In-Person + Live", label: "Both Sankalp Modes" },
    ],
    introHeading: "Sacred Lineage & Spiritual Journey",
    introParagraphs: [
      "Pandit Murli Manohar Sharma Ji (S/o Shri Durga Prasad Sharma) serves at Maa Baglamukhi Siddha Peeth, Nalkheda (Madhya Pradesh). For years, he has guided devotees from across India and abroad with authentic Vedic Havans, Maha Anushthans, and Dosha Nivaran rituals.",
      "Beyond performing rituals, he closely studies each devotee's Janam Kundli, Palmistry, and Face Reading to diagnose the root imbalance—ensuring clear, purposeful Vedic guidance without unnecessary remedies.",
      "Whether visiting Nalkheda Dham in person or joining remotely through a live video Sankalp, every ritual is conducted with strict purity, scriptural accuracy, and complete confidentiality.",
    ],
    masteryEyebrow: "Fourfold Vedic Mastery",
    masteryHeading: "4 Core Areas of Specialization",
    masterySub:
      "Select any discipline below to explore how Pandit Ji diagnoses and guides each ritual",
    specializations: [
      {
        id: "kundli",
        numeral: "01",
        tabTitle: "Kundli Reading",
        title: "Janam Kundli & Planetary Analysis",
        subtitle: "Accurate diagnosis of Mangal, Kaalsarp, Pitra & Navagraha Dosha",
        summary:
          "Using exact birth date, time, and birthplace, lagna charts and planetary dashas are studied to recommend only the genuinely required Shanti or Havan.",
        symptoms: ["Marriage or Santan delay", "Career instability", "Mangal / Kaalsarp Dosha", "Pitra Dosha"],
        methods: [
          "Root-cause check for Mangal, Kaalsarp & Pitra Dosha",
          "Clear guidance for career, business growth & family harmony",
          "Authentic scriptural remedies without unnecessary expenses",
        ],
        linkedRitualId: "kundli-dosh",
        linkedRitualLabel: "Explore Kundli Dosha Havan",
      },
      {
        id: "havan-tantra",
        numeral: "02",
        tabTitle: "Vedic & Lal Mirch Havan",
        title: "51-Herb Lal Mirch & Vishesh Havan",
        subtitle: "Maa Baglamukhi Stambhan & Karya Siddhi Vidhi",
        summary:
          "Following Nalkheda Siddha Peeth traditions, rituals range from Samanya Havan and 41-herb Mahavishesh Havan to the renowned 51-herb Lal Mirch Havan.",
        symptoms: ["Hidden opposition", "Long legal battles", "Political hurdles", "Severe crisis shield"],
        methods: [
          "Authentic offerings of red chilli, baheda, semar, palash & pure cow ghee",
          "Protection from hidden opposition, court disputes & setbacks",
          "Personalized Samputit mantra chanting with devotee Gotra & Sankalp",
        ],
        linkedRitualId: "shatru-badha-nivaran",
        linkedRitualLabel: "Explore Enemy & Legal Shield",
      },
      {
        id: "palmistry",
        numeral: "03",
        tabTitle: "Palmistry & Face Reading",
        title: "Samudrika Shastra, Hasta Rekha & Face Reading",
        subtitle: "Clear guidance even when exact birth time is unavailable",
        summary:
          "Many devotees do not have exact birth records. Through traditional palmistry lines and Samudrika face reading, current obstacles and energetic blocks are identified accurately.",
        symptoms: ["No exact birth time", "Nazar & negative aura", "Mental restlessness", "Unclear decisions"],
        methods: [
          "Examination of palm mounts, fate lines & current challenges",
          "Identification of Nazar Dosha and negative environmental impact",
          "Tailored protective Sankalp & energized Raksha Sutra",
        ],
        linkedRitualId: "nazar-dosh",
        linkedRitualLabel: "Explore Nazar & Obstacle Relief",
      },
      {
        id: "vastu-lakshmi",
        numeral: "04",
        tabTitle: "Vastu & Prosperity",
        title: "Vastu Harmony, Debt Relief & Lakshmi Anushthan",
        subtitle: "Business stability, financial recovery & home peace",
        summary:
          "For residential or workplace Vastu imbalance, ongoing losses, or stalled payments, specialized Vastu Shanti, Sri Sukta Ahuti, and Karj Mukti Havans are conducted.",
        symptoms: ["Mounting business debt", "Stalled payments", "Workplace tension", "Venture Muhurat"],
        methods: [
          "Vastu Shanti rituals for homes, offices, and shops",
          "Focused Sankalp for debt relief and blocked recovery",
          "Auspicious Muhurat selection before new ventures",
        ],
        linkedRitualId: "karj-mukti",
        linkedRitualLabel: "Explore Debt Relief Ritual",
      },
    ],
    workflowEyebrow: "Clear & Guided Process",
    workflowHeading: "From Consultation to Purnahuti in 4 Steps",
    workflowSub:
      "Direct communication with Pandit Ji ensures full clarity on date, Samagri, and Vedic vidhi.",
    workflowSteps: [
      {
        stepNo: "01",
        title: "Direct Call or WhatsApp Discussion",
        detail:
          "Share your birth details, situation, or questions directly with Pandit Ji for confidential review.",
      },
      {
        stepNo: "02",
        title: "Selecting the Right Ritual & Muhurat",
        detail:
          "Based on your need, the right Havan type and auspicious date are finalized transparently.",
      },
      {
        stepNo: "03",
        title: "Complete Temple Samagri Preparation",
        detail:
          "Pure wood, herbs, ghee, and altar items are arranged directly by the Mandir desk.",
      },
      {
        stepNo: "04",
        title: "In-Person or Live Video Purnahuti",
        detail:
          "Attend in Nalkheda or join via live video Sankalp and receive blessed Raksha Sutra.",
      },
    ],
    sankalpTitle: "Schedule Your Consultation & Sankalp",
    sankalpDesc:
      "Speak directly with Pandit Murli Manohar Sharma Ji to understand which Vedic ritual fits your situation best.",
    bookBtn: "Book with Pandit Ji",
    callBtn: "Call Directly",
  },
};
