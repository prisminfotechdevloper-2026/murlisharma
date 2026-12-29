export interface DevoteeTestimonial {
  id: string;
  name: string;
  city: string;
  verifiedLabel: string;
  havanPerformed: string;
  problem: string;
  solution: string;
}

export interface TestimonialsSectionData {
  eyebrow: string;
  heading: string;
  subHeading: string;
  problemLabel: string;
  solutionLabel: string;
  havanLabel: string;
  allReviewsBtn: string;
  items: DevoteeTestimonial[];
}

export const TESTIMONIALS_DATA: Record<"hi" | "en", TestimonialsSectionData> = {
  hi: {
    eyebrow: "भक्तों के वास्तविक अनुभव • 9 सत्यापित यजमान",
    heading: "समस्या, वैदिक समाधान और प्राप्त परिणाम",
    subHeading:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में पंडित मुरली मनोहर शर्मा जी द्वारा कराए गए हवन व अनुष्ठान से श्रद्धालुओं को मिले अनुभव",
    problemLabel: "समस्या",
    solutionLabel: "समाधान एवं अनुभव",
    havanLabel: "कराया गया हवन",
    allReviewsBtn: "सभी भक्त अनुभव पढ़ें",
    items: [
      {
        id: "rohit-nalkheda",
        name: "रोहित शर्मा",
        city: "नलखेड़ा (म.प्र.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "विशेष हवन",
        problem: "परिवार में लगातार मानसिक अशांति और कार्यों में अनावश्यक रुकावटें आ रही थीं।",
        solution:
          "पंडित जी की विधि व वैदिक मंत्रोच्चार से विशेष हवन कराया, जिसके बाद घर में शांति और कार्यों में स्थिरता आई।",
      },
      {
        id: "amit-indore",
        name: "अमित वर्मा",
        city: "इंदौर (म.प्र.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "स्पेशल लाल मिर्च हवन (51 औषधि)",
        problem: "प्रॉपर्टी व व्यापार से जुड़े कोर्ट केस में 3 वर्षों से विरोधी पक्ष हावी था।",
        solution:
          "नलखेड़ा धाम में 51-औषधि लाल मिर्च हवन के कुछ माह बाद ही मामला हमारे पक्ष में सुलझना शुरू हुआ।",
      },
      {
        id: "sunita-ujjain",
        name: "सुनीता पाटीदार",
        city: "उज्जैन (म.प्र.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "महा विशेष हवन (41 जड़ी-बूटी)",
        problem: "घर में वास्तु असंतुलन और कुंडली के मंगल व पितृ दोष के कारण तनाव बना रहता था।",
        solution:
          "पंडित जी ने कुंडली देखकर 41 औषधियों से महाविशेष हवन कराया; अब पूरे परिवार में सुख-शांति है।",
      },
      {
        id: "rajesh-jaipur",
        name: "राजेश अग्रवाल",
        city: "जयपुर (राज.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "कर्ज मुक्ति अनुष्ठान",
        problem: "व्यापार में भारी नुकसान के बाद कर्ज लगातार बढ़ता जा रहा था और धन अटका हुआ था।",
        solution:
          "ऑनलाइन संकल्प के साथ कर्ज मुक्ति हवन कराया; रुका हुआ पेमेंट वापस मिला और व्यापार पटरी पर आया।",
      },
      {
        id: "vikram-bhopal",
        name: "विक्रम सिंह चौहान",
        city: "भोपाल (म.प्र.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "राजनीतिक विजय अनुष्ठान",
        problem: "चुनाव व सार्वजनिक क्षेत्र में गुप्त विरोधियों और मानहानि की अड़चनों का सामना था।",
        solution:
          "माँ बगलामुखी विजय अनुष्ठान और हवन से विरोध शांत हुआ तथा जन-समर्थन व सम्मान में वृद्धि हुई।",
      },
      {
        id: "neha-mumbai",
        name: "नेहा जोशी",
        city: "मुंबई (महा.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "लक्ष्मी प्राप्ति विशेष अनुष्ठान",
        problem: "मेहनत के बावजूद आय में बरकत नहीं रुक रही थी और नए अवसर अटक जाते थे।",
        solution:
          "लाइव वीडियो संकल्प से लक्ष्मी प्राप्ति हवन कराया; नई नौकरी और आर्थिक उन्नति के मार्ग खुले।",
      },
      {
        id: "deepak-ahmedabad",
        name: "दीपक पटेल",
        city: "अहमदाबाद (गुज.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "नजर दोष एवं सर्व बाधा निवारण",
        problem: "चलती हुई दुकान में अचानक ग्राहक कम हो गए थे और घर में अज्ञात बेचैनी थी।",
        solution:
          "नजर दोष निवारण हवन और अभिमंत्रित रक्षा सूत्र से दुकान की रौनक व सकारात्मकता लौट आई।",
      },
      {
        id: "manish-delhi",
        name: "मनीष तिवारी",
        city: "नई दिल्ली",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "पदोन्नति एवं कुंडली दोष शांति",
        problem: "पिछले 4 साल से प्रमोशन अटका हुआ था और कार्यस्थल पर अनावश्यक बाधाएं थीं।",
        solution:
          "पंडित जी द्वारा कुंडली विश्लेषण व पदोन्नति हवन के उपरांत दो माह में वरिष्ठ पद पर प्रमोशन मिला।",
      },
      {
        id: "kavita-kota",
        name: "कविता व सुरेश मालवीय",
        city: "कोटा (राज.)",
        verifiedLabel: "सत्यापित यजमान",
        havanPerformed: "संतान प्राप्ति अनुष्ठान",
        problem: "विवाह के कई वर्षों बाद भी संतान सुख की प्राप्ति में लगातार अड़चन आ रही थी।",
        solution:
          "नलखेड़ा सिद्ध पीठ में सात्विक संतान गोपाल अनुष्ठान व हवन के बाद माँ की कृपा से परिवार पूर्ण हुआ।",
      },
    ],
  },
  en: {
    eyebrow: "Devotees' Real Experiences • 9 Verified Yajmans",
    heading: "Challenges, Vedic Solutions & Divine Outcomes",
    subHeading:
      "Verified journeys of devotees who performed Havan and Anushthan under the guidance of Pandit Murli Manohar Sharma Ji",
    problemLabel: "Challenge",
    solutionLabel: "Solution & Outcome",
    havanLabel: "Havan Performed",
    allReviewsBtn: "Read All Experiences",
    items: [
      {
        id: "rohit-nalkheda",
        name: "Rohit Sharma",
        city: "Nalkheda (M.P.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Vishesh Havan",
        problem: "Persistent restlessness at home and unexplained delays in daily tasks.",
        solution:
          "Performed Vishesh Havan with Pandit Ji's Vedic chanting, bringing calm, clarity, and steady progress.",
      },
      {
        id: "amit-indore",
        name: "Amit Verma",
        city: "Indore (M.P.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Special Lal Mirch Havan (51 Herbs)",
        problem: "Facing a prolonged 3-year property and business court battle.",
        solution:
          "After performing the 51-herb Lal Mirch Havan at Nalkheda Dham, the legal dispute moved favorably toward resolution.",
      },
      {
        id: "sunita-ujjain",
        name: "Sunita Patidar",
        city: "Ujjain (M.P.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Maha Vishesh Havan (41 Herbs)",
        problem: "Household stress linked to Vastu imbalance plus Mangal and Pitra Dosha.",
        solution:
          "Pandit Ji reviewed the Kundli and conducted the 41-herb Maha Vishesh Havan, restoring peace at home.",
      },
      {
        id: "rajesh-jaipur",
        name: "Rajesh Agarwal",
        city: "Jaipur (Raj.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Karj Mukti Anushthan",
        problem: "Heavy debt accumulation and blocked client payments after business losses.",
        solution:
          "Booked online Sankalp for Karj Mukti Havan; pending dues recovered and business stabilized.",
      },
      {
        id: "vikram-bhopal",
        name: "Vikram Singh Chauhan",
        city: "Bhopal (M.P.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Political Victory Anushthan",
        problem: "Strong opposition and reputation challenges during public campaign work.",
        solution:
          "Maa Baglamukhi Vijay Anushthan quieted rivals and strengthened public confidence and support.",
      },
      {
        id: "neha-mumbai",
        name: "Neha Joshi",
        city: "Mumbai (M.H.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Lakshmi Prapti Anushthan",
        problem: "Consistent financial instability despite continuous hard work.",
        solution:
          "Participated via live video Sankalp for Lakshmi Prapti Havan, opening new career and income growth.",
      },
      {
        id: "deepak-ahmedabad",
        name: "Deepak Patel",
        city: "Ahmedabad (Guj.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Nazar & Sarva Badha Nivaran",
        problem: "Sudden drop in shop footfall and heavy negative energy around the workplace.",
        solution:
          "Nazar Dosh Havan and energized Raksha Sutra restored positivity and steady customer trust.",
      },
      {
        id: "manish-delhi",
        name: "Manish Tiwari",
        city: "New Delhi",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Promotion & Kundli Shanti",
        problem: "Four years of stalled career promotion and workplace politics.",
        solution:
          "Following Kundli guidance and Promotion Havan, received senior role promotion within two months.",
      },
      {
        id: "kavita-kota",
        name: "Kavita & Suresh Malviya",
        city: "Kota (Raj.)",
        verifiedLabel: "Verified Devotee",
        havanPerformed: "Santan Prapti Anushthan",
        problem: "Years of waiting and obstacles in fulfilling the wish for parenthood.",
        solution:
          "Performed Satvik Santan Gopal Anushthan at Nalkheda Peeth and were blessed by Maa's grace.",
      },
    ],
  },
};
