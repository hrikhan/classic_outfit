export type Language = "en" | "bn";

export const toBengaliNumber = (num: number | string): string => {
  const bnDigits: Record<string, string> = {
    "0": "০",
    "1": "১",
    "2": "২",
    "3": "৩",
    "4": "৪",
    "5": "৫",
    "6": "৬",
    "7": "৭",
    "8": "৮",
    "9": "৯",
    ",": ",",
  };
  return num
    .toString()
    .split("")
    .map((char) => bnDigits[char] || char)
    .join("");
};

export const TRANSLATIONS = {
  en: {
    // Navigation
    home: "Home",
    ladiesCollection: "Ladies",
    threePiece: "Three Piece",
    salwarKameez: "Salwar Kameez",
    kurti: "Kurti",
    saree: "Saree",
    onePiece: "One Piece",
    casualWear: "Casual",
    mensCollection: "Men's",
    lungi: "Lungi",
    shirt: "Shirt",
    formalPant: "Formal Pant",
    aboutUs: "About",
    contact: "Contact",
    allCollections: "All Products",
    searchPlaceholder: "Search outfits...",
    searchButton: "Search",
    whatsappOrder: "Order",
    call: "Call",
    categories: "Categories",
    login: "Login",
    admin: "Admin",

    // Announcement bar
    announcements: [
      "Nagurpur, Tangail — Nationwide Delivery",
      "Order via WhatsApp: 01779799197",
      "Cash on Delivery • Check Before Pay",
    ],

    // Hero Slider
    bannerFlashBadge: "Flash Sale",
    bannerFlashTitle: "Ladies Three Piece",
    bannerFlashSub: "Embroidered cotton & chiffon dupatta sets",
    bannerFlashCta: "Shop Now",

    bannerHeritageBadge: "Tangail Heritage",
    bannerHeritageTitle: "Handloom Sarees",
    bannerHeritageSub: "Jamdani & half-silk from Tangail weavers",
    bannerHeritageCta: "Explore",

    bannerNewBadge: "New Arrival",
    bannerNewTitle: "New Cotton Collection",
    bannerNewSub: "Breathable everyday & festive wear",
    bannerNewCta: "View All",

    // Section Headers
    exploreCategories: "Categories",
    popularCategories: "Shop by Category",
    freshInStore: "New",
    ladiesNewArrivals: "Ladies New Arrivals",
    ladiesNewArrivalsSub: "",
    topPriority: "Featured",
    threePieceTitle: "Three Piece",
    threePieceSub: "",
    everydayParty: "Collection",
    kurtiTitle: "Kurti & One Piece",
    kurtiSub: "",
    tangailHeritage: "Men",
    mensEssentialsTitle: "Men's Essentials",
    mensEssentialsSub: "",
    bestSellersTitle: "Best Sellers",
    bestSellersSub: "",
    viewAll: "View All",
    seeAll: "See All",

    // Product Card & Detail
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    cashOnDelivery: "Cash on Delivery",
    viewDetails: "Details",
    selectSize: "Size",
    selectColor: "Color",
    quantity: "Quantity",
    orderWhatsAppPrice: "Order on WhatsApp",
    specifications: "Details",
    fabric: "Fabric",
    work: "Work",
    dispatchedFrom: "Location",
    youMayAlsoLike: "Related Outfits",
    askOnWhatsApp: "Need sizing help?",
    chatWhatsApp: "Ask on WhatsApp",

    // Promo Banner
    promoTag: "Festive Offer",
    promoTitle: "Tangail Sarees & Three Piece",
    promoSub: "Order on WhatsApp with Cash on Delivery across Bangladesh.",
    promoCta: "Shop Three Piece",

    // Features
    whyShopWithUsTitle: "Why Classic Outfit",
    why1Title: "Quality Fabric",
    why1Desc: "Checked for stitch & color",
    why2Title: "WhatsApp Order",
    why2Desc: "One-tap quick ordering",
    why3Title: "Fast Delivery",
    why3Desc: "Tangail & all 64 districts",
    why4Title: "Cash on Delivery",
    why4Desc: "Check parcel before paying",

    // WhatsApp Steps
    howItWorksTag: "Easy Order",
    howItWorksTitle: "Order via WhatsApp",
    howItWorksSub: "Pick your outfit, choose size, and confirm directly.",
    step1Title: "Choose Outfit",
    step1Desc: "Browse ladies & men's styles",
    step2Title: "Pick Size & Color",
    step2Desc: "Select your preferred option",
    step3Title: "Tap WhatsApp",
    step3Desc: "Pre-filled message opens",
    step4Title: "Pay on Delivery",
    step4Desc: "Inspect before payment",

    // Reviews & Location
    reviewsTag: "Reviews",
    reviewsTitle: "Customer Feedback",
    visitTag: "Showroom",
    visitTitle: "Nagurpur, Tangail",
    visitSub: "Visit our store or message anytime on WhatsApp.",
    storeLocationLabel: "Address",
    hoursLabel: "Hours",
    phoneLabel: "Phone",
    emailLabel: "Email",
    mapsLabel: "Google Maps",

    // Footer
    tangailStoreLocation: "Nagurpur Main Market, Tangail",
    openingHours: "Hours",
    satThuHours: "Sat – Thu: 9 AM – 10 PM",
    friHours: "Fri: 2:30 PM – 10 PM",
    online247: "WhatsApp active 24/7",
    allRightsReserved: "All rights reserved.",
  },

  bn: {
    // Navigation
    home: "হোম",
    ladiesCollection: "লেডিস",
    threePiece: "থ্রি-পিস",
    salwarKameez: "সালোয়ার কামিজ",
    kurti: "কুর্তি",
    saree: "শাড়ি",
    onePiece: "ওয়ান পিস",
    casualWear: "ক্যাজুয়াল",
    mensCollection: "পুরুষদের",
    lungi: "লুঙ্গি",
    shirt: "শার্ট",
    formalPant: "প্যান্ট",
    aboutUs: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    allCollections: "সব কালেকশন",
    searchPlaceholder: "পোশাক খুঁজুন...",
    searchButton: "সার্চ",
    whatsappOrder: "অর্ডার",
    call: "কল",
    categories: "ক্যাটাগরি",
    login: "লগইন",
    admin: "অ্যাডমিন",

    // Announcement bar
    announcements: [
      "নাগরপুর, টাঙ্গাইল — দেশব্যাপী ডেলিভারি",
      "হোয়াটসঅ্যাপ অর্ডার: ০১৭৭৯৭৯৯১৯৭",
      "ক্যাশ অন ডেলিভারি • দেখে নেওয়ার সুবিধা",
    ],

    // Hero Slider
    bannerFlashBadge: "ফ্ল্যাশ সেল",
    bannerFlashTitle: "লেডিস থ্রি-পিস",
    bannerFlashSub: "এমব্রয়ডারি কটন ও শিফন ওড়না সেট",
    bannerFlashCta: "এখনই দেখুন",

    bannerHeritageBadge: "টাঙ্গাইল ঐতিহ্য",
    bannerHeritageTitle: "তাঁতের শাড়ি",
    bannerHeritageSub: "জামদানি ও হাফ-সিল্ক শাড়ি",
    bannerHeritageCta: "শাড়ি দেখুন",

    bannerNewBadge: "নতুন কালেকশন",
    bannerNewTitle: "নতুন কটন কালেকশন",
    bannerNewSub: "আরামদায়ক ও উৎসবের পোশাক",
    bannerNewCta: "সব দেখুন",

    // Section Headers
    exploreCategories: "ক্যাটাগরি",
    popularCategories: "ক্যাটাগরি অনুযায়ী দেখুন",
    freshInStore: "নতুন",
    ladiesNewArrivals: "লেডিস নিউ অ্যারাইভালস",
    ladiesNewArrivalsSub: "",
    topPriority: "জনপ্রিয়",
    threePieceTitle: "থ্রি-পিস",
    threePieceSub: "",
    everydayParty: "কালেকশন",
    kurtiTitle: "কুর্তি ও ওয়ান পিস",
    kurtiSub: "",
    tangailHeritage: "পুরুষদের",
    mensEssentialsTitle: "পুরুষদের কালেকশন",
    mensEssentialsSub: "",
    bestSellersTitle: "বেস্ট সেলার্স",
    bestSellersSub: "",
    viewAll: "সব দেখুন",
    seeAll: "সব দেখুন",

    // Product Card & Detail
    inStock: "স্টকে আছে",
    outOfStock: "স্টক শেষ",
    cashOnDelivery: "ক্যাশ অন ডেলিভারি",
    viewDetails: "বিস্তারিত",
    selectSize: "সাইজ",
    selectColor: "রং",
    quantity: "পরিমাণ",
    orderWhatsAppPrice: "হোয়াটসঅ্যাপে অর্ডার করুন",
    specifications: "বিবরণ",
    fabric: "ফেব্রিক",
    work: "কাজ",
    dispatchedFrom: "অবস্থান",
    youMayAlsoLike: "অনুরূপ পোশাক",
    askOnWhatsApp: "সাইজ নিয়ে প্রশ্ন আছে?",
    chatWhatsApp: "হোয়াটসঅ্যাপে জানুন",

    // Promo Banner
    promoTag: "উৎসবের অফার",
    promoTitle: "টাঙ্গাইল শাড়ি ও থ্রি-পিস",
    promoSub: "ক্যাশ অন ডেলিভারিতে দেশব্যাপী হোয়াটসঅ্যাপ অর্ডার।",
    promoCta: "থ্রি-পিস দেখুন",

    // Features
    whyShopWithUsTitle: "কেন ক্লাসিক আউটফিট",
    why1Title: "মানসম্মত কাপড়",
    why1Desc: "সেলাই ও রঙ যাচাইকৃত",
    why2Title: "হোয়াটসঅ্যাপ অর্ডার",
    why2Desc: "এক ক্লিকে দ্রুত অর্ডার",
    why3Title: "দ্রুত ডেলিভারি",
    why3Desc: "টাঙ্গাইল ও সারাদেশে",
    why4Title: "ক্যাশ অন ডেলিভারি",
    why4Desc: "পার্সেল দেখে পরিশোধ",

    // WhatsApp Steps
    howItWorksTag: "সহজ অর্ডার",
    howItWorksTitle: "হোয়াটসঅ্যাপে অর্ডার করুন",
    howItWorksSub: "পোশাক ও সাইজ বেছে সরাসরি অর্ডার কনফার্ম করুন।",
    step1Title: "পোশাক বাছাই",
    step1Desc: "পছন্দের ডিজাইন দেখুন",
    step2Title: "সাইজ ও রং",
    step2Desc: "সঠিক সাইজ নির্বাচন করুন",
    step3Title: "হোয়াটসঅ্যাপ ট্যাপ",
    step3Desc: "অর্ডার মেসেজ তৈরি হবে",
    step4Title: "ডেলিভারিতে পেমেন্ট",
    step4Desc: "দেখে টাকা পরিশোধ করুন",

    // Reviews & Location
    reviewsTag: "রিভিউ",
    reviewsTitle: "ক্রেতাদের মতামত",
    visitTag: "শোরুম",
    visitTitle: "নাগরপুর, টাঙ্গাইল",
    visitSub: "সরাসরি শোরুমে আসুন বা হোয়াটসঅ্যাপে মেসেজ করুন।",
    storeLocationLabel: "ঠিকানা",
    hoursLabel: "সময়",
    phoneLabel: "ফোন",
    emailLabel: "ইমেইল",
    mapsLabel: "গুগল ম্যাপ",

    // Footer
    tangailStoreLocation: "নাগরপুর মেইন বাজার, টাঙ্গাইল",
    openingHours: "সময়সূচি",
    satThuHours: "শনি – বৃহঃ: সকাল ৯ – রাত ১০",
    friHours: "শুক্র: দুপুর ২:৩০ – রাত ১০",
    online247: "হোয়াটসঅ্যাপ ২৪/৭ চালু",
    allRightsReserved: "সর্বস্বত্ব সংরক্ষিত।",
  },
} as const;
