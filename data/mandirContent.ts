export interface MandirChapter {
  id: string;
  numeral: string;
  tabLabel: string;
  title: string;
  eraTag: string;
  description: string;
  points: string[];
}

export interface MandirTimingSlot {
  id: string;
  windowLabel: string;
  title: string;
  detail: string;
}

export interface MandirCampusSpot {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  image: string;
}

export interface MandirPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  quickFacts: string[];
  chaptersEyebrow: string;
  chaptersHeading: string;
  chaptersSub: string;
  chapters: MandirChapter[];
  campusEyebrow: string;
  campusHeading: string;
  campusSub: string;
  campusSpots: MandirCampusSpot[];
  timingsEyebrow: string;
  timingsHeading: string;
  timingsNote: string;
  timings: MandirTimingSlot[];
  etiquetteTitle: string;
  etiquetteList: string[];
  bookCtaTitle: string;
  bookCtaSub: string;
  bookBtn: string;
  travelBtn: string;
}

export const MANDIR_PAGE_DATA: Record<"hi" | "en", MandirPageContent> = {
  hi: {
    eyebrow: "त्रिगुणात्मक महाशक्ति सिद्ध पीठ • आगर मालवा (म.प्र.)",
    heading: "माँ बगलामुखी मंदिर, नलखेड़ा धाम",
    subHeading:
      "लखुन्दर नदी के पावन तट पर स्थित विश्व प्रसिद्ध महाभारत कालीन सिद्ध पीठ — जहाँ हर पीत आहुति शत्रु बाधा, भय और संकट को शांत करती है",
    quickFacts: [
      "दस महाविद्याओं में अष्टम महाविद्या",
      "त्रिशक्ति स्वरूप विराजमान प्रतिमा",
      "लखुन्दर नदी का पावन तपो-तट",
    ],
    chaptersEyebrow: "पावन इतिहास एवं आध्यात्मिक महत्व",
    chaptersHeading: "नलखेड़ा सिद्ध पीठ की तीन दिव्य गाथाएं",
    chaptersSub:
      "मंदिर के पौराणिक महत्व, भौगोलिक तपःस्थली और पीताम्बरा स्वरूप को क्रमशः समझें",
    chapters: [
      {
        id: "mahabharat",
        numeral: "०१",
        tabLabel: "महाभारत कालीन स्थापना",
        title: "युधिष्ठिर द्वारा त्रिशक्ति माँ की स्थापना",
        eraTag: "द्वापर युग • महाभारत प्रसंग",
        description:
          "मान्यता है कि कुरुक्षेत्र युद्ध में विजय और कौरव सेना के महाबल से रक्षा हेतु भगवान श्रीकृष्ण की प्रेरणा से धर्मराज युधिष्ठिर ने लखुन्दर नदी तट पर माँ बगलामुखी की यह दिव्य प्रतिमा स्थापित कर अनुष्ठान किया था।",
        points: [
          "गर्भ-गृह में माँ मध्य में बगलामुखी, बायीं ओर महाकाली तथा दायीं ओर महालक्ष्मी स्वरूप में त्रिगुणात्मक विराजमान हैं।",
          "यह भारत की उन गिने-चुने स्वयंभू व सिद्ध पीठों में से एक है जहाँ बिना विस्तृत आडंबर के केवल भाव व मंत्र से सिद्धि मिलती है।",
          "सदियाँ बीतने के बाद भी यहाँ की अग्नि-वेदी व उपासना परंपरा अक्षुण्ण बनी हुई है।",
        ],
      },
      {
        id: "lakhundar",
        numeral: "०२",
        tabLabel: "लखुन्दर व तपोभूमि",
        title: "श्मशान एवं लखुन्दर नदी का संगम तट",
        eraTag: "प्राचीन तांत्रिक तपोस्थली",
        description:
          "नलखेड़ा मंदिर की विशिष्टता इसका भौगोलिक स्थान है — एक ओर निर्मल लखुन्दर (लक्ष्मण) नदी प्रवाहित होती है और दूसरी ओर प्राचीन श्मशान स्थली है। शास्त्रों में नदी व श्मशान संगम पर स्थित पीठ को अत्यंत जाग्रत माना गया है।",
        points: [
          "देशभर से साधक, आचार्य और श्रद्धालु यहाँ शांत साधना व हवन अनुष्ठान हेतु पधारते हैं।",
          "प्राचीन शिलाएं, दीप-स्तंभ और यज्ञशाला परिसर में सहज आध्यात्मिक ऊर्जा की अनुभूति कराते हैं।",
          "नवरात्रि व गुप्त नवरात्रि में यहाँ अखंड हवन एवं महाआरती का विशेष महत्व होता है।",
        ],
      },
      {
        id: "pitambara",
        numeral: "०३",
        tabLabel: "पीताम्बरा स्वरूप",
        title: "पीले पुष्प, हल्दी व स्तम्भन शक्ति का रहस्य",
        eraTag: "अष्टम महाविद्या • पीताम्बरा",
        description:
          "माँ बगलामुखी को 'पीताम्बरा' कहा जाता है क्योंकि उन्हें पीला रंग अत्यंत प्रिय है। पीला रंग गुरु बृहस्पति, बुद्धि, सत्य और निर्णायक विवेक का प्रतीक है जो अकारण विरोध व नकारात्मक वेग को स्तम्भित करता है।",
        points: [
          "यहाँ पूजा में पीले पुष्प (कनेर/गेंदा), हल्दी की गांठ, पीले वस्त्र और बेसन के लड्डू अर्पित किए जाते हैं।",
          "माँ की स्तम्भन शक्ति गलत आरोप, शत्रु भय, वाणी दोष और कोर्ट बाधाओं को शांत करने वाली मानी जाती है।",
          "सात्विक व वैदिक विधि से किया गया हवन परिवार को अभय और आत्मविश्वास प्रदान करता है।",
        ],
      },
    ],
    campusEyebrow: "धाम परिसर दर्शन",
    campusHeading: "मंदिर के प्रमुख पावन स्थल",
    campusSub:
      "किसी भी स्थल पर क्लिक करें और नलखेड़ा धाम के उस दिव्य भाग का दर्शन व महत्व जानें",
    campusSpots: [
      {
        id: "garbhagriha",
        title: "मुख्य गर्भ-गृह व पीताम्बरा दर्शन",
        subtitle: "माँ बगलामुखी, महाकाली व महालक्ष्मी त्रिशक्ति प्रतिमा",
        detail:
          "मंदिर के मुख्य गर्भ-गृह में पीताम्बर वस्त्रों और स्वर्ण-पुष्पों से सुशोभित माँ बगलामुखी के अद्भुत दर्शन होते हैं, जहाँ प्रातः व सायं विशेष श्रृंगार किया जाता है।",
        image: "/images/maa-baglamukhi.png",
      },
      {
        id: "mukhya-mandir",
        title: "मुख्य मंदिर प्रांगण एवं शिखर",
        subtitle: "पीत ध्वजा व भक्तिमय परिक्रमा स्थल",
        detail:
          "पीली पताकाओं से सुशोभित मुख्य मंदिर प्रांगण में दिनभर 'ॐ ह्लीं बगलामुखी' मंत्र की गूंज और श्रद्धालुओं की पंक्तिबद्ध दर्शन व्यवस्था रहती है।",
        image: "/images/dham-mukhya-mandir.jpg",
      },
      {
        id: "yagyashala",
        title: "सिद्ध हवन कुंड व यज्ञशाला",
        subtitle: "विशाल आहुति वेदी एवं अनुष्ठान परिसर",
        detail:
          "मंदिर परिसर की यज्ञशाला में पंडित मुरली मनोहर शर्मा जी के सान्निध्य में सामान्य से लेकर 51-औषधि लाल मिर्च हवन व महामंत्र अनुष्ठान संपन्न किए जाते हैं।",
        image: "/images/dham-stambh-aangan.jpg",
      },
      {
        id: "lakhundar-ghat",
        title: "पावन लखुन्दर नदी तट",
        subtitle: "मंदिर के समीप शांत जल व तपो-तट",
        detail:
          "अनुष्ठान से पूर्व कई श्रद्धालु पावन लखुन्दर नदी के तट पर आचमन व प्रकृति की शांति का अनुभव करते हैं।",
        image: "/images/dham-lakhundar-river.jpg",
      },
    ],
    timingsEyebrow: "दैनिक समय-सारणी व मर्यादा",
    timingsHeading: "दर्शन, आरती एवं हवन सत्र",
    timingsNote:
      "नोट: नवरात्रि, अष्टमी, चतुर्दशी एवं विशेष पर्वों पर दर्शन व हवन समय में मंदिर ट्रस्ट अनुसार विस्तार होता है।",
    timings: [
      {
        id: "morning",
        windowLabel: "प्रातः 05:30 – 07:30",
        title: "प्रातः श्रृंगार एवं मंगल आरती",
        detail: "गर्भ-गृह पट खुलने के बाद पीताम्बर श्रृंगार, अभिषेक व मंगल आरती दर्शन।",
      },
      {
        id: "havan-day",
        windowLabel: "प्रातः 08:00 – सायं 06:30",
        title: "हवन, संकल्प व विशेष अनुष्ठान सत्र",
        detail: "पूर्व बुक किए गए यजमानों हेतु पंडित जी द्वारा वेदी पूजन, मंत्र जाप व आहुति।",
      },
      {
        id: "evening",
        windowLabel: "रात्रि 07:30 – 09:00",
        title: "संध्या महाआरती व शयन दर्शन",
        detail: "ढोल-नगाड़ों के साथ भव्य संध्या आरती, पुष्प अर्पण एवं रात्रि विश्राम।",
      },
    ],
    etiquetteTitle: "श्रद्धालुओं हेतु उपयोगी सुझाव",
    etiquetteList: [
      "हवन में सम्मिलित होते समय पीले या स्वच्छ सात्विक वस्त्र पहनना अत्यंत शुभ माना जाता है।",
      "विशेष हवन या 21/35 पंडित अनुष्ठान के लिए यात्रा से पहले ही तिथि व समय सुनिश्चित करा लें।",
      "मुख्य गर्भ-गृह के भीतर फोटोग्राफी वर्जित है — परिसर नियमों का सम्मान करें।",
    ],
    bookCtaTitle: "नलखेड़ा धाम में हवन या दर्शन योजना बना रहे हैं?",
    bookCtaSub:
      "हवन स्लॉट बुक करें या उज्जैन, इंदौर व आगर से मंदिर पहुँचने का पूरा रूट देखें।",
    bookBtn: "हवन स्लॉट बुक करें",
    travelBtn: "मंदिर मार्ग व दूरी देखें",
  },
  en: {
    eyebrow: "Siddha Mahashakti Peeth • Agar Malwa (M.P.)",
    heading: "Maa Baglamukhi Mandir, Nalkheda Dham",
    subHeading:
      "Ancient Mahabharata-era Siddha Peeth along the sacred Lakhundar River — revered for dissolving opposition, fear, and stubborn obstacles",
    quickFacts: [
      "8th of the Ten Mahavidyas",
      "Trishakti Swayambhu Sanctum",
      "Sacred Lakhundar River Bank",
    ],
    chaptersEyebrow: "Sacred Heritage & Significance",
    chaptersHeading: "Three Pillars of Nalkheda Siddha Peeth",
    chaptersSub:
      "Explore the mythology, spiritual geography, and Pitambara symbolism of the Dham",
    chapters: [
      {
        id: "mahabharat",
        numeral: "01",
        tabLabel: "Mahabharata Origin",
        title: "Consecrated by Yudhishthira",
        eraTag: "Dwapara Yuga • Pandava Tradition",
        description:
          "According to sacred tradition, guided by Lord Sri Krishna before the Kurukshetra war, Dharmaraj Yudhishthira established Maa Baglamukhi on the banks of the Lakhundar River and performed protective Anushthan.",
        points: [
          "The sanctum houses the rare Trishakti form: Maa Baglamukhi in the center flanked by Mahakali and Mahalakshmi.",
          "Known across India as a deeply awakened Swayambhu Peeth where sincere mantra and faith grant clarity.",
          "Centuries later, the unbroken Vedic-Tantric fire tradition still thrives every morning.",
        ],
      },
      {
        id: "lakhundar",
        numeral: "02",
        tabLabel: "Lakhundar Sanctuary",
        title: "Confluence of River & Tapobhoomi",
        eraTag: "Ancient Sadhana Confluence",
        description:
          "Nalkheda Dham holds rare sacred geography — bounded on one side by the tranquil Lakhundar (Lakshman) River and adjoining an ancient meditation ground revered in Tantric scriptures.",
        points: [
          "Sadhaks, Acharyas, and families travel year-round for peaceful Havan and Sankalp rituals.",
          "Ancient stone pillars, Deep-Stambh, and Yagyashala radiate timeless serenity.",
          "Navratri and Gupt Navratri witness round-the-clock Havans and grand evening Aartis.",
        ],
      },
      {
        id: "pitambara",
        numeral: "03",
        tabLabel: "Pitambara Form",
        title: "Symbolism of Yellow & Stambhan Shakti",
        eraTag: "Pitambara • Stambhan Vidya",
        description:
          "Maa Baglamukhi is worshipped as 'Pitambara' — clad in radiant golden-yellow symbolizing Guru Brihaspati, wisdom, truth, and calm authority that halts harmful aggression.",
        points: [
          "Devotees offer yellow marigold/kaner garlands, turmeric roots, yellow attire, and besan prasad.",
          "Her Stambhan grace helps calm false allegations, court conflicts, and hidden opposition.",
          "Sattvic Vedic Havans instill inner fearlessness, steadiness, and right discernment.",
        ],
      },
    ],
    campusEyebrow: "Mandir Campus Tour",
    campusHeading: "Sacred Spaces Within Nalkheda Dham",
    campusSub:
      "Select any shrine or spot below to view its visual darshan and ritual role",
    campusSpots: [
      {
        id: "garbhagriha",
        title: "Main Garbha-Griha & Pitambara Darshan",
        subtitle: "Maa Baglamukhi, Mahakali & Mahalakshmi Sanctum",
        detail:
          "At the heart of the temple resides Maa Pitambara adorned in radiant yellow silk and marigold garlands, with morning and evening Shringar.",
        image: "/images/maa-baglamukhi.png",
      },
      {
        id: "mukhya-mandir",
        title: "Main Courtyard & Shikhara",
        subtitle: "Saffron-yellow flags & Parikrama corridor",
        detail:
          "Beneath fluttering yellow banners, the courtyard resonates continuously with Baglamukhi mantras and peaceful queues of devotees.",
        image: "/images/dham-mukhya-mandir.jpg",
      },
      {
        id: "yagyashala",
        title: "Sacred Yagyashala & Havan Kund",
        subtitle: "Dedicated altars for Vedic & Tantric Havans",
        detail:
          "Within the Yagyashala complex, Pandit Murli Manohar Sharma Ji performs Samanya, 41-herb Mahavishesh, and 51-herb Lal Mirch Havans.",
        image: "/images/dham-stambh-aangan.jpg",
      },
      {
        id: "lakhundar-ghat",
        title: "Lakhundar River Ghat",
        subtitle: "Serene river bank beside the Mandir",
        detail:
          "Before entering Sankalp, many visiting devotees pause along the quiet waters of the Lakhundar River for Achaman and reflection.",
        image: "/images/dham-lakhundar-river.jpg",
      },
    ],
    timingsEyebrow: "Daily Schedule & Etiquette",
    timingsHeading: "Darshan, Aarti & Havan Hours",
    timingsNote:
      "Note: During Navratri, Ashtami, and major festivals, Darshan and Aarti timings extend per temple trust schedule.",
    timings: [
      {
        id: "morning",
        windowLabel: "05:30 AM – 07:30 AM",
        title: "Morning Shringar & Mangala Aarti",
        detail: "Sanctum opening, Pitambara Abhishek, floral adornment & morning Aarti.",
      },
      {
        id: "havan-day",
        windowLabel: "08:00 AM – 06:30 PM",
        title: "Havan, Sankalp & Special Anushthan",
        detail: "Scheduled Vedic Havans, Mantra Japa, and Purnahuti led by Pandit Ji.",
      },
      {
        id: "evening",
        windowLabel: "07:30 PM – 09:00 PM",
        title: "Sandhya Maha-Aarti & Shayan Darshan",
        detail: "Traditional drum Aarti, evening floral offerings, and closing prayers.",
      },
    ],
    etiquetteTitle: "Helpful Notes for Visiting Devotees",
    etiquetteList: [
      "Wearing clean yellow or traditional attire is considered auspicious during Havan Sankalp.",
      "For Vishesh or 21/35-priest Anushthans, reserve your slot ahead of your travel date.",
      "Photography is strictly prohibited inside the main Garbha-Griha; kindly honor Mandir rules.",
    ],
    bookCtaTitle: "Planning Your Visit or Havan at Nalkheda Dham?",
    bookCtaSub:
      "Reserve your Havan slot or check driving distances from Ujjain, Indore, and Agar.",
    bookBtn: "Reserve Havan Slot",
    travelBtn: "View Route & Distance Guide",
  },
};
