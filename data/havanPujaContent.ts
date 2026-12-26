export type RitualIconKey =
  | "flame"
  | "mahavishesh"
  | "shield"
  | "rupee"
  | "lotus"
  | "eye"
  | "growth"
  | "flag"
  | "scale"
  | "kundli"
  | "santan"
  | "protection";

export interface HavanIntroTab {
  id: "what" | "why" | "solution";
  numeral: string;
  tabLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  imageCaption: string;
}

export interface HavanProcessStep {
  stepNo: string;
  title: string;
  detail: string;
}

export interface RitualCatalogItem {
  id: string;
  iconKey: RitualIconKey;
  title: string;
  badge: string;
  price: string;
  duration: string;
  tagline: string;
  image: string;
  samagriPoints: string[];
  processSteps: HavanProcessStep[];
  whatsappMessage: string;
}

export interface HavanPujaSectionData {
  heading: string;
  subHeading: string;
  introTabs: HavanIntroTab[];
  catalogHeading: string;
  catalogSub: string;
  onlineBannerText: string;
  priceLabel: string;
  durationLabel: string;
  processHeading: string;
  samagriHeading: string;
  bookBtn: string;
  allPujaBtn: string;
  rituals: RitualCatalogItem[];
}

export const HAVAN_PUJA_DATA: Record<"hi" | "en", HavanPujaSectionData> = {
  hi: {
    heading: "Havan & Puja Vidhi",
    subHeading:
      "हवन-पूजा क्या होती है, क्यों करवाई जाती है और पंडित जी द्वारा किए जाने वाले सभी प्रमुख अनुष्ठान",
    introTabs: [
      {
        id: "what",
        numeral: "०१",
        tabLabel: "क्या होता है?",
        title: "वैदिक हवन और पूजा क्या होती है?",
        summary:
          "हवन वह पवित्र वैदिक प्रक्रिया है जिसमें यज्ञ-अग्नि को साक्षी मानकर शुद्ध औषधियों, घी, समिधा और सिद्ध मंत्रों की आहुति दी जाती है। माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में यह पूजा केवल कर्मकांड नहीं, बल्कि व्यक्तिगत संकल्प के साथ दैवीय ऊर्जा को जाग्रत करने का शास्त्रोक्त माध्यम है।",
        highlights: [
          "यजमान के नाम, गोत्र और समस्या के अनुसार व्यक्तिगत संकल्प",
          "शुद्ध जड़ी-बूटी, गाय का घी, पलाश व औषधीय समिधा से आहुति",
          "माँ बगलामुखी सिद्ध मंत्रोच्चार द्वारा सकारात्मक ऊर्जा का संचार",
        ],
        image: "/images/hero-havan-1.jpg",
        imageCaption: "माँ बगलामुखी सिद्ध पीठ में शास्त्रोक्त हवन वेदी",
      },
      {
        id: "why",
        numeral: "०२",
        tabLabel: "क्यों करते हैं?",
        title: "हवन और अनुष्ठान क्यों करवाना चाहिए?",
        summary:
          "जीवन में कई बार कड़ी मेहनत के बाद भी कोर्ट-कचहरी की अड़चन, शत्रु बाधा, व्यापार में रुकावट, कर्ज या ग्रह दोष प्रबल हो जाते हैं। वैदिक हवन अग्नि के माध्यम से आसपास की नकारात्मकता को शांत करता है और कुंडली व वातावरण दोनों में संतुलन लाता है।",
        highlights: [
          "शत्रु बाधा, नजर दोष और नकारात्मक ऊर्जा से सुरक्षा कवच",
          "नवग्रह, मंगल, कालसर्प व पितृ दोष की शास्त्रोक्त शांति",
          "मन में स्थिरता, आत्मबल, निर्णायक क्षमता और कार्य सिद्धि",
        ],
        image: "/images/havan-vishesh.jpg",
        imageCaption: "वैदिक मंत्रोच्चार और पूर्णाहुति द्वारा ग्रह व कार्य सिद्धि",
      },
      {
        id: "solution",
        numeral: "०३",
        tabLabel: "क्या समाधान?",
        title: "हर समस्या के लिए शास्त्रोक्त वैदिक समाधान",
        summary:
          "हर स्थिति के अनुसार अलग पूजा व हवन विधि निर्धारित है — चाहे वह विशेष/महाविशेष हवन हो, 51-औषधि लाल मिर्च हवन हो, कोर्ट विजय व कर्ज मुक्ति हो या लक्ष्मी व संतान प्राप्ति अनुष्ठान। नीचे पंडित जी द्वारा किए जाने वाले सभी हवन व अनुष्ठान चुनकर उनकी प्रक्रिया देखें।",
        highlights: [
          "प्रत्यक्ष उपस्थिति (नलखेड़ा धाम) एवं ऑनलाइन वीडियो संकल्प उपलब्ध",
          "कुंडली व परिस्थिति देखकर सही अनुष्ठान का स्पष्ट मार्गदर्शन",
          "समस्त पूजन व आहुति सामग्री मंदिर व्यवस्था से ही उपलब्ध",
        ],
        image: "/images/hero-havan-2.jpg",
        imageCaption: "प्रत्यक्ष एवं ऑनलाइन संकल्प के साथ पूर्ण विधि व्यवस्था",
      },
    ],
    catalogHeading: "बगलामुखी हवन, पूजा एवं विशेष अनुष्ठान",
    catalogSub:
      "नीचे किसी भी हवन या अनुष्ठान पर क्लिक करें और उसकी प्रक्रिया, अवधि व दक्षिणा देखें",
    onlineBannerText: "ऑनलाइन हवन अनुष्ठान की सेवा उपलब्ध है • प्रतिदिन सीमित स्लॉट",
    priceLabel: "दक्षिणा",
    durationLabel: "समय",
    processHeading: "संपूर्ण वैदिक प्रक्रिया (4 चरण)",
    samagriHeading: "मुख्य विशेषताएं व व्यवस्था",
    bookBtn: "हवन / पूजा बुक करें",
    allPujaBtn: "सभी सेवाएं देखें",
    rituals: [
      {
        id: "vishesh-havan",
        iconKey: "flame",
        title: "विशेष हवन",
        badge: "रुके कार्य एवं सामान्य/विशेष शुद्धि",
        price: "₹5,600",
        duration: "लगभग 1.5 घंटे",
        tagline:
          "सामान्य हवन (₹2,450) से आगे — रुके कार्यों की सिद्धि, मानसिक शांति और सकारात्मक ऊर्जा हेतु विशेष हवन।",
        image: "/images/havan-vishesh.jpg",
        samagriPoints: [
          "विशेष तंत्रोक्त व वैदिक पूजन एवं आहुति सामग्री शामिल",
          "माँ बगलामुखी विशेष मंत्रों से संपुटित जाप व संकल्प",
          "सामान्य हवन (₹2,450 • 1 घंटा) विकल्प भी उपलब्ध",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "संकल्प एवं गणेश पूजन",
            detail: "यजमान के नाम, गोत्र व कार्य-सिद्धि उद्देश्य के साथ विधिवत संकल्प।",
          },
          {
            stepNo: "02",
            title: "पीताम्बरा पीठ आह्वान",
            detail: "पीले पुष्प, हल्दी व वैदिक मंत्रों से माँ बगलामुखी व नवग्रह पूजन।",
          },
          {
            stepNo: "03",
            title: "विशेष आहुति व जाप",
            detail: "शुद्ध घी व विशेष औषधि समिधा से निर्धारित मंत्रों की आहुति।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति एवं रक्षा सूत्र",
            detail: "नारियल पूर्णाहुति, महाआरती एवं अभिमंत्रित प्रसाद-रक्षा सूत्र।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे विशेष हवन (₹5,600) के बारे में जानकारी व बुकिंग करनी है।",
      },
      {
        id: "mahavishesh-havan",
        iconKey: "mahavishesh",
        title: "महा विशेष हवन",
        badge: "41 औषधीय जड़ी-बूटी • अनुशंसित",
        price: "₹11,700",
        duration: "लगभग 2 घंटे",
        tagline:
          "41 दुर्लभ औषधीय जड़ी-बूटियों के साथ 2 घंटे का भव्य हवन — बड़े संकट व ग्रह बाधा निवारण हेतु।",
        image: "/images/havan-mahavishesh.jpg",
        samagriPoints: [
          "41 दुर्लभ औषधीय जड़ी-बूटियों व शुद्ध घी से महाआहुति",
          "कुंडली, ग्रह व वास्तु बाधाओं हेतु विस्तृत मंत्रोच्चार",
          "ऑफलाइन (नलखेड़ा धाम) या लाइव ऑनलाइन संकल्प सुविधा",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "महासंकल्प व दोष विचार",
            detail: "कुंडली व परिस्थिति अनुसार विस्तृत शांति व सिद्धि महासंकल्प।",
          },
          {
            stepNo: "02",
            title: "षोडशोपचार व ग्रह स्थापन",
            detail: "माँ बगलामुखी सहित समस्त नवग्रह व वास्तु देवताओं का आह्वान।",
          },
          {
            stepNo: "03",
            title: "41 औषधि महाआहुति",
            detail: "41 जड़ी-बूटियों के साथ लगातार 2 घंटे वैदिक एवं तंत्रोक्त आहुतियां।",
          },
          {
            stepNo: "04",
            title: "महापूर्णाहुति व आरती",
            detail: "भव्य पूर्णाहुति, क्षमा प्रार्थना एवं सिद्धि प्रसाद वितरण।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे महा विशेष हवन (₹11,700, 41 जड़ी-बूटी) बुक करना है।",
      },
      {
        id: "shatru-badha-nivaran",
        iconKey: "shield",
        title: "शत्रु बाधा निवारण",
        badge: "51 औषधि लाल मिर्च हवन • विशेष प्रसिद्ध",
        price: "₹21,000",
        duration: "2.5 – 3 घंटे",
        tagline:
          "प्रबल शत्रु बाधा, गुप्त विरोध और नकारात्मक शक्तियों से पूर्ण सुरक्षा हेतु विशेष लाल मिर्च हवन।",
        image: "/images/hero-havan-1.jpg",
        samagriPoints: [
          "51 प्रकार की औषधियां, लाल मिर्च, बहेड़ा, सेमर व पलाश पुष्प",
          "माँ बगलामुखी स्तम्भन एवं रक्षा मंत्रों से विशेष आहुति",
          "यजमान के नाम व संकल्प की पूर्ण गोपनीयता",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "रक्षा एवं विजय संकल्प",
            detail: "शत्रु बाधा शमन एवं पूर्ण रक्षा कवच हेतु विशेष पीताम्बरा संकल्प।",
          },
          {
            stepNo: "02",
            title: "51 औषधि वेदी पूजन",
            detail: "लाल मिर्च, बहेड़ा, सेमर व पलाश पुष्प आदि सामग्री का अभिमंत्रण।",
          },
          {
            stepNo: "03",
            title: "प्रचंड बगलामुखी आहुति",
            detail: "बीज मंत्रोच्चार के साथ निरंतर विशिष्ट हवन आहुतियां।",
          },
          {
            stepNo: "04",
            title: "विजय पूर्णाहुति व कवच",
            detail: "पूर्ण आहुति, आरती एवं अभिमंत्रित रक्षा कवच आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे शत्रु बाधा निवारण (स्पेशल लाल मिर्च हवन - ₹21,000) के लिए संपर्क करना है।",
      },
      {
        id: "karj-mukti",
        iconKey: "rupee",
        title: "कर्ज मुक्ति",
        badge: "आर्थिक संकट व ऋण निवारण",
        price: "संकल्प अनुसार",
        duration: "1.5 – 2 घंटे",
        tagline:
          "लगातार बढ़ते कर्ज, व्यापारिक घाटे और अटके हुए धन के मार्ग खोलने हेतु विशेष वैदिक अनुष्ठान।",
        image: "/images/puja-karj-mukti.jpg",
        samagriPoints: [
          "ऋणहर्ता मंत्र एवं माँ बगलामुखी-लक्ष्मी संपुटित हवन",
          "आर्थिक बाधा व अटका धन प्राप्ति हेतु विशेष आहुति सामग्री",
          "सरल व शास्त्रोक्त उपाय मार्गदर्शन सहित",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "ऋण मुक्ति संकल्प",
            detail: "आर्थिक संकट व कर्ज से बाहर निकलने हेतु विशेष संकल्प पाठ।",
          },
          {
            stepNo: "02",
            title: "गणपति व कुबेर आह्वान",
            detail: "विघ्नहर्ता व धन के अधिष्ठाता देवों का वैदिक मंत्रों से पूजन।",
          },
          {
            stepNo: "03",
            title: "ऋणहर्ता वैदिक आहुति",
            detail: "कमलगट्टा, पीली सरसों व औषधियों से विशेष हवन आहुति।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति एवं धन-रक्षा सूत्र",
            detail: "आरती, पूर्णाहुति व आर्थिक स्थिरता हेतु आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे कर्ज मुक्ति अनुष्ठान की विधि एवं दक्षिणा की जानकारी चाहिए।",
      },
      {
        id: "lakshmi-prapti",
        iconKey: "lotus",
        title: "लक्ष्मी प्राप्ति विशेष अनुष्ठान",
        badge: "धन, वैभव एवं सुख-समृद्धि",
        price: "संकल्प अनुसार",
        duration: "2 घंटे / 1–7 दिन",
        tagline:
          "घर व व्यापार में माँ लक्ष्मी की स्थायी कृपा, बरकत और समृद्धि हेतु श्रीसूक्त एवं महामंत्र हवन।",
        image: "/images/havan-samanya.jpg",
        samagriPoints: [
          "श्रीसूक्त, कनकधारा एवं माँ बगलामुखी संयुक्त अनुष्ठान",
          "कमल पुष्प, कमलगट्टा, केसर व शुद्ध घी से विशेष आहुति",
          "36,000 / 1,25,000 महामंत्र जाप अनुष्ठान विकल्प भी उपलब्ध",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "श्री वृद्धि महासंकल्प",
            detail: "व्यापार, धन-धान्य व परिवार की सुख-समृद्धि हेतु संकल्प।",
          },
          {
            stepNo: "02",
            title: "लक्ष्मी-पीताम्बरा पूजन",
            detail: "पीले व लाल पुष्पों तथा श्री यंत्र पूजन द्वारा आवाहन।",
          },
          {
            stepNo: "03",
            title: "श्रीसूक्त कमलगट्टा आहुति",
            detail: "वैदिक मंत्रों के साथ कमलगट्टा व सुगंधित द्रव्यों की आहुति।",
          },
          {
            stepNo: "04",
            title: "मंगल पूर्णाहुति व प्रसाद",
            detail: "आरती, पूर्णाहुति व अभिमंत्रित श्री-प्रसाद प्रदान।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे लक्ष्मी प्राप्ति विशेष अनुष्ठान की बुकिंग व जानकारी चाहिए।",
      },
      {
        id: "nazar-dosh",
        iconKey: "eye",
        title: "नजर दोष",
        badge: "नकारात्मक ऊर्जा व टोक निवारण",
        price: "संकल्प अनुसार",
        duration: "लगभग 1 – 1.5 घंटे",
        tagline:
          "व्यक्ति, परिवार, बच्चे या चलते हुए व्यापार पर लगी बुरी नजर व टोक को शांत करने हेतु।",
        image: "/images/puja-nazar-dosh.jpg",
        samagriPoints: [
          "रक्षा मंत्रोच्चार के साथ नजर दोष निवारण विशेष हवन",
          "व्यापार स्थल, घर व परिवार के सदस्यों हेतु सुरक्षा कवच",
          "ऑनलाइन व ऑफलाइन दोनों माध्यम से त्वरित व्यवस्था",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "सुरक्षा व शुद्धि संकल्प",
            detail: "प्रभावित व्यक्ति या व्यापार के नाम से सुरक्षा संकल्प।",
          },
          {
            stepNo: "02",
            title: "रक्षा दीपक व मंत्र पाठ",
            detail: "नकारात्मक प्रभाव हटाने हेतु विशेष स्तोत्र व बीज मंत्र पाठ।",
          },
          {
            stepNo: "03",
            title: "दोष-निवारण आहुति",
            detail: "पीली सरसों, लौंग व औषधि सामग्री से वैदिक अग्नि आहुति।",
          },
          {
            stepNo: "04",
            title: "रक्षा सूत्र अभिमंत्रण",
            detail: "पूर्णाहुति के बाद सकारात्मक ऊर्जा हेतु रक्षा सूत्र आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे नजर दोष निवारण पूजा एवं हवन के बारे में बात करनी है।",
      },
      {
        id: "padonnati",
        iconKey: "growth",
        title: "पदोन्नति",
        badge: "नौकरी व करियर उन्नति",
        price: "संकल्प अनुसार",
        duration: "लगभग 1.5 घंटे",
        tagline:
          "नौकरी में प्रमोशन, स्थानांतरण की अड़चन दूर करने और करियर में उच्च पद प्राप्ति हेतु अनुष्ठान।",
        image: "/images/gallery-puja.jpg",
        samagriPoints: [
          "सूर्य, बृहस्पति व कर्म भाव सुदृढ़ करने हेतु वैदिक हवन",
          "माँ बगलामुखी यश एवं सम्मान वृद्धि मंत्रोच्चार",
          "कार्यक्षेत्र की बाधाओं व प्रतिस्पर्धा में सफलता हेतु",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "उन्नति व यश संकल्प",
            detail: "पदोन्नति, सम्मान व कार्य सिद्धि के लिए व्यक्तिगत संकल्प।",
          },
          {
            stepNo: "02",
            title: "सूर्य-गुरु ग्रह पूजन",
            detail: "उच्च पद व नेतृत्व शक्ति देने वाले ग्रहों की वैदिक अर्चना।",
          },
          {
            stepNo: "03",
            title: "सफलता कारक आहुति",
            detail: "पीले समिधा, केसर व विशेष जड़ी-समग्री से आहुतियां।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति व आशीर्वाद",
            detail: "आरती, पूर्णाहुति व शुभ फल प्राप्ति प्रार्थना।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे नौकरी में पदोन्नति (Promotion) के लिए विशेष हवन कराना है।",
      },
      {
        id: "rajneetik-vijay",
        iconKey: "flag",
        title: "राजनीतिक विजय",
        badge: "चुनाव, नेतृत्व एवं जन-समर्थन",
        price: "संकल्प अनुसार",
        duration: "2.5 – 3 घंटे / विशेष साधना",
        tagline:
          "चुनाव में सफलता, राजनीतिक विरोधियों पर विजय, जन-सम्मान और नेतृत्व क्षमता वृद्धि हेतु।",
        image: "/images/maa-baglamukhi.png",
        samagriPoints: [
          "माँ बगलामुखी स्तम्भन व विजय अनुष्ठान की सिद्ध परंपरा",
          "51 औषधि विशेष हवन व आवश्यकतानुसार महामंत्र जाप",
          "प्रचार, पद व प्रतिष्ठा रक्षा हेतु गोपनीय संकल्प",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "राजयोग व विजय संकल्प",
            detail: "चुनाव क्षेत्र, पद व जन-समर्थन हेतु विशिष्ट संकल्प।",
          },
          {
            stepNo: "02",
            title: "राजसत्ता व ग्रह पूजन",
            detail: "सूर्य, मंगल व माँ पीताम्बरा का राजयोग प्रदायक पूजन।",
          },
          {
            stepNo: "03",
            title: "विशेष विजय महाआहुति",
            detail: "तांत्रिक व वैदिक मंत्रों सहित विशेष सामग्री की आहुति।",
          },
          {
            stepNo: "04",
            title: "विजय पूर्णाहुति व कवच",
            detail: "अभिमंत्रित विजय तिलक एवं रक्षा कवच आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे राजनीतिक विजय हवन एवं अनुष्ठान के बारे में परामर्श लेना है।",
      },
      {
        id: "court-kachahari-vijay",
        iconKey: "scale",
        title: "कोर्ट कचहरी विजय",
        badge: "न्यायिक विवाद एवं मुकदमा जीत",
        price: "संकल्प अनुसार",
        duration: "2 – 3 घंटे",
        tagline:
          "लंबे समय से चल रहे कानूनी मामलों, झूठे आरोपों और कोर्ट-कचहरी विवादों में न्याय एवं विजय हेतु।",
        image: "/images/hero-havan-2.jpg",
        samagriPoints: [
          "माँ बगलामुखी वाक्-स्तम्भन व न्याय विजय मंत्र अनुष्ठान",
          "विशेष लाल मिर्च व 51-औषधि आहुति व्यवस्था उपलब्ध",
          "प्रत्यक्ष या ऑनलाइन दोनों तरह से विधिवत संकल्प",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "न्याय व पक्ष-विजय संकल्प",
            detail: "लंबित मुकदमे व न्यायिक सफलता के निमित्त संकल्प पाठ।",
          },
          {
            stepNo: "02",
            title: "पीताम्बरा व धर्मराज पूजन",
            detail: "सत्य एवं न्याय के पक्ष को प्रबल करने हेतु विशेष अर्चना।",
          },
          {
            stepNo: "03",
            title: "स्तम्भन एवं विजय आहुति",
            detail: "विपरीत पक्ष की अड़चनें शांत करने हेतु विशिष्ट हवन आहुति।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति एवं विजय आशीष",
            detail: "आरती, पूर्णाहुति और सुरक्षा-विजय रक्षा सूत्र।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे कोर्ट कचहरी विजय अनुष्ठान के लिए पंडित जी से परामर्श करना है।",
      },
      {
        id: "kundli-dosh",
        iconKey: "kundli",
        title: "कुंडली दोष",
        badge: "मंगल, कालसर्प, पितृ व नवग्रह शांति",
        price: "संकल्प अनुसार",
        duration: "1.5 – 2.5 घंटे",
        tagline:
          "जन्मपत्रिका के मंगल दोष, कालसर्प दोष, पितृ दोष, साढ़ेसाती और नवग्रह अशुभ प्रभाव की शांति।",
        image: "/images/puja-kundli-dosh.jpg",
        samagriPoints: [
          "पंडित जी द्वारा कुंडली विश्लेषण व सटीक दोष पहचान",
          "नवग्रह, मंगल, कालसर्प, पितृ व वास्तु दोष का संयुक्त निवारण",
          "समस्त ग्रहोक्त पूजन व शांति पाठ सामग्री सहित",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "जन्मकुंडली विश्लेषण",
            detail: "ग्रह दशा व दोष की पहचान कर उपयुक्त शांति संकल्प।",
          },
          {
            stepNo: "02",
            title: "नवग्रह व दोष वेदी पूजन",
            detail: "पीड़ित ग्रहों, नागदेव व पितरों का शास्त्रोक्त आह्वान।",
          },
          {
            stepNo: "03",
            title: "ग्रह शांति हवन आहुति",
            detail: "प्रत्येक ग्रह की समिधा व मंत्रों से विधिवत हवन।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति व दान विधान",
            detail: "आरती, पूर्णाहुति व सरल ग्रह शांति उपाय मार्गदर्शन।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे कुंडली दोष (मंगल/कालसर्प/पितृ/नवग्रह) शांति पूजा करानी है।",
      },
      {
        id: "santan-prapti",
        iconKey: "santan",
        title: "संतान प्राप्ति",
        badge: "संतान गोपाल एवं वंश वृद्धि अनुष्ठान",
        price: "संकल्प अनुसार",
        duration: "2 घंटे / विशेष पाठ",
        tagline:
          "संतान सुख में आ रही बाधाओं को दूर करने, गर्भ रक्षा और स्वस्थ-तेजस्वी संतान आशीर्वाद हेतु।",
        image: "/images/puja-santan-anushthan.jpg",
        samagriPoints: [
          "संतान गोपाल मंत्र जाप एवं माँ बगलामुखी कृपा हवन",
          "दंपति के नाम व गोत्र से विशेष सात्विक संकल्प",
          "पूर्ण गोपनीयता व श्रद्धा के साथ वैदिक अनुष्ठान",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "दंपति संतान सुख संकल्प",
            detail: "दंपति के नाम-गोत्र से सात्विक एवं मंगलमय संकल्प।",
          },
          {
            stepNo: "02",
            title: "बाल गोपाल व माँ पूजन",
            detail: "लड्डू गोपाल, पार्वती-शिव एवं माँ का षोडशोपचार पूजन।",
          },
          {
            stepNo: "03",
            title: "संतान गोपाल हवन आहुति",
            detail: "सात्विक औषधियों, खीर व शुद्ध घी से वैदिक आहुतियां।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति व मंगल प्रसाद",
            detail: "मंगल आरती, पूर्णाहुति और अभिमंत्रित प्रसाद आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे संतान प्राप्ति अनुष्ठान की विधि एवं समय की जानकारी चाहिए।",
      },
      {
        id: "sarva-badha-nivaran",
        iconKey: "protection",
        title: "सर्व बाधा निवारण",
        badge: "ऑनलाइन व ऑफलाइन संपूर्ण रक्षा",
        price: "संकल्प अनुसार",
        duration: "2 घंटे / 1–7 दिन",
        tagline:
          "जीवन, परिवार, स्वास्थ्य, व्यापार या वास्तु में आ रही हर अज्ञात व ज्ञात बाधा की सामूहिक शांति।",
        image: "/images/gal-puja-anushthan.jpg",
        samagriPoints: [
          "36,000 / 1,25,000 महामंत्र अनुष्ठान विकल्प भी उपलब्ध",
          "वास्तु, पितृ, नजर, ग्रह व अज्ञात बाधाओं की पूर्ण शांति",
          "भारत व विदेश से ऑनलाइन वीडियो कॉल संकल्प की सुविधा",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "संपूर्ण बाधा निवारण संकल्प",
            detail: "परिवार व जीवन के समस्त विघ्नों की शांति हेतु महासंकल्प।",
          },
          {
            stepNo: "02",
            title: "सर्वदेव व पीताम्बरा पूजन",
            detail: "कलश, वास्तु, नवग्रह व माँ बगलामुखी का संयुक्त आवाहन।",
          },
          {
            stepNo: "03",
            title: "सर्व-बाधा नाशक महाआहुति",
            detail: "दुर्गा व बगलामुखी मंत्रों से विशेष हवन आहुतियां।",
          },
          {
            stepNo: "04",
            title: "पूर्णाहुति व रक्षा सूत्र",
            detail: "आरती, पूर्णाहुति व पूरे परिवार के लिए सुरक्षा आशीर्वाद।",
          },
        ],
        whatsappMessage:
          "जय माँ बगलामुखी! मुझे सर्व बाधा निवारण हवन / ऑनलाइन अनुष्ठान बुक करना है।",
      },
    ],
  },
  en: {
    heading: "Havan & Puja Vidhi",
    subHeading:
      "What Vedic Havan is, why it is performed, and all sacred rituals conducted by Pandit Ji",
    introTabs: [
      {
        id: "what",
        numeral: "01",
        tabLabel: "What Is It?",
        title: "What is Vedic Havan & Puja?",
        summary:
          "Havan is an ancient Vedic fire ritual where sacred herbs, pure cow ghee, medicinal woods, and energized mantras are offered into consecrated Agni. At Maa Baglamukhi Siddha Peeth, Nalkheda, each ritual begins with a personal Sankalp to awaken divine grace.",
        highlights: [
          "Personalized Sankalp with your name, Gotra, and specific intention",
          "Authentic offerings of medicinal herbs, pure ghee, palash & samidha",
          "Chanting of Maa Baglamukhi Vedic mantras for spiritual resonance",
        ],
        image: "/images/hero-havan-1.jpg",
        imageCaption: "Consecrated Havan Kund at Maa Baglamukhi Siddha Peeth",
      },
      {
        id: "why",
        numeral: "02",
        tabLabel: "Why Perform?",
        title: "Why should Havan & Anushthan be performed?",
        summary:
          "Even after sincere effort, obstacles like court disputes, hidden opposition, business blocks, heavy debt, or planetary doshas can stall progress. Vedic Havan purifies negative energies through sacred fire and restores harmony in both your surroundings and horoscope.",
        highlights: [
          "Protective shield against enemy obstacles, evil eye & negativity",
          "Scriptural remedies for Navagraha, Mangal, Kaalsarp & Pitra Dosha",
          "Mental clarity, courage, stability, and steady task accomplishment",
        ],
        image: "/images/havan-vishesh.jpg",
        imageCaption: "Mantras and Purnahuti invoking planetary and career harmony",
      },
      {
        id: "solution",
        numeral: "03",
        tabLabel: "Solutions",
        title: "Scriptural Solutions Tailored to Every Need",
        summary:
          "Every challenge calls for a dedicated Vedic Vidhi — from Vishesh & Mahavishesh Havan and 51-herb Lal Mirch Havan to Court Victory, Debt Relief, Promotion, Kundli Dosha Shanti, and Lakshmi or Santan Prapti. Explore all rituals below.",
        highlights: [
          "Both in-person (Nalkheda Dham) & live online Sankalp available",
          "Clear guidance matched to your Kundli and current situation",
          "Complete Puja & Havan Samagri arranged at the temple",
        ],
        image: "/images/hero-havan-2.jpg",
        imageCaption: "In-person & online Sankalp arrangements at Nalkheda",
      },
    ],
    catalogHeading: "Baglamukhi Havan, Puja & Special Anushthan",
    catalogSub:
      "Select any ritual below to inspect its 4-stage Vedic procedure, duration, and Dakshina",
    onlineBannerText:
      "Online Havan Anushthan Service Active • Limited Daily Slots",
    priceLabel: "Dakshina",
    durationLabel: "Duration",
    processHeading: "Step-by-Step Vedic Process (4 Stages)",
    samagriHeading: "Key Highlights & Arrangements",
    bookBtn: "Book Havan / Puja",
    allPujaBtn: "All Puja Services",
    rituals: [
      {
        id: "vishesh-havan",
        iconKey: "flame",
        title: "Vishesh Havan",
        badge: "Task Accomplishment & Clarity",
        price: "₹5,600",
        duration: "Approx. 1.5 Hours",
        tagline:
          "Beyond Samanya Havan (₹2,450) — tailored for clearing stalled work, career growth, and positivity.",
        image: "/images/havan-vishesh.jpg",
        samagriPoints: [
          "Special Tantrokta & Vedic Puja and Ahuti Samagri included",
          "Samputit Maa Baglamukhi mantra chanting with personal Sankalp",
          "Samanya Havan (₹2,450 • ~1 Hour) option also available",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Sankalp & Ganesh Pujan",
            detail: "Chanting personal Sankalp with devotee name, Gotra & goal.",
          },
          {
            stepNo: "02",
            title: "Pitambara Peeth Invocation",
            detail: "Worship with yellow flowers, turmeric & Navagraha Stapan.",
          },
          {
            stepNo: "03",
            title: "Special Samputit Ahuti",
            detail: "Offerings with pure ghee and obstacle-clearing herbal mix.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Raksha Sutra",
            detail: "Closing coconut Purnahuti, Aarti & energized Raksha Sutra.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like details and booking for Vishesh Havan (₹5,600).",
      },
      {
        id: "mahavishesh-havan",
        iconKey: "mahavishesh",
        title: "Maha Vishesh Havan",
        badge: "41 Medicinal Herbs • Recommended",
        price: "₹11,700",
        duration: "Approx. 2 Hours",
        tagline:
          "Grand 2-hour Vedic Havan with 41 rare medicinal herbs for major obstacles and planetary relief.",
        image: "/images/havan-mahavishesh.jpg",
        samagriPoints: [
          "Maha-Ahuti performed with 41 rare medicinal herbs & pure ghee",
          "Extensive chanting for Kundli, planetary & Vastu harmony",
          "Available both in-person at Nalkheda & live online",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Mahasankalp & Dosha Review",
            detail: "Comprehensive Sankalp aligned with horoscope and challenges.",
          },
          {
            stepNo: "02",
            title: "Shodashopachar & Graha Pujan",
            detail: "Elaborate worship of Maa Baglamukhi, Navagraha & Vastu deities.",
          },
          {
            stepNo: "03",
            title: "41-Herb Maha-Ahuti",
            detail: "Two hours of sustained Vedic & Tantrokta fire offerings.",
          },
          {
            stepNo: "04",
            title: "Maha-Purnahuti & Prasad",
            detail: "Grand Purnahuti, Aarti & blessed Sidh Prasad distribution.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like to book Maha Vishesh Havan (₹11,700, 41 Herbs).",
      },
      {
        id: "shatru-badha-nivaran",
        iconKey: "shield",
        title: "Shatru Badha Nivaran",
        badge: "51-Herb Lal Mirch Havan • Renowned",
        price: "₹21,000",
        duration: "2.5 – 3 Hours",
        tagline:
          "Renowned Special Lal Mirch Havan using 51 sacred herbs for enemy protection and safety.",
        image: "/images/hero-havan-1.jpg",
        samagriPoints: [
          "51 sacred herbs, red chilli, baheda, semar & palash flowers",
          "Powerful Maa Baglamukhi Stambhan & Raksha mantra chanting",
          "Strict confidentiality maintained with personalized Sankalp",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Vijay & Raksha Sankalp",
            detail: "Dedicated Pitambara Sankalp for protection against hostility.",
          },
          {
            stepNo: "02",
            title: "51-Herb Vedi Preparation",
            detail: "Consecration of red chilli, baheda, semar, palash & herbs.",
          },
          {
            stepNo: "03",
            title: "Intensive Beej-Mantra Ahuti",
            detail: "Continuous chanting of protective mantras into Agni.",
          },
          {
            stepNo: "04",
            title: "Vijay Purnahuti & Kavach",
            detail: "Closing Purnahuti, Aarti & protective Raksha Kavach.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I want to inquire about Shatru Badha Nivaran (51-Herb Lal Mirch Havan - ₹21,000).",
      },
      {
        id: "karj-mukti",
        iconKey: "rupee",
        title: "Karj Mukti (Debt Relief)",
        badge: "Financial Stability & Recovery",
        price: "Per Sankalp",
        duration: "1.5 – 2 Hours",
        tagline:
          "Dedicated Vedic Anushthan to overcome mounting debt, losses, and blocked finances.",
        image: "/images/puja-karj-mukti.jpg",
        samagriPoints: [
          "Rinharta mantra paired with Maa Baglamukhi-Lakshmi chanting",
          "Special Kamal-gatta & herbal Ahuti for financial relief",
          "Practical scriptural guidance for steady prosperity",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Debt-Relief Sankalp",
            detail: "Focused Sankalp to release financial burden and recover dues.",
          },
          {
            stepNo: "02",
            title: "Ganpati & Kuber Invocation",
            detail: "Prayers to Lord Ganesha and Kuber for removing money blocks.",
          },
          {
            stepNo: "03",
            title: "Rinharta Vedic Ahuti",
            detail: "Sacred fire offerings with lotus seeds and yellow mustard.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Blessing",
            detail: "Aarti, Purnahuti & protective blessing for stability.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I need details for Karj Mukti Anushthan.",
      },
      {
        id: "lakshmi-prapti",
        iconKey: "lotus",
        title: "Lakshmi Prapti Vishesh Anushthan",
        badge: "Wealth, Prosperity & Grace",
        price: "Per Sankalp",
        duration: "2 Hours / 1–7 Days",
        tagline:
          "Invoking Maa Lakshmi's lasting blessings for home abundance, business growth, and harmony.",
        image: "/images/havan-samanya.jpg",
        samagriPoints: [
          "Sri Suktam, Kanakadhara & Maa Baglamukhi combined ritual",
          "Lotus flowers, lotus seeds, saffron & pure cow ghee Ahuti",
          "36,000 / 1,25,000 Mahamantra Jaap option also available",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Sri-Vriddhi Mahasankalp",
            detail: "Sankalp for household abundance and ethical prosperity.",
          },
          {
            stepNo: "02",
            title: "Lakshmi-Pitambara Pujan",
            detail: "Worship of Sri Yantra and Maa with fresh blossoms.",
          },
          {
            stepNo: "03",
            title: "Sri Suktam Lotus Ahuti",
            detail: "Rhythmic Ahutis accompanied by Vedic Sri Suktam chanting.",
          },
          {
            stepNo: "04",
            title: "Mangal Purnahuti & Prasad",
            detail: "Concluding Aarti, Purnahuti & blessed Sri Prasad.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I want details for Lakshmi Prapti Vishesh Anushthan.",
      },
      {
        id: "nazar-dosh",
        iconKey: "eye",
        title: "Nazar Dosh Nivaran",
        badge: "Evil Eye & Aura Cleansing",
        price: "Per Sankalp",
        duration: "1 – 1.5 Hours",
        tagline:
          "Cleansing evil eye, sudden setbacks, or negative energy affecting family, children, or business.",
        image: "/images/puja-nazar-dosh.jpg",
        samagriPoints: [
          "Protective mantra chanting for Nazar Dosh clearing",
          "Aura shield for family members, workplace or shop",
          "Fast in-person and online video Sankalp availability",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Purification Sankalp",
            detail: "Protective Sankalp naming the individual or workplace.",
          },
          {
            stepNo: "02",
            title: "Raksha Deep & Mantra Path",
            detail: "Recitation of protective Stotras to neutralize negativity.",
          },
          {
            stepNo: "03",
            title: "Cleansing Agni Ahuti",
            detail: "Offerings of yellow mustard, cloves & cleansing herbs.",
          },
          {
            stepNo: "04",
            title: "Raksha Sutra Blessing",
            detail: "Closing Purnahuti and sacred protective thread blessing.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like to book Nazar Dosh Nivaran Puja.",
      },
      {
        id: "padonnati",
        iconKey: "growth",
        title: "Promotion & Career Growth",
        badge: "Job Advancement & Recognition",
        price: "Per Sankalp",
        duration: "Approx. 1.5 Hours",
        tagline:
          "For career promotion, clearing transfer hurdles, recognition, and steady professional rise.",
        image: "/images/gallery-puja.jpg",
        samagriPoints: [
          "Strengthening Sun, Jupiter & 10th career house via Vedic Havan",
          "Maa Baglamukhi Yash & Honour mantra recitation",
          "Removes workplace politics and stagnation",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Career Growth Sankalp",
            detail: "Personal Sankalp dedicated to promotion and authority.",
          },
          {
            stepNo: "02",
            title: "Surya & Guru Graha Pujan",
            detail: "Worship of leadership and wisdom-bestowing planets.",
          },
          {
            stepNo: "03",
            title: "Success-Focused Ahuti",
            detail: "Sacred fire offerings with saffron and auspicious woods.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Blessing",
            detail: "Closing Aarti and prayers for recognition.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I want to inquire about Promotion & Career Growth Havan.",
      },
      {
        id: "rajneetik-vijay",
        iconKey: "flag",
        title: "Political Victory",
        badge: "Elections, Public Trust & Power",
        price: "Per Sankalp",
        duration: "2.5 – 3 Hours / Sadhana",
        tagline:
          "Traditional Pitambara ritual for election success, overcoming opposition, and public leadership.",
        image: "/images/maa-baglamukhi.png",
        samagriPoints: [
          "Authentic Maa Baglamukhi Stambhan & Vijay tradition",
          "51-herb special Havan or multi-day Mahamantra option",
          "Strict privacy for campaign and leadership Sankalp",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Rajyoga & Vijay Sankalp",
            detail: "Specific Sankalp for election victory and public support.",
          },
          {
            stepNo: "02",
            title: "Surya, Mangal & Maa Pujan",
            detail: "Invoking planetary strength for leadership and fame.",
          },
          {
            stepNo: "03",
            title: "Special Vijay Maha-Ahuti",
            detail: "Intensive Tantrokta & Vedic offerings for success.",
          },
          {
            stepNo: "04",
            title: "Vijay Purnahuti & Kavach",
            detail: "Energized Vijay Tilak and protective Kavach blessing.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like a consultation for Political Victory Anushthan.",
      },
      {
        id: "court-kachahari-vijay",
        iconKey: "scale",
        title: "Court Case Victory",
        badge: "Legal Relief & Justice",
        price: "Per Sankalp",
        duration: "2 – 3 Hours",
        tagline:
          "For pending court trials, false allegations, and property or legal disputes seeking justice.",
        image: "/images/hero-havan-2.jpg",
        samagriPoints: [
          "Maa Baglamukhi Vak-Stambhan & Nyaya-Vijay mantras",
          "Compatible with Special Lal Mirch 51-herb Vidhi",
          "Both in-person & remote live Sankalp supported",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Justice & Victory Sankalp",
            detail: "Formal Sankalp addressing the pending legal dispute.",
          },
          {
            stepNo: "02",
            title: "Pitambara & Dharma Pujan",
            detail: "Strengthening truth and rightful standing via Puja.",
          },
          {
            stepNo: "03",
            title: "Stambhan & Nyaya Ahuti",
            detail: "Focused fire offerings to quieten unfair opposition.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Vijay Blessing",
            detail: "Aarti, Purnahuti & protective Raksha Sutra.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I need guidance for Court Case Victory Anushthan.",
      },
      {
        id: "kundli-dosh",
        iconKey: "kundli",
        title: "Kundli Dosha Nivaran",
        badge: "Mangal, Kaalsarp, Pitra & Graha",
        price: "Per Sankalp",
        duration: "1.5 – 2.5 Hours",
        tagline:
          "Scriptural pacification of Mangal Dosha, Kaalsarp Dosha, Pitra Dosha, and Navagraha afflictions.",
        image: "/images/puja-kundli-dosh.jpg",
        samagriPoints: [
          "Horoscope check by Pandit Ji to pinpoint active doshas",
          "Combined Navagraha, Mangal, Kaalsarp & Pitra relief",
          "Includes all planetary woods and Shanti Path samagri",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Horoscope & Dosha Review",
            detail: "Reading birth chart to set accurate Shanti Sankalp.",
          },
          {
            stepNo: "02",
            title: "Navagraha & Dosha Vedi Pujan",
            detail: "Invoking afflicted planets, Nagdevta & Pitras.",
          },
          {
            stepNo: "03",
            title: "Planetary Shanti Ahuti",
            detail: "Specific wood & herb offerings for each planet.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Remedies",
            detail: "Closing Aarti and simple ongoing spiritual remedies.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like Kundli Dosha Nivaran Puja (Mangal/Kaalsarp/Pitra).",
      },
      {
        id: "santan-prapti",
        iconKey: "santan",
        title: "Santan Prapti Anushthan",
        badge: "Santan Gopal & Family Bliss",
        price: "Per Sankalp",
        duration: "2 Hours / Special Path",
        tagline:
          "Removing obstacles to parenthood and praying for healthy, virtuous progeny.",
        image: "/images/puja-santan-anushthan.jpg",
        samagriPoints: [
          "Santan Gopal Mantra Jaap with Maa Baglamukhi grace Havan",
          "Satvik Sankalp in the name & Gotra of both spouses",
          "Performed with full privacy and sacred devotion",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Couple Satvik Sankalp",
            detail: "Joint auspicious Sankalp for progeny blessings.",
          },
          {
            stepNo: "02",
            title: "Bal Gopal & Maa Pujan",
            detail: "Shodashopachar worship of Laddu Gopal and Shiva-Parvati.",
          },
          {
            stepNo: "03",
            title: "Santan Gopal Agni Ahuti",
            detail: "Pure offerings of kheer, herbs & cow ghee.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Prasad",
            detail: "Mangal Aarti, Purnahuti & blessed Prasad.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I would like details on Santan Prapti Anushthan.",
      },
      {
        id: "sarva-badha-nivaran",
        iconKey: "protection",
        title: "Sarva Badha Nivaran",
        badge: "All-Obstacle Relief • Online/Offline",
        price: "Per Sankalp",
        duration: "2 Hours / 1–7 Days",
        tagline:
          "Complete Vedic shield against all known and unknown life, health, Vastu, and career hurdles.",
        image: "/images/gal-puja-anushthan.jpg",
        samagriPoints: [
          "36,000 / 1,25,000 Mahamantra Anushthan options included",
          "Holistic clearing of Vastu, Pitra, Nazar & planetary blocks",
          "Live video call Sankalp for devotees across India & abroad",
        ],
        processSteps: [
          {
            stepNo: "01",
            title: "Holistic Relief Sankalp",
            detail: "Universal Sankalp covering family peace and all hurdles.",
          },
          {
            stepNo: "02",
            title: "Sarvadev & Pitambara Pujan",
            detail: "Combined invocation of Kalash, Vastu, Navagraha & Maa.",
          },
          {
            stepNo: "03",
            title: "Sarva-Badha Nashak Ahuti",
            detail: "Powerful Durga & Baglamukhi mantra offerings.",
          },
          {
            stepNo: "04",
            title: "Purnahuti & Family Kavach",
            detail: "Closing Aarti & protective blessings for the entire home.",
          },
        ],
        whatsappMessage:
          "Jai Maa Baglamukhi! I want to inquire about Sarva Badha Nivaran Havan / Online Anushthan.",
      },
    ],
  },
};
