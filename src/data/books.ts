import { BookId, BookSlide } from '../types';

export interface BookHighlight {
  title: string;
  subtitle: string;
  desc: string;
}

export interface BookThemeTokens {
  id: BookId;
  pageBg: string;
  pageSelection: string;
  topBanner: string;
  topBannerDivider: string;
  topBannerSparkle: string;
  headerBorder: string;
  headerSubtitleText: string;
  headerSubtitleBorder: string;
  navHoverText: string;
  countBadge: string;
  softBtn: string;
  primaryBtn: string;
  cardBorder: string;
  cardBorderStrong: string;
  dividerBorder: string;
  softSurface: string;
  softSurfaceBorder: string;
  sliderStageBg: string;
  sliderGlowTop: string;
  sliderGlowBottom: string;
  sliderBadgeBg: string;
  sliderArrowText: string;
  sliderThumbActive: string;
  sliderThumbHover: string;
  sliderThumbActiveText: string;
  sliderDotActive: string;
  sliderDotInactive: string;
  sliderThumbIndicator: string;
  kickerText: string;
  kickerIcon: string;
  subtitleText: string;
  priceAccentText: string;
  stepperRing: string;
  stepperHover: string;
  secondaryCta: string;
  secondaryCtaIcon: string;
  avatarCircle: string;
  highlightCard: string;
  highlightSubtitle: string;
  highlightIcon: string;
  authorCardBg: string;
  authorPortraitBorder: string;
  authorCalloutBg: string;
  authorPill: string;
  modalHeader: string;
  modalHeaderSub: string;
  stepBarBg: string;
  stepNodeActive: string;
  stepLabelActive: string;
  stepConnectorPending: string;
  focusInput: string;
  stickyBarBorder: string;
  stickyCountDot: string;
  quickPayBtn: string;
  drawerActiveCard: string;
  drawerActiveTag: string;
  footerTitleAccent: string;
  footerSubtext: string;
  footerHoverLink: string;
  footerPinIcon: string;
  floatingWaOffsetClass?: string;
}

export interface BookConfig {
  id: BookId;
  slug: string;
  title: string;
  hindiDisplayTitle: string;
  subtitle: string;
  englishSubtitle: string;
  googleSheetName: string;
  pricePerUnit: number;
  deliveryCharge: number;
  isbn: string;
  publisher: string;
  category: string;
  languageLabel: string;
  editionBadge: string;
  editionSpec: string;
  coverImage: string;
  headerLogoImage?: string;
  whatsappInquiryMessage: string;
  shareTitle: string;
  shareText: string;
  slides: BookSlide[];
  aboutHeading: string;
  aboutParagraphs: string[];
  highlights: BookHighlight[];
  authorRole: string;
  authorOrg: string;
  authorEmail?: string;
  authorParagraphs: string[];
  authorHighlightQuote: string;
  authorBadges: { icon: 'sparkles' | 'shield' | 'heart'; label: string }[];
  footerBlurb: string;
  theme: BookThemeTokens;
}

const FIN_SAKHI_THEME: BookThemeTokens = {
  id: 'fin-sakhi',
  pageBg: 'bg-[#FCF9F9]',
  pageSelection: 'selection:bg-rose-200 selection:text-rose-900',
  topBanner: 'bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 border-b border-rose-800',
  topBannerDivider: 'text-rose-300',
  topBannerSparkle: 'text-amber-400',
  headerBorder: 'border-rose-100',
  headerSubtitleText: 'text-rose-700/70',
  headerSubtitleBorder: 'border-rose-200',
  navHoverText: 'hover:text-rose-700',
  countBadge: 'bg-rose-100 text-rose-800',
  softBtn: 'text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200',
  primaryBtn: 'text-white bg-rose-700 hover:bg-rose-800 active:bg-rose-900',
  cardBorder: 'border-rose-100/90',
  cardBorderStrong: 'border-rose-200/80',
  dividerBorder: 'border-rose-100',
  softSurface: 'bg-rose-50/50',
  softSurfaceBorder: 'border-rose-100',
  sliderStageBg: 'bg-gradient-to-b from-rose-50/60 via-amber-50/30 to-rose-100/40 border-rose-100/80',
  sliderGlowTop: 'bg-rose-300/20',
  sliderGlowBottom: 'bg-amber-200/20',
  sliderBadgeBg: 'bg-rose-950/80 text-white',
  sliderArrowText: 'text-rose-900 border-rose-100',
  sliderThumbActive: 'border-rose-600 bg-rose-50/80 ring-2 ring-rose-500/20',
  sliderThumbHover: 'hover:border-rose-200 hover:bg-rose-50/30',
  sliderThumbActiveText: 'text-rose-900 font-semibold',
  sliderDotActive: 'bg-rose-700',
  sliderDotInactive: 'bg-rose-200 hover:bg-rose-300',
  sliderThumbIndicator: 'bg-rose-600',
  kickerText: 'text-rose-700',
  kickerIcon: 'text-rose-600',
  subtitleText: 'text-rose-800',
  priceAccentText: 'text-rose-700',
  stepperRing: 'border-rose-200',
  stepperHover: 'hover:bg-rose-50 active:bg-rose-100',
  secondaryCta: 'bg-amber-50 hover:bg-amber-100/80 text-amber-950 border border-amber-200/80',
  secondaryCtaIcon: 'text-amber-700',
  avatarCircle: 'bg-rose-100 border-rose-200 text-rose-800',
  highlightCard: 'bg-rose-50/40 border-rose-100/70 hover:bg-rose-50',
  highlightSubtitle: 'text-rose-700/80',
  highlightIcon: 'text-rose-600',
  authorCardBg: 'bg-gradient-to-br from-white via-rose-50/30 to-amber-50/20 border-rose-100',
  authorPortraitBorder: 'border-amber-200/90',
  authorCalloutBg: 'bg-amber-50/60 border-amber-200/60',
  authorPill: 'bg-white border-rose-200 text-rose-800',
  modalHeader: 'bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white',
  modalHeaderSub: 'text-rose-200',
  stepBarBg: 'bg-rose-50/70 border-b border-rose-100',
  stepNodeActive: 'bg-rose-700 text-white ring-4 ring-rose-200/80',
  stepLabelActive: 'text-rose-950 font-bold',
  stepConnectorPending: 'bg-rose-200',
  focusInput: 'border-slate-300 focus:ring-rose-200 focus:border-rose-600',
  stickyBarBorder: 'border-rose-200',
  stickyCountDot: 'bg-rose-600 text-white',
  quickPayBtn: 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100',
  drawerActiveCard: 'border-rose-500 bg-rose-50/80 ring-2 ring-rose-500/20',
  drawerActiveTag: 'bg-rose-700 text-white',
  footerTitleAccent: 'text-rose-400',
  footerSubtext: 'text-rose-300/80',
  footerHoverLink: 'hover:text-rose-400',
  footerPinIcon: 'text-rose-400',
};

const CANCER_BOOK_THEME: BookThemeTokens = {
  id: 'cancer-kash-se-aas-ka-safar',
  pageBg: 'bg-[#F2FAFB]',
  pageSelection: 'selection:bg-pink-200 selection:text-teal-950',
  topBanner: 'bg-gradient-to-r from-teal-950 via-teal-900 to-teal-950 border-b border-teal-800',
  topBannerDivider: 'text-teal-300',
  topBannerSparkle: 'text-pink-400',
  headerBorder: 'border-teal-100',
  headerSubtitleText: 'text-teal-700/80',
  headerSubtitleBorder: 'border-teal-200',
  navHoverText: 'hover:text-pink-700',
  countBadge: 'bg-teal-100 text-teal-800',
  softBtn: 'text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200',
  primaryBtn: 'text-white bg-pink-700 hover:bg-pink-800 active:bg-pink-900',
  cardBorder: 'border-teal-100/90',
  cardBorderStrong: 'border-teal-200/80',
  dividerBorder: 'border-teal-100',
  softSurface: 'bg-teal-50/60',
  softSurfaceBorder: 'border-teal-100',
  sliderStageBg: 'bg-gradient-to-b from-teal-50/70 via-cyan-50/40 to-pink-50/30 border-teal-100/80',
  sliderGlowTop: 'bg-teal-300/25',
  sliderGlowBottom: 'bg-pink-300/20',
  sliderBadgeBg: 'bg-teal-950/85 text-white',
  sliderArrowText: 'text-teal-900 border-teal-100',
  sliderThumbActive: 'border-pink-600 bg-teal-50/80 ring-2 ring-pink-500/20',
  sliderThumbHover: 'hover:border-teal-200 hover:bg-teal-50/40',
  sliderThumbActiveText: 'text-teal-950 font-semibold',
  sliderDotActive: 'bg-pink-700',
  sliderDotInactive: 'bg-teal-200 hover:bg-teal-300',
  sliderThumbIndicator: 'bg-pink-600',
  kickerText: 'text-pink-700',
  kickerIcon: 'text-pink-600',
  subtitleText: 'text-teal-800',
  priceAccentText: 'text-pink-700',
  stepperRing: 'border-teal-200',
  stepperHover: 'hover:bg-teal-50 active:bg-teal-100',
  secondaryCta: 'bg-teal-50 hover:bg-teal-100/90 text-teal-950 border border-teal-200/90',
  secondaryCtaIcon: 'text-pink-700',
  avatarCircle: 'bg-teal-100 border-teal-200 text-teal-900',
  highlightCard: 'bg-teal-50/45 border-teal-100/80 hover:bg-teal-50/90',
  highlightSubtitle: 'text-pink-700/90',
  highlightIcon: 'text-pink-600',
  authorCardBg: 'bg-gradient-to-br from-white via-teal-50/40 to-pink-50/25 border-teal-100',
  authorPortraitBorder: 'border-teal-300/80',
  authorCalloutBg: 'bg-teal-50/70 border-teal-200/70',
  authorPill: 'bg-white border-teal-200 text-teal-900',
  modalHeader: 'bg-gradient-to-r from-teal-900 via-teal-800 to-teal-900 text-white',
  modalHeaderSub: 'text-teal-200',
  stepBarBg: 'bg-teal-50/80 border-b border-teal-100',
  stepNodeActive: 'bg-pink-700 text-white ring-4 ring-pink-200/80',
  stepLabelActive: 'text-teal-950 font-bold',
  stepConnectorPending: 'bg-teal-200',
  focusInput: 'border-slate-300 focus:ring-teal-200 focus:border-teal-600',
  stickyBarBorder: 'border-teal-200',
  stickyCountDot: 'bg-pink-700 text-white',
  quickPayBtn: 'bg-teal-50 border-teal-200 text-teal-900 hover:bg-teal-100',
  drawerActiveCard: 'border-pink-600 bg-teal-50/80 ring-2 ring-pink-500/20',
  drawerActiveTag: 'bg-pink-700 text-white',
  footerTitleAccent: 'text-pink-400',
  footerSubtext: 'text-teal-300/90',
  footerHoverLink: 'hover:text-pink-400',
  footerPinIcon: 'text-teal-400',
};

export const BOOKS_CATALOG: Record<BookId, BookConfig> = {
  'fin-sakhi': {
    id: 'fin-sakhi',
    slug: 'fin-sakhi',
    title: 'Fin सखी',
    hindiDisplayTitle: 'Fin सखी – वित्तीय साक्षरता से सशक्त नारी',
    subtitle: 'वित्तीय साक्षरता से सशक्त नारी',
    englishSubtitle: 'Financial Literacy & Empowerment for Women',
    googleSheetName: 'Fin Sakhi',
    pricePerUnit: 465,
    deliveryCharge: 40,
    isbn: '978-93-5915-918-8',
    publisher: 'Ved Shaili Publication',
    category: 'Finance & Women Empowerment',
    languageLabel: 'हिंदी (Hindi)',
    editionBadge: 'Paperback Edition · ISBN: 978-93-5915-918-8',
    editionSpec: 'प्रथम संस्करण (Paperback)',
    coverImage: '/assets/aistudio/InShot_20261024_114452736_5c54fa8f.jpg',
    headerLogoImage: '/assets/aistudio/InShot_20261116_235545513_ccfc5b67.jpg',
    whatsappInquiryMessage:
      "Namaste! I want to order the book 'Fin सखी' by author pratima k. Please guide me.",
    shareTitle: 'Fin सखी - वित्तीय साक्षरता से सशक्त नारी',
    shareText:
      'महिला सशक्तिकरण एवं वित्तीय साक्षरता की व्यावहारिक पुस्तक "Fin सखी" (लेखिका: प्रतिमा)। यहाँ से सीधे UPI / QR द्वारा ऑर्डर करें:',
    slides: [
      {
        id: 'mockup',
        title: '3D Hardcover Edition',
        hindiTitle: 'पुस्तक का 3D स्वरूप',
        subtitle: 'Hardbound Collector Quality',
        imageUrl: '/assets/aistudio/book_3d_mockup.jpg',
        badge: 'Official Edition',
        description: 'विशेष हार्डकवर और उच्च गुणवत्ता वाले पन्नों के साथ तैयार की गई आधिकारिक प्रति।',
      },
      {
        id: 'front',
        title: 'Front Cover Artwork',
        hindiTitle: 'मुख्य आवरण पृष्ठ',
        subtitle: 'Fin सखी - वित्तीय साक्षरता से सशक्त नारी',
        imageUrl: '/assets/aistudio/InShot_20261024_114452736_5c54fa8f.jpg',
        badge: 'Front Cover',
        description: 'सोने की नक्काशी और प्रेरणादायी चित्रकारी से सुसज्जित आकर्षक कवर।',
      },
      {
        id: 'back',
        title: 'Back Cover & Author Bio',
        hindiTitle: 'पृष्ठ आवरण एवं लेखिका परिचय',
        subtitle: 'About Book & Banker Author Pratima',
        imageUrl: '/assets/aistudio/InShot_20261023_222728072_fd01513f.jpg',
        badge: 'ISBN: 978-93-5915-918-8',
        description: 'पुस्तक का विस्तृत सारांश, लेखिका प्रतिमा जी का जीवन परिचय एवं आधिकारिक ISBN बारकोड।',
      },
      {
        id: 'spread',
        title: 'Full Dust Jacket Spread',
        hindiTitle: 'सम्पूर्ण आवरण विस्तार',
        subtitle: 'Complete Front, Spine & Back Spread',
        imageUrl: '/assets/aistudio/InShot_20261023_222845668_b9d505d2.jpg',
        badge: 'Complete Jacket',
        description: 'फ्रंट कवर, स्पाइन एवं बैक कवर का सम्पूर्ण प्रिंट स्वरूप।',
      },
      {
        id: 'edition-stack',
        title: 'Author Collector Stack',
        hindiTitle: 'लेखिका संग्रह संस्करण',
        subtitle: 'Fin सखी · Pratima Edition',
        imageUrl: '/assets/aistudio/InShot_20261117_005733189_90585b24.jpg',
        badge: 'Pratima Edition',
        description: 'लेखिका प्रतिमा के हस्ताक्षर और प्रीमियम प्रिंट फिनिश के साथ Fin सखी पुस्तक संग्रह।',
      },
    ],
    aboutHeading: 'हर महिला के आर्थिक रूप से आत्मनिर्भर बनने की व्यावहारिक मार्गदर्शिका',
    aboutParagraphs: [
      '“Fin सखी” केवल एक पुस्तक नहीं, बल्कि हर महिला के आर्थिक रूप से आत्मनिर्भर और सशक्त बनने के लिए व्यावहारिक मार्गदर्शिका है। आज के दौर में महिलाओं के लिए वित्तीय साक्षरता (Financial Literacy) अत्यंत आवश्यक है। यह पुस्तक बेहद सरल और सुबोध भाषा में बजट प्रबंधन, बचत की आदत, निवेश के स्मार्ट विकल्प, आधुनिक डिजिटल बैंकिंग, सुरक्षा बीमा, ऋण (Loans) और महिलाओं के लिए विशेष सरकारी योजनाओं की संपूर्ण जानकारी देती है।',
      'चाहे आप कामकाजी महिला हों या गृहणी, यह पुस्तक आपको बिना किसी संकोच के सही और स्वतंत्र वित्तीय निर्णय लेने में सक्षम बनाती है ताकि आप अपना और अपने परिवार का भविष्य सुरक्षित कर सकें।',
    ],
    highlights: [
      {
        title: 'बजट प्रबंधन व बचत की आदत',
        subtitle: 'Household Budgeting & Daily Savings',
        desc: 'महीने के खर्चों का आसान हिसाब और पैसे बचाने की व्यावहारिक पद्धतियाँ।',
      },
      {
        title: 'निवेश के स्मार्ट विकल्प',
        subtitle: 'Smart Investment Options',
        desc: 'FD, RD, म्यूचुअल फंड, गोल्ड और महिलाओं के लिए सुरक्षित निवेश माध्यम।',
      },
      {
        title: 'आधुनिक डिजिटल बैंकिंग',
        subtitle: 'Safe Digital Banking & UPI',
        desc: 'गूगल पे, फोनपे, नेटबैंकिंग और ऑनलाइन फ्रॉड से बचने के सुरक्षा नियम।',
      },
      {
        title: 'सुरक्षा बीमा (Insurance) की समझ',
        subtitle: 'Life & Health Insurance',
        desc: 'जीवन और स्वास्थ्य बीमा क्यों जरूरी है और सही पॉलिसी कैसे चुनें।',
      },
      {
        title: 'ऋण (Loans) व क्रेडिट स्कोर',
        subtitle: 'Loans & Credit Awareness',
        desc: 'होम लोन, पर्सनल लोन, बिजनेस लोन और कम ब्याज दर प्राप्त करने के नुस्खे।',
      },
      {
        title: 'महिलाओं हेतु विशेष सरकारी योजनाएँ',
        subtitle: 'Government Schemes for Women',
        desc: 'मुद्रा योजना, महिला सम्मान बचत पत्र, सुकन्या समृद्धि व स्वरोजगार सब्सिडी।',
      },
    ],
    authorRole: 'Banker & Bestselling Author',
    authorOrg: 'अधिकारी, प्रतिष्ठित सरकारी बैंक',
    authorParagraphs: [
      'प्रतिमा एक लेखिका एवं कवयित्री हैं, जो वर्तमान में एक प्रतिष्ठित सरकारी बैंक में अधिकारी के पद पर कार्यरत हैं। पेशे से बैंकर होने के कारण वित्तीय मामलों पर उनकी गहरी पकड़ है।',
      '“अस्तित्व की पहचान”, “कैंसर: काश से आस का सफ़र” और “हम बैंकर” जैसी नेशनल बेस्टसेलर पुस्तकों के बाद, महिलाओं को आर्थिक रूप से सशक्त बनाने की दिशा में यह उनकी एक और बेहतरीन और अमूल्य प्रस्तुति है।',
    ],
    authorHighlightQuote:
      'कैंसर जैसी गंभीर और चुनौतीपूर्ण बीमारी से जूझने के बाद भी उन्होंने कभी हार नहीं मानी और अपने लेखन के प्रति अटूट जज्बे को जीवित रखा। उनकी प्रेरणादायी जीवन-यात्रा और अदम्य साहस का ही परिणाम है कि वे लगातार समाज को जागरूक करने वाली रचनाएँ दे रही हैं।',
    authorBadges: [
      { icon: 'sparkles', label: 'National Bestselling Author' },
      { icon: 'shield', label: 'Public Sector Bank Officer' },
      { icon: 'heart', label: 'Cancer Survivor & Inspiration' },
    ],
    footerBlurb:
      'हर महिला के आर्थिक रूप से आत्मनिर्भर और सशक्त बनने के लिए व्यावहारिक मार्गदर्शिका। लेखिका: प्रतिमा (बैंकर एवं कवयित्री)।',
    theme: FIN_SAKHI_THEME,
  },
  'cancer-kash-se-aas-ka-safar': {
    id: 'cancer-kash-se-aas-ka-safar',
    slug: 'cancer-kash-se-aas-ka-safar',
    title: 'कैंसर : काश से आस का सफर',
    hindiDisplayTitle: 'कैंसर : काश से आस का सफर (Cancer : Kash Se Aas ka Safar)',
    subtitle: 'Cancer : Kash Se Aas ka Safar',
    englishSubtitle: 'Stories that reflect courage, faith & hope',
    googleSheetName: 'कैंसर : काश से आस का सफर',
    pricePerUnit: 230,
    deliveryCharge: 40,
    isbn: '978-93-95374-58-3',
    publisher: 'StoryMirror',
    category: 'Non Fiction · Inspirational Memoir',
    languageLabel: 'हिंदी (Hindi)',
    editionBadge: 'Non Fiction · Publisher: StoryMirror · ISBN: 978-93-95374-58-3',
    editionSpec: 'Paperback (StoryMirror)',
    coverImage: '/assets/aistudio/cancer-kash-se-aas-taq-front__1__e5a3fe6c.jpg',
    whatsappInquiryMessage:
      "Namaste! I want to order the book 'कैंसर : काश से आस का सफर' by author Pratima K. Please guide me.",
    shareTitle: 'कैंसर : काश से आस का सफर (Cancer : Kash Se Aas ka Safar) - प्रतिमा',
    shareText:
      'लेखिका प्रतिमा की सच्ची घटनाओं पर आधारित प्रेरणादायी पुस्तक "कैंसर : काश से आस का सफर" (StoryMirror · ISBN 978-93-95374-58-3)। यहाँ से सीधे ऑर्डर करें:',
    slides: [
      {
        id: 'cancer-front',
        title: 'Front Cover Artwork',
        hindiTitle: 'मुख्य आवरण पृष्ठ',
        subtitle: 'कैंसर : काश से आस का सफ़र · प्रतिमा',
        imageUrl: '/assets/aistudio/cancer-kash-se-aas-taq-front__1__e5a3fe6c.jpg',
        badge: 'Front Cover',
        description: 'अंतहीन आशा, जीवन और संघर्ष को दर्शाता StoryMirror द्वारा प्रकाशित मूल मुख्य आवरण।',
      },
      {
        id: 'cancer-back',
        title: 'Back Cover & Author Bio',
        hindiTitle: 'पृष्ठ आवरण एवं लेखिका परिचय',
        subtitle: 'StoryMirror · Non Fiction · ₹230',
        imageUrl: '/assets/aistudio/cancer-kash-se-aas-taq-back_TmcAHGm__1__cb017b9e.jpg',
        badge: 'ISBN: 978-93-95374-58-3',
        description: 'पुस्तक का संपूर्ण विवरण, लेखिका प्रतिमा जी का परिचय, StoryMirror लोगो एवं आधिकारिक ISBN बारकोड।',
      },
      {
        id: 'cancer-spread',
        title: 'Full Dust Jacket Spread',
        hindiTitle: 'सम्पूर्ण आवरण विस्तार',
        subtitle: 'Complete Front, Spine & Back Jacket',
        imageUrl: '/assets/aistudio/cancer-kash-se-aas-taq-front-back-final_Knt8iiL__1__e2de85e9.jpg',
        badge: 'Complete Jacket',
        description: 'फ्रंट कवर, स्पाइन एवं बैक कवर का सम्पूर्ण प्रिंट स्वरूप (Cover Design: Debabrata Sahoo)।',
      },
    ],
    aboutHeading: 'संघर्षशील और हृदयस्पर्शी कहानी संग्रह — काश से आस तक का प्रेरणादायी सफर',
    aboutParagraphs: [
      'कहतें हैं कि किताब वह जरिया है, जहाँ हम अपने विचारों को सही रूप में अभिव्यक्त कर पाते हैं। अगर अपने जीवन के पन्नों को करी-दर-करी संजोना और समझना चाहते हैं, तो किताब से अच्छा कोई माध्यम नहीं हो सकता। यही वजह है कि लेखिका ने अपने कैंसर इलाज के निजी अनुभवों और विचारों को साझा करने के लिए इस किताब को लिखा है। यह दिल को छूने वाली, \'संघर्षशील और हृदयस्पर्शी कहानी संग्रह\' है, जिसमें कैंसर ही नहीं बल्कि जीवन की हर विपरीत परिस्थितियों से भी सामना करने के लिए हिम्मत मिलती है।',
      'लेखिका के अनुसार “कैंसर- काश से आस का सफर” की कहानी, सच्ची घटनाओं पर आधारित यह किताब कुछ उनकी यादों में बसी है और कुछ एहसासों में बसी है। लेखिका के अपने अंतहीन आशा, अटूट विश्वास और सकारात्मक सोच से कैंसर से लड़ने की शक्ति को इस रूप में प्रस्तुत किया है, जिससे कई कैंसर रोगियों के लिए ही नहीं, वरन आम जिंदगी की नाउम्मीदी को सकारात्मक दृष्टिकोण देने में साबित हो सकती है। यह कहानी है, उन संघर्षों, आशाओं और उम्मीदों की, जिससे हम अपने जीवन को सही ढंग से जीने का सलीका सीख सकते हैं।',
    ],
    highlights: [
      {
        title: 'सच्ची घटनाओं पर आधारित अनुभव',
        subtitle: 'True-Life Treatment Memoir',
        desc: 'कैंसर इलाज के निजी अनुभवों, यादों और गहरे एहसासों की मार्मिक प्रस्तुति।',
      },
      {
        title: 'अंतहीन आशा व अटूट विश्वास',
        subtitle: 'Endless Hope & Unshakeable Faith',
        desc: 'निराशा के क्षणों में भी जीवन के प्रति उम्मीद और विश्वास जगाने वाली सोच।',
      },
      {
        title: 'सकारात्मक सोच से लड़ने की शक्ति',
        subtitle: 'Power of Positive Mindset',
        desc: 'रोगियों व उनके परिवारों को मानसिक मजबूती और नई ऊर्जा देने वाले अध्याय।',
      },
      {
        title: 'विपरीत परिस्थितियों में हिम्मत',
        subtitle: 'Courage Through Every Storm',
        desc: 'सिर्फ बीमारी ही नहीं, बल्कि जीवन की हर कठिन चुनौती का डटकर सामना करने की प्रेरणा।',
      },
      {
        title: 'नाउम्मीदी से सकारात्मक दृष्टिकोण',
        subtitle: 'Perspective for Everyday Life',
        desc: 'आम जीवन की उदासी और डर को उम्मीद में बदलने वाला संवेदनशील दृष्टिकोण।',
      },
      {
        title: 'जीवन जीने का सही सलीका',
        subtitle: 'Art of Meaningful Living',
        desc: 'संघर्ष, आशा और उम्मीद के बीच जीवन को खुलकर व सम्मान से जीने की सीख।',
      },
    ],
    authorRole: 'Writer, Poet & Public Sector Bank Officer',
    authorOrg: 'टाटा मेमोरियल हॉस्पिटल, मुंबई में उपचार के दौरान रचित',
    authorEmail: 'astitva.pahchan@gmail.com',
    authorParagraphs: [
      'प्रतिमा एक लेखिका एवं कवयित्री हैं। साथ ही साथ एक प्रतिष्ठित बैंक में अधिकारी के पद पर कार्यरत हैं। इन्हें कवितायें और लेखन में बहुत रुचि है।',
      'पुस्तक “कैंसर- काश से आस का सफर” की कहानी, उनके सपनों को एक साकार रूप देने में अग्रसर कदम है। (Publisher: StoryMirror · Cover Design by Debabrata Sahoo)',
    ],
    authorHighlightQuote:
      'दुर्भाग्यवश कैंसर से पीड़ित हैं, और टाटा मेमोरियल हॉस्पिटल” मुंबई में इलाज़ करा रही हैं। कैंसर से जूझते हुए भी, अपनी जिंदगी से हार न मानते हुए, अपने सपनों को एक साकार रूप देना चाहती हैं।',
    authorBadges: [
      { icon: 'heart', label: 'Cancer Fighter & Inspiration' },
      { icon: 'shield', label: 'Bank Officer & Poet' },
      { icon: 'sparkles', label: 'Published by StoryMirror' },
    ],
    footerBlurb:
      'कैंसर इलाज के निजी अनुभवों, अंतहीन आशा, अटूट विश्वास और सकारात्मक सोच पर आधारित प्रेरणादायी कृति। लेखिका: प्रतिमा · प्रकाशक: StoryMirror।',
    theme: CANCER_BOOK_THEME,
  },
};

export const ORDERED_BOOKS: BookConfig[] = [
  BOOKS_CATALOG['fin-sakhi'],
  BOOKS_CATALOG['cancer-kash-se-aas-ka-safar'],
];

export const DEFAULT_BOOK_ID: BookId = 'fin-sakhi';

export const resolveBookFromQuery = (search: string): BookId => {
  if (!search) return DEFAULT_BOOK_ID;
  const params = new URLSearchParams(search);
  const raw = params.get('book')?.trim().toLowerCase();
  if (!raw) return DEFAULT_BOOK_ID;

  if (
    raw === 'cancer-kash-se-aas-ka-safar' ||
    raw === 'cancer' ||
    raw === 'kash-se-aas'
  ) {
    return 'cancer-kash-se-aas-ka-safar';
  }
  return 'fin-sakhi';
};
