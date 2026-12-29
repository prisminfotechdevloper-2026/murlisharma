export type TravelModeId = "road" | "train" | "air" | "timings";

export interface TravelRouteOption {
  id: string;
  origin: string;
  distanceKm: string;
  duration: string;
  via: string;
  tip: string;
}

export interface TravelModeTab {
  id: TravelModeId;
  label: string;
  headline: string;
  summary: string;
  routes: TravelRouteOption[];
}

export interface PilgrimSuggestion {
  id: string;
  title: string;
  detail: string;
}

export interface ContactPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  quickCallLabel: string;
  quickWaLabel: string;
  quickMapLabel: string;
  formHeading: string;
  formSub: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  cityLabel: string;
  cityPlaceholder: string;
  pujaLabel: string;
  modeLabel: string;
  modeInPerson: string;
  modeOnline: string;
  dateLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitBtn: string;
  sendingBtn: string;
  validationError: string;
  redirectNotice: string;
  manualWaBtn: string;
  travelEyebrow: string;
  travelHeading: string;
  travelSub: string;
  destinationLabel: string;
  suggestionsHeading: string;
  travelModes: TravelModeTab[];
  suggestions: PilgrimSuggestion[];
}

export const CONTACT_CONTENT: Record<"hi" | "en", ContactPageContent> = {
  hi: {
    eyebrow: "संपर्क एवं ऑनलाइन / ऑफलाइन संकल्प बुकिंग",
    heading: "पंडित मुरली मनोहर शर्मा जी से जुड़ें",
    subHeading:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में पूजा, हवन व अनुष्ठान बुकिंग और मंदिर पहुँचने का संपूर्ण मार्गदर्शन",
    quickCallLabel: "सीधे कॉल करें",
    quickWaLabel: "WhatsApp चैट",
    quickMapLabel: "मंदिर लोकेशन (Maps)",
    formHeading: "पूजा / हवन बुकिंग फॉर्म (WhatsApp पर भेजें)",
    formSub:
      "अपना विवरण भरें — सबमिट करते ही पूरी जानकारी स्वतः तैयार होकर पंडित जी के WhatsApp पर खुल जाएगी।",
    nameLabel: "पूरा नाम *",
    namePlaceholder: "उदा. रोहित शर्मा",
    phoneLabel: "मोबाइल / WhatsApp नंबर *",
    phonePlaceholder: "उदा. 98XXXXXXXX",
    cityLabel: "शहर एवं राज्य",
    cityPlaceholder: "उदा. इंदौर, मध्य प्रदेश",
    pujaLabel: "पूजा / हवन का प्रकार चुनें",
    modeLabel: "संकल्प माध्यम",
    modeInPerson: "नलखेड़ा धाम (प्रत्यक्ष)",
    modeOnline: "ऑनलाइन वीडियो संकल्प",
    dateLabel: "संभावित तिथि (वैकल्पिक)",
    messageLabel: "समस्या या विशेष जानकारी",
    messagePlaceholder:
      "अपनी समस्या, गोत्र या किसी विशेष प्रश्न के बारे में लिखें...",
    submitBtn: "WhatsApp पर विवरण भेजें",
    sendingBtn: "WhatsApp तैयार हो रहा है...",
    validationError: "कृपया अपना नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    redirectNotice:
      "आपका बुकिंग संदेश WhatsApp पर तैयार है! यदि WhatsApp अपने-आप नहीं खुला हो तो नीचे बटन दबाएँ:",
    manualWaBtn: "WhatsApp अभी खोलें",
    travelEyebrow: "तीर्थ यात्रा एवं मार्गदर्शिका",
    travelHeading: "माँ बगलामुखी मंदिर, नलखेड़ा कैसे पहुँचें?",
    travelSub:
      "प्रमुख शहरों से दूरी (किमी), अनुमानित समय, नजदीकी रेलवे स्टेशन, एयरपोर्ट व जरूरी सुझाव",
    destinationLabel: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा",
    suggestionsHeading: "नलखेड़ा आने के लिए महत्वपूर्ण सुझाव",
    travelModes: [
      {
        id: "road",
        label: "सड़क मार्ग (Road)",
        headline: "प्रमुख शहरों से सड़क दूरी एवं समय",
        summary:
          "नलखेड़ा (जिला आगर मालवा, म.प्र.) अच्छी सड़कों से जुड़ा है। उज्जैन या इंदौर से टैक्सी द्वारा पहुँचना सबसे सुविधाजनक है।",
        routes: [
          {
            id: "ujjain-road",
            origin: "उज्जैन (Ujjain)",
            distanceKm: "~100 किमी",
            duration: "2 से 2.5 घंटे",
            via: "उज्जैन → आगर मालवा → नलखेड़ा",
            tip: "सबसे नजदीकी और लोकप्रिय मार्ग; महाकालेश्वर दर्शन के साथ आसानी से आ सकते हैं।",
          },
          {
            id: "indore-road",
            origin: "इंदौर (Indore)",
            distanceKm: "~155 किमी",
            duration: "3 से 3.5 घंटे",
            via: "इंदौर → देवास/उज्जैन → आगर → नलखेड़ा",
            tip: "सुबह निकलकर हवन उपरांत उसी दिन शाम तक आसानी से वापसी संभव है।",
          },
          {
            id: "bhopal-road",
            origin: "भोपाल (Bhopal)",
            distanceKm: "~182 किमी",
            duration: "लगभग 4 घंटे",
            via: "भोपाल → शाजापुर → सुसनेर/नलखेड़ा",
            tip: "निजी कार या कैब से सुगम राजमार्ग उपलब्ध है।",
          },
          {
            id: "kota-road",
            origin: "कोटा (Kota, Raj.)",
            distanceKm: "~191–230 किमी",
            duration: "4.5 से 5 घंटे",
            via: "कोटा → झालावाड़ → सोयत → आगर/नलखेड़ा",
            tip: "राजस्थान की ओर से आने वाले श्रद्धालुओं के लिए सीधा मार्ग।",
          },
        ],
      },
      {
        id: "train",
        label: "रेल मार्ग (Train)",
        headline: "नजदीकी प्रमुख रेलवे स्टेशन",
        summary:
          "नलखेड़ा में बड़ा रेलवे जंक्शन नहीं है। देशभर से आने के लिए उज्जैन जंक्शन सबसे उपयुक्त स्टेशन है, जहाँ से टैक्सी व बसें आसानी से मिलती हैं।",
        routes: [
          {
            id: "ujjain-rail",
            origin: "उज्जैन जंक्शन (UJN)",
            distanceKm: "~100 किमी",
            duration: "2 से 2.5 घंटे (टैक्सी/बस)",
            via: "दिल्ली, मुंबई, जयपुर व देश के सभी शहरों से सीधी ट्रेनें",
            tip: "सबसे श्रेष्ठ रेल विकल्प — स्टेशन के बाहर से ही नलखेड़ा के लिए कैब मिल जाती है।",
          },
          {
            id: "shajapur-rail",
            origin: "शाजापुर स्टेशन (SFY)",
            distanceKm: "~58 किमी",
            duration: "लगभग 1.5 घंटे",
            via: "नलखेड़ा से सबसे नजदीकी स्टेशनों में से एक",
            tip: "सीमित ट्रेनों का ठहराव; आने से पहले ट्रेन स्टॉपेज अवश्य जांच लें।",
          },
          {
            id: "maksi-rail",
            origin: "मक्सी जंक्शन (MKC)",
            distanceKm: "~65–70 किमी",
            duration: "1.5 से 2 घंटे",
            via: "भोपाल-उज्जैन एवं ग्वालियर रूट की कई ट्रेनें",
            tip: "मध्य प्रदेश व उत्तर भारत की कुछ एक्सप्रेस ट्रेनों के लिए अच्छा विकल्प।",
          },
          {
            id: "indore-rail",
            origin: "इंदौर जंक्शन (INDB)",
            distanceKm: "~156 किमी",
            duration: "3.5 घंटे",
            via: "प्रमुख सुपरफास्ट व वंदे भारत रेल संपर्क",
            tip: "यदि उज्जैन की सीधी ट्रेन न मिले तो इंदौर से कैब द्वारा आ सकते हैं।",
          },
        ],
      },
      {
        id: "air",
        label: "हवाई मार्ग (Flight)",
        headline: "नजदीकी एयरपोर्ट एवं टैक्सी सुविधा",
        summary:
          "बाहर से या विदेश से आने वाले श्रद्धालुओं के लिए इंदौर का देवी अहिल्याबाई होल्कर अंतर्राष्ट्रीय एयरपोर्ट सबसे पास है।",
        routes: [
          {
            id: "indore-air",
            origin: "इंदौर एयरपोर्ट (IDR)",
            distanceKm: "~155 किमी",
            duration: "3.5 से 4 घंटे (सीधी कैब)",
            via: "दिल्ली, मुंबई, बेंगलुरु, हैदराबाद, अहमदाबाद से सीधी उड़ानें",
            tip: "एयरपोर्ट से प्री-बुक टैक्सी लेकर सीधे नलखेड़ा मंदिर परिसर पहुँच सकते हैं।",
          },
          {
            id: "bhopal-air",
            origin: "भोपाल एयरपोर्ट (BHO)",
            distanceKm: "~190 किमी",
            duration: "4 से 4.5 घंटे",
            via: "राजा भोज एयरपोर्ट से सड़क मार्ग द्वारा",
            tip: "वैकल्पिक एयरपोर्ट विकल्प यदि इंदौर की फ्लाइट समय अनुकूल न हो।",
          },
        ],
      },
      {
        id: "timings",
        label: "दर्शन व समय (Timings)",
        headline: "मंदिर दर्शन, आरती व हवन समय सारिणी",
        summary:
          "माँ बगलामुखी सिद्ध पीठ वर्ष के सभी 365 दिन श्रद्धालुओं के लिए खुला रहता है। हवन व अनुष्ठान हेतु पूर्व बुकिंग सलाह दी जाती है।",
        routes: [
          {
            id: "darshan-time",
            origin: "सामान्य दर्शन समय",
            distanceKm: "प्रतिदिन खुला",
            duration: "सुबह 6:00 – रात 9:30",
            via: "नवरात्रि व विशेष पर्व पर रात 11:00 बजे तक",
            tip: "मंगला आरती लगभग 6:00 AM और संध्या आरती लगभग 7:30 PM पर होती है।",
          },
          {
            id: "havan-counter",
            origin: "हवन एवं अनुष्ठान समय",
            distanceKm: "365 दिन सेवा",
            duration: "सुबह 7:00 – रात 11:00",
            via: "पीताम्बरा हवन शाला, मंदिर परिसर",
            tip: "हवन में 1.5 से 3 घंटे लगते हैं, इसलिए पहले से स्लॉट बुक कर लेना श्रेष्ठ है।",
          },
        ],
      },
    ],
    suggestions: [
      {
        id: "crowd-tip",
        title: "किस दिन आना बेहतर रहता है?",
        detail:
          "मंगलवार और अमावस्या को दर्शन व हवन में बहुत भीड़ होती है। शांति से विस्तृत संकल्प व हवन हेतु सोमवार, बुधवार, गुरुवार या शुक्रवार को आना श्रेष्ठ है।",
      },
      {
        id: "taxi-tip",
        title: "राउंड-ट्रिप टैक्सी की सलाह",
        detail:
          "उज्जैन या इंदौर से आने पर वापसी वाली राउंड-ट्रिप टैक्सी लेना सुविधाजनक रहता है, क्योंकि हवन-पूजा में 1.5 से 3 घंटे का समय लगता है।",
      },
      {
        id: "dress-samagri",
        title: "पूजन सामग्री व वस्त्र नियम",
        detail:
          "समस्त वैदिक व औषधीय सामग्री यहीं मंदिर व्यवस्था से उपलब्ध कराई जाती है। माँ पीताम्बरा की पूजा में पीले या साफ पारंपरिक वस्त्र पहनना शुभ माना जाता है।",
      },
      {
        id: "online-tip",
        title: "यदि नलखेड़ा आना संभव न हो",
        detail:
          "जो भक्त दूर या विदेश में हैं, उनके लिए लाइव वीडियो कॉल द्वारा नाम-गोत्र संकल्प के साथ पूर्ण हवन व रक्षा सूत्र डाक से भेजने की सुविधा उपलब्ध है।",
      },
    ],
  },
  en: {
    eyebrow: "Contact & Sankalp Booking",
    heading: "Connect with Pandit Murli Manohar Sharma Ji",
    subHeading:
      "Book Puja, Havan or Online Sankalp at Maa Baglamukhi Siddha Peeth, Nalkheda — with complete travel & route guidance",
    quickCallLabel: "Direct Call",
    quickWaLabel: "WhatsApp Chat",
    quickMapLabel: "Mandir Maps",
    formHeading: "Puja / Havan Booking Form (Direct to WhatsApp)",
    formSub:
      "Fill in your details below — submitting prepares your structured request and redirects straight to Pandit Ji's WhatsApp.",
    nameLabel: "Full Name *",
    namePlaceholder: "e.g. Rohit Sharma",
    phoneLabel: "Phone / WhatsApp Number *",
    phonePlaceholder: "e.g. 98XXXXXXXX",
    cityLabel: "City & State",
    cityPlaceholder: "e.g. Indore, Madhya Pradesh",
    pujaLabel: "Select Puja / Havan Type",
    modeLabel: "Sankalp Mode",
    modeInPerson: "In-Person (Nalkheda Dham)",
    modeOnline: "Online Video Sankalp",
    dateLabel: "Preferred Date (Optional)",
    messageLabel: "Challenge or Special Request",
    messagePlaceholder:
      "Share your concern, Gotra, or any specific question...",
    submitBtn: "Send Details on WhatsApp",
    sendingBtn: "Opening WhatsApp...",
    validationError:
      "Please enter your name and a valid 10-digit phone number.",
    redirectNotice:
      "Your booking details are ready on WhatsApp! If it did not open automatically, click below:",
    manualWaBtn: "Open WhatsApp Now",
    travelEyebrow: "Pilgrim Travel Guide",
    travelHeading: "How to Reach Maa Baglamukhi Mandir, Nalkheda?",
    travelSub:
      "Verified distances (km), estimated travel time, nearest railheads, airport & practical pilgrim tips",
    destinationLabel: "Maa Baglamukhi Siddha Peeth, Nalkheda",
    suggestionsHeading: "Important Travel Tips for Devotees",
    travelModes: [
      {
        id: "road",
        label: "By Road",
        headline: "Road Distance & Time from Major Cities",
        summary:
          "Nalkheda (Dist. Agar Malwa, M.P.) is well-connected by highway. Travelling via Ujjain or Indore is the smoothest route.",
        routes: [
          {
            id: "ujjain-road",
            origin: "Ujjain",
            distanceKm: "~100 km",
            duration: "2 to 2.5 hrs",
            via: "Ujjain → Agar Malwa → Nalkheda",
            tip: "Most popular base; pilgrims often combine Mahakaleshwar Darshan with Nalkheda.",
          },
          {
            id: "indore-road",
            origin: "Indore",
            distanceKm: "~155 km",
            duration: "3 to 3.5 hrs",
            via: "Indore → Dewas/Ujjain → Agar → Nalkheda",
            tip: "Easy same-day return trip if you start in the morning.",
          },
          {
            id: "bhopal-road",
            origin: "Bhopal",
            distanceKm: "~182 km",
            duration: "~4 hrs",
            via: "Bhopal → Shajapur → Susner/Nalkheda",
            tip: "Smooth state highway route for private cars and cabs.",
          },
          {
            id: "kota-road",
            origin: "Kota (Raj.)",
            distanceKm: "~191–230 km",
            duration: "4.5 to 5 hrs",
            via: "Kota → Jhalawar → Soyat → Nalkheda",
            tip: "Direct corridor for devotees travelling from Rajasthan.",
          },
        ],
      },
      {
        id: "train",
        label: "By Train",
        headline: "Nearest Major Railway Stations",
        summary:
          "Nalkheda does not have a major railhead. Ujjain Junction is the best-connected major railway station with abundant taxis.",
        routes: [
          {
            id: "ujjain-rail",
            origin: "Ujjain Junction (UJN)",
            distanceKm: "~100 km",
            duration: "2 to 2.5 hrs (Cab/Bus)",
            via: "Direct trains from Delhi, Mumbai, Jaipur & major hubs",
            tip: "Most convenient station — cabs and buses to Nalkheda run frequently.",
          },
          {
            id: "shajapur-rail",
            origin: "Shajapur (SFY)",
            distanceKm: "~58 km",
            duration: "~1.5 hrs",
            via: "Closest nearby station to Nalkheda",
            tip: "Fewer express trains halt here; check your train stoppage in advance.",
          },
          {
            id: "maksi-rail",
            origin: "Maksi Junction (MKC)",
            distanceKm: "~65–70 km",
            duration: "1.5 to 2 hrs",
            via: "Connects Bhopal–Ujjain & northern routes",
            tip: "Handy alternative for select express routes.",
          },
          {
            id: "indore-rail",
            origin: "Indore Junction (INDB)",
            distanceKm: "~156 km",
            duration: "3.5 hrs",
            via: "Major Superfast & Vande Bharat rail hub",
            tip: "Great backup hub if direct Ujjain tickets are unavailable.",
          },
        ],
      },
      {
        id: "air",
        label: "By Flight",
        headline: "Nearest Airport & Cab Transfer",
        summary:
          "Devi Ahilyabai Holkar International Airport, Indore (IDR) is the nearest major airport with direct flights across India.",
        routes: [
          {
            id: "indore-air",
            origin: "Indore Airport (IDR)",
            distanceKm: "~155 km",
            duration: "3.5 to 4 hrs (Taxi)",
            via: "Direct flights from Delhi, Mumbai, Bengaluru, Hyderabad, Ahmedabad",
            tip: "Hire a direct cab from the airport straight to Nalkheda temple campus.",
          },
          {
            id: "bhopal-air",
            origin: "Bhopal Airport (BHO)",
            distanceKm: "~190 km",
            duration: "4 to 4.5 hrs",
            via: "Highway drive via Shajapur",
            tip: "Secondary airport option depending on your flight schedule.",
          },
        ],
      },
      {
        id: "timings",
        label: "Temple Timings",
        headline: "Daily Darshan, Aarti & Havan Schedule",
        summary:
          "Maa Baglamukhi Siddha Peeth remains open all 365 days of the year. Pre-booking is recommended for detailed Havans.",
        routes: [
          {
            id: "darshan-time",
            origin: "General Darshan",
            distanceKm: "Open 365 Days",
            duration: "6:00 AM – 9:30 PM",
            via: "Extended up to 11:00 PM during Navratri",
            tip: "Mangala Aarti is around 6:00 AM; Sandhya Aarti around 7:30 PM.",
          },
          {
            id: "havan-counter",
            origin: "Havan & Anushthan Hours",
            distanceKm: "Daily Slots",
            duration: "7:00 AM – 11:00 PM",
            via: "Pitambara Havan Shala, Mandir Campus",
            tip: "Havans take 1.5–3 hours, so confirm your slot with Pandit Ji beforehand.",
          },
        ],
      },
    ],
    suggestions: [
      {
        id: "crowd-tip",
        title: "Best Days to Visit",
        detail:
          "Tuesdays and Amavasya see heavy pilgrim crowds. Weekdays (Mon, Wed–Fri) are calmer for unhurried personal Sankalp & Havan.",
      },
      {
        id: "taxi-tip",
        title: "Book a Round-Trip Cab",
        detail:
          "From Ujjain or Indore, keeping a round-trip taxi is best since detailed Havan rituals typically take 1.5 to 3 hours.",
      },
      {
        id: "dress-samagri",
        title: "Samagri & Attire",
        detail:
          "All authentic Vedic herbs and Puja Samagri are arranged at the temple. Wearing yellow or clean traditional attire is auspicious.",
      },
      {
        id: "online-tip",
        title: "Cannot Travel in Person?",
        detail:
          "Devotees living far away or abroad can join via live video Sankalp with full Vedic chanting and blessed Raksha Sutra dispatch.",
      },
    ],
  },
};
