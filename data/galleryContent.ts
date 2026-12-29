export type GalleryCategoryId = "all" | "havan" | "mandir" | "pandit";

export interface GalleryPhotoItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategoryId, "all">;
  title: string;
  caption: string;
  focusTop?: boolean;
}

export interface GalleryCategoryTab {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryPageContent {
  eyebrow: string;
  heading: string;
  subHeading: string;
  categories: GalleryCategoryTab[];
  inspectLabel: string;
  inquireBtn: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  photos: GalleryPhotoItem[];
}

export const GALLERY_PAGE_DATA: Record<"hi" | "en", GalleryPageContent> = {
  hi: {
    eyebrow: "पावन दृश्य संग्रह • नलखेड़ा धाम",
    heading: "पूजा, हवन एवं मंदिर झलकियाँ",
    subHeading:
      "माँ बगलामुखी सिद्ध पीठ में संपन्न वास्तविक हवन, आहुति, मंदिर शिखर व पंडित जी के सान्निध्य की उच्च-गुणवत्ता झलकियाँ (बड़ा दृश्य देखने हेतु फ़ोटो पर क्लिक करें)",
    categories: [
      { id: "all", label: "सभी झलकियाँ" },
      { id: "havan", label: "हवन एवं अनुष्ठान" },
      { id: "mandir", label: "माँ बगलामुखी धाम" },
      { id: "pandit", label: "पंडित जी व विधि" },
    ],
    inspectLabel: "विस्तार से देखें",
    inquireBtn: "इस अनुष्ठान की जानकारी लें",
    closeLabel: "बंद करें",
    prevLabel: "पिछली फ़ोटो",
    nextLabel: "अगली फ़ोटो",
    photos: [
      {
        id: "gal-nalkheda-hero",
        src: "/images/dham-hero-nalkheda.jpg",
        category: "mandir",
        title: "नलखेड़ा धाम विहंगम दृश्य",
        caption: "प्रातःकालीन दिव्य आभा में माँ बगलामुखी सिद्ध पीठ",
      },
      {
        id: "gal-yajman-havan",
        src: "/images/hero-havan-1.jpg",
        category: "havan",
        title: "यजमान संकल्प व अग्नि आहुति",
        caption: "वैदिक मंत्रोच्चार के साथ हवन वेदी पर आहुति अर्पण",
      },
      {
        id: "gal-pandit-profile",
        src: "/images/gal-pandit-profile.jpg",
        category: "pandit",
        title: "पंडित मुरली मनोहर शर्मा जी",
        caption: "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में पूजा मार्गदर्शन",
        focusTop: true,
      },
      {
        id: "gal-vishesh-havan",
        src: "/images/havan-vishesh.jpg",
        category: "havan",
        title: "सामूहिक व विशेष हवन वेदी",
        caption: "यजमान परिवार सहित वैदिक आचार्यों द्वारा पूर्णाहुति",
      },
      {
        id: "gal-maa-darshan",
        src: "/images/maa-baglamukhi.png",
        category: "mandir",
        title: "माँ बगलामुखी पीताम्बरा स्वरूप",
        caption: "स्वर्ण व पीत पुष्पों से अलंकृत माँ पीताम्बरा का पावन दर्शन",
        focusTop: true,
      },
      {
        id: "gal-mukhya-mandir",
        src: "/images/dham-mukhya-mandir.jpg",
        category: "mandir",
        title: "मुख्य मंदिर प्रांगण, नलखेड़ा",
        caption: "पीत ध्वजा से सुशोभित नलखेड़ा धाम का भव्य प्रवेश व प्रांगण",
      },
      {
        id: "gal-havan-2",
        src: "/images/hero-havan-2.jpg",
        category: "havan",
        title: "प्रत्यक्ष व लाइव संकल्प हवन",
        caption: "पंडित जी द्वारा श्रद्धालुओं के नाम-गोत्र से आहुति समर्पण",
      },
      {
        id: "gal-pandit-vedic",
        src: "/images/gal-pandit-vedic.jpg",
        category: "pandit",
        title: "शास्त्रोक्त मंत्रोच्चार व वेदी पूजन",
        caption: "संपुटित मंत्रों के साथ शुद्ध वैदिक अनुष्ठान संपादन",
        focusTop: true,
      },
      {
        id: "gal-lakhundar",
        src: "/images/dham-lakhundar-river.jpg",
        category: "mandir",
        title: "पावन लखुन्दर नदी तट",
        caption: "मंदिर परिसर के समीप शांत व निर्मल लखुन्दर नदी प्रवाह",
      },
      {
        id: "gal-samanya",
        src: "/images/havan-samanya.jpg",
        category: "havan",
        title: "सामान्य हवन एवं शांति पाठ",
        caption: "शुद्ध घी व पलाश समिधा द्वारा परिवार कल्याण हवन",
      },
      {
        id: "gal-stambh",
        src: "/images/dham-stambh-aangan.jpg",
        category: "mandir",
        title: "दीप-स्तंभ एवं आंगन दर्शन",
        caption: "नलखेड़ा सिद्ध पीठ का प्राचीन आंगन व दीप-स्तंभ दृश्य",
      },
      {
        id: "gal-pandit-about",
        src: "/images/pandit-about.jpg",
        category: "pandit",
        title: "पंडित जी एवं मंदिर साधना कक्ष",
        caption: "नलखेड़ा धाम में श्रद्धालुओं का वैदिक परामर्श एवं संकल्प",
        focusTop: true,
      },
    ],
  },
  en: {
    eyebrow: "Sacred Visual Archive • Nalkheda Dham",
    heading: "Puja, Havan & Mandir Gallery",
    subHeading:
      "High-resolution glimpses of authentic Havans, temple courtyards, and Vedic rituals led by Pandit Murli Manohar Sharma Ji (click any frame for full view)",
    categories: [
      { id: "all", label: "All Highlights" },
      { id: "havan", label: "Havan & Ahuti" },
      { id: "mandir", label: "Baglamukhi Dham" },
      { id: "pandit", label: "Pandit Ji & Vidhi" },
    ],
    inspectLabel: "Inspect photo",
    inquireBtn: "Inquire About This Ritual",
    closeLabel: "Close",
    prevLabel: "Previous photo",
    nextLabel: "Next photo",
    photos: [
      {
        id: "gal-nalkheda-hero",
        src: "/images/dham-hero-nalkheda.jpg",
        category: "mandir",
        title: "Nalkheda Dham Overview",
        caption: "Morning serenity across Maa Baglamukhi Siddha Peeth",
      },
      {
        id: "gal-yajman-havan",
        src: "/images/hero-havan-1.jpg",
        category: "havan",
        title: "Yajman Sankalp & Sacred Fire",
        caption: "Vedic Ahuti offerings with personalized mantra Sankalp",
      },
      {
        id: "gal-pandit-profile",
        src: "/images/gal-pandit-profile.jpg",
        category: "pandit",
        title: "Pandit Murli Manohar Sharma Ji",
        caption: "Guiding devotees at Maa Baglamukhi Siddha Peeth, Nalkheda",
        focusTop: true,
      },
      {
        id: "gal-vishesh-havan",
        src: "/images/havan-vishesh.jpg",
        category: "havan",
        title: "Vishesh Havan & Purnahuti",
        caption: "Devotees participating in collective Vedic chanting",
      },
      {
        id: "gal-maa-darshan",
        src: "/images/maa-baglamukhi.png",
        category: "mandir",
        title: "Maa Baglamukhi Pitambara Shringar",
        caption: "Sacred golden-yellow floral adornment at Nalkheda Dham",
        focusTop: true,
      },
      {
        id: "gal-mukhya-mandir",
        src: "/images/dham-mukhya-mandir.jpg",
        category: "mandir",
        title: "Main Mandir Courtyard",
        caption: "Saffron flags and sacred courtyard of Nalkheda Dham",
      },
      {
        id: "gal-havan-2",
        src: "/images/hero-havan-2.jpg",
        category: "havan",
        title: "In-Person & Live Sankalp Session",
        caption: "Pandit Ji offering sacred Ahuti on behalf of devotees",
      },
      {
        id: "gal-pandit-vedic",
        src: "/images/gal-pandit-vedic.jpg",
        category: "pandit",
        title: "Vedic Chanting & Altar Setup",
        caption: "Scripturally accurate rituals conducted with devotion",
        focusTop: true,
      },
      {
        id: "gal-lakhundar",
        src: "/images/dham-lakhundar-river.jpg",
        category: "mandir",
        title: "Sacred Lakhundar River Bank",
        caption: "Tranquil river shore bordering the ancient Siddha Peeth",
      },
      {
        id: "gal-samanya",
        src: "/images/havan-samanya.jpg",
        category: "havan",
        title: "Samanya Havan & Shanti Path",
        caption: "Family peace and positive energy ritual",
      },
      {
        id: "gal-stambh",
        src: "/images/dham-stambh-aangan.jpg",
        category: "mandir",
        title: "Deep-Stambh & Courtyard",
        caption: "Traditional lamp pillar and sandstone courtyard at the Mandir",
      },
      {
        id: "gal-pandit-about",
        src: "/images/pandit-about.jpg",
        category: "pandit",
        title: "Pandit Ji & Consultation Desk",
        caption: "Personal Kundli & Sankalp guidance at Nalkheda Dham",
        focusTop: true,
      },
    ],
  },
};
