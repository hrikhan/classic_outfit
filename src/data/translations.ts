export type Language = "en" | "bn";

export const toBengaliNumber = (num: number | string): string => {
  const bnDigits: { [key: string]: string } = {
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
    // Header & Nav
    home: "Home",
    ladiesCollection: "Ladies Collection",
    threePiece: "Three Piece",
    salwarKameez: "Salwar Kameez",
    kurti: "Kurti & Tunic",
    saree: "Tangail Saree",
    onePiece: "One Piece",
    casualWear: "Ladies Casual",
    mensCollection: "Men's Wear",
    lungi: "Tangail Lungi",
    shirt: "Formal Shirt",
    formalPant: "Formal Pant",
    aboutUs: "About Us",
    contact: "Contact & Store",
    allCollections: "All Collections",
    searchPlaceholder: "Search Three Piece, Saree, Kurti, Lungi...",
    searchButton: "Search",
    whatsappOrder: "Order on WhatsApp",
    call: "Call",
    categories: "Categories",

    // Announcement bar
    announcements: [
      "✨ Festive Collection In Store — Nagurpur, Tangail",
      "🚚 Fast Delivery in Tangail & All 64 Districts",
      "📱 Order via WhatsApp: 01779799197",
      "⭐ Cash on Delivery • Check Parcel Before Payment",
    ],

    // Slider Banners
    bannerFlashBadge: "⚡ 24-Hour Flash Sale",
    bannerFlashTitle: "Up To 25% Off Ladies Three Piece Collection",
    bannerFlashSub: "Exclusive unstitched luxury cotton three piece suits with chiffon dupattas.",
    bannerFlashCta: "Shop Flash Sale",

    bannerHeritageBadge: "🏛️ Tangail Heritage",
    bannerHeritageTitle: "Nagurpur Handloom Sarees & Three Piece",
    bannerHeritageSub: "Authentic Jamdani, Half-Silk, and combed cotton directly from master Tangail artisans.",
    bannerHeritageCta: "Explore Heritage",

    bannerNewBadge: "✨ Fresh Arrival",
    bannerNewTitle: "New Season Cotton Three Piece Sets",
    bannerNewSub: "Intricate neckline embroidery, soft breathable voile cottons, and matching pants from ৳2,250.",
    bannerNewCta: "View Three Pieces",

    // Common Sections
    exploreCategories: "Explore Categories",
    popularCategories: "Popular Categories",
    freshInStore: "Fresh In Store",
    ladiesNewArrivals: "Ladies New Arrivals",
    ladiesNewArrivalsSub: "Latest handpicked block prints, voile cottons, and embroidery",
    topPriority: "Top Priority",
    threePieceTitle: "Three Piece Collection",
    threePieceSub: "Combed cotton, organza & georgette 3-piece suits with digital dupattas",
    everydayParty: "Everyday & Party",
    kurtiTitle: "Kurti & One Piece Gowns",
    kurtiSub: "Contemporary chic tunics and floor-length festive gowns",
    tangailHeritage: "Tangail Heritage",
    mensEssentialsTitle: "Men's Essentials",
    mensEssentialsSub: "Authentic Tangail fine cotton lungis, executive shirts, and stretch pants",
    bestSellersTitle: "Best Sellers",
    bestSellersSub: "The most ordered designs in Nagurpur & Tangail this month",
    viewAll: "View All",
    seeAll: "See All →",

    // Product Card & Details
    inStock: "In Stock & Ready to Ship",
    outOfStock: "Out of Stock",
    cashOnDelivery: "Cash on Delivery Available",
    viewDetails: "View Details",
    selectSize: "Select Size",
    selectColor: "Color Variant",
    quantity: "Quantity",
    orderWhatsAppPrice: "Order on WhatsApp",
    specifications: "Product Specifications",
    fabric: "Fabric / Material",
    work: "Work / Embellishment",
    dispatchedFrom: "Dispatched From",
    youMayAlsoLike: "You May Also Like",
    askOnWhatsApp: "Have questions about size or fabric?",
    chatWhatsApp: "Ask on WhatsApp",

    // Why Shop With Us
    whyShopWithUsTitle: "Why Shop With Us?",
    whyShopWithUsSub: "Bringing the authentic taste of Tangail's famous fashion culture with modern convenience.",
    why1Title: "Handpicked Premium Fabrics",
    why1Desc: "Every three piece, kurti, and lungi is inspected for stitch precision and fabric longevity.",
    why2Title: "Frictionless WhatsApp Ordering",
    why2Desc: "No long checkout forms. Just select size and color, click order, and we confirm instantly on WhatsApp.",
    why3Title: "Tangail Local & Nationwide Delivery",
    why3Desc: "Super-fast delivery across Nagurpur and Tangail district, plus reliable courier to all 64 districts.",
    why4Title: "Check Before Payment",
    why4Desc: "Cash on delivery available. Check your outfit before completing payment to the courier rider.",

    // Footer
    tangailStoreLocation: "Nagurpur Main Market, Nagurpur, Tangail, Bangladesh",
    openingHours: "Opening Hours:",
    satThuHours: "Saturday – Thursday: 9:00 AM – 10:00 PM",
    friHours: "Friday: 2:30 PM – 10:00 PM",
    online247: "Online WhatsApp ordering active 24/7",
    allRightsReserved: "All rights reserved.",
  },

  bn: {
    // Header & Nav
    home: "হোম",
    ladiesCollection: "লেডিস কালেকশন",
    threePiece: "থ্রি-পিস",
    salwarKameez: "সালোয়ার কামিজ",
    kurti: "কুর্তি ও টিউনিস",
    saree: "টাঙ্গাইল শাড়ি",
    onePiece: "ওয়ান পিস গাউন",
    casualWear: "লেডিস ক্যাজুয়াল",
    mensCollection: "পুরুষদের পোশাক",
    lungi: "টাঙ্গাইল লুঙ্গি",
    shirt: "ফর্মাল শার্ট",
    formalPant: "ফর্মাল প্যান্ট",
    aboutUs: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ ও শোরুম",
    allCollections: "সব কালেকশন",
    searchPlaceholder: "থ্রি-পিস, শাড়ি, কুর্তি, লুঙ্গি সার্চ করুন...",
    searchButton: "সার্চ",
    whatsappOrder: "হোয়াটসঅ্যাপে অর্ডার",
    call: "কল করুন",
    categories: "ক্যাটাগরি",

    // Announcement bar
    announcements: [
      "✨ নাগরপুর ও টাঙ্গাইলের প্রিমিয়াম থ্রি-পিস ও তাঁতের শাড়ি",
      "🚚 টাঙ্গাইল ও সারা বাংলাদেশে দ্রুত হোম ডেলিভারি",
      "📱 হোয়াটসঅ্যাপে সহজেই অর্ডার করুন: ০১৭৭৯৭৯৯১৯৭",
      "⭐ ক্যাশ অন ডেলিভারি • পার্সেল দেখে নেওয়ার সুবিধা",
    ],

    // Slider Banners
    bannerFlashBadge: "⚡ ২৪-ঘন্টার ফ্ল্যাশ সেল",
    bannerFlashTitle: "লেডিস থ্রি-পিস কালেকশনে ২৫% পর্যন্ত ছাড়",
    bannerFlashSub: "ঈদ ও উৎসবের জন্য আকর্ষণীয় এমব্রয়ডারি কটন থ্রি-পিস ও শিফন ওড়না।",
    bannerFlashCta: "ফ্ল্যাশ সেল কিনুন",

    bannerHeritageBadge: "🏛️ টাঙ্গাইলের ঐতিহ্য",
    bannerHeritageTitle: "নাগরপুরের বিখ্যাত তাঁতের শাড়ি ও থ্রি-পিস",
    bannerHeritageSub: "কারিগরদের হাতে বোনা জামদানি, হাফ-সিল্ক ও খাঁটি সুতি শাড়ি সরাসরি নাগরপুর থেকে।",
    bannerHeritageCta: "শাড়ি কালেকশন দেখুন",

    bannerNewBadge: "✨ নতুন আগমন",
    bannerNewTitle: "নতুন সিজনের প্রিমিয়াম কটন থ্রি-পিস",
    bannerNewSub: "গলায় সুঁই-সুতোর নিখুঁত কাজ, আরামদায়ক সুতি কাপড় ও ওড়না মাত্র ২,২৫০৳ থেকে।",
    bannerNewCta: "থ্রি-পিস দেখুন",

    // Common Sections
    exploreCategories: "ক্যাটাগরি সমূহ",
    popularCategories: "জনপ্রিয় ক্যাটাগরি",
    freshInStore: "নতুন কালেকশন",
    ladiesNewArrivals: "লেডিস নিউ অ্যারাইভালস",
    ladiesNewArrivalsSub: "সর্বশেষ হ্যান্ডপিকড ব্লক প্রিন্ট, আরামদায়ক সুতি কাপড় ও এমব্রয়ডারি",
    topPriority: "সর্বাধিক জনপ্রিয়",
    threePieceTitle: "থ্রি-পিস কালেকশন",
    threePieceSub: "কম্বড কটন, অর্গানজা ও জর্জেট থ্রি-পিস সাথে আকর্ষণীয় ডিজিটাল ওড়না",
    everydayParty: "দৈনন্দিন ও পার্টি ওয়্যার",
    kurtiTitle: "কুর্তি ও ওয়ান পিস গাউন",
    kurtiSub: "অফিস, ভার্সিটি ও পারিবারিক অনুষ্ঠানের জন্য আরামদায়ক কুর্তি",
    tangailHeritage: "টাঙ্গাইলের ঐতিহ্য",
    mensEssentialsTitle: "পুরুষদের পোশাক ও লুঙ্গি",
    mensEssentialsSub: "খাঁটি টাঙ্গাইল সুতি চেক লুঙ্গি, এক্সিকিউটিভ শার্ট ও আরামদায়ক ট্রাউজার",
    bestSellersTitle: "বেস্ট সেলার্স",
    bestSellersSub: "নাগরপুর ও টাঙ্গাইলে ক্রেতাদের সর্বাধিক পছন্দের পোশাকসমূহ",
    viewAll: "সবগুলো দেখুন",
    seeAll: "সব দেখুন →",

    // Product Card & Details
    inStock: "স্টকে আছে • দ্রুত ডেলিভারি",
    outOfStock: "স্টক শেষ",
    cashOnDelivery: "ক্যাশ অন ডেলিভারি সুবিধা",
    viewDetails: "বিস্তারিত দেখুন",
    selectSize: "সাইজ নির্বাচন করুন",
    selectColor: "রং নির্বাচন করুন",
    quantity: "পরিমাণ",
    orderWhatsAppPrice: "হোয়াটসঅ্যাপে অর্ডার করুন",
    specifications: "পোশাকের বিবরণ",
    fabric: "কাপড় / ফেব্রিক",
    work: "কাজ / এমব্রয়ডারি",
    dispatchedFrom: "শোরুমের অবস্থান",
    youMayAlsoLike: "আরও পছন্দ হতে পারে",
    askOnWhatsApp: "সাইজ বা কাপড় নিয়ে প্রশ্ন আছে?",
    chatWhatsApp: "হোয়াটসঅ্যাপে জানুন",

    // Why Shop With Us
    whyShopWithUsTitle: "কেন আমাদের থেকে কিনবেন?",
    whyShopWithUsSub: "টাঙ্গাইলের বিশ্বখ্যাত বস্ত্র ঐতিহ্য ও আধুনিক কেনাকাটার অপূর্ব সমন্বয়।",
    why1Title: "বাছাইকৃত প্রিমিয়াম ফেব্রিক",
    why1Desc: "প্রতিটি থ্রি-পিস, কুর্তি ও লুঙ্গির সেলাই ও রঙের স্থায়িত্ব শতভাগ যাচাই করা হয়।",
    why2Title: "হোয়াটসঅ্যাপে সহজ অর্ডার",
    why2Desc: "কোন ফর্ম পূরণের ঝামেলা নেই। সাইজ ও কালার বেছে এক ক্লিকেই হোয়াটসঅ্যাপে অর্ডার।",
    why3Title: "টাঙ্গাইল ও দেশব্যাপী ডেলিভারি",
    why3Desc: "নাগরপুর ও টাঙ্গাইল জেলায় দ্রুততম হোম ডেলিভারি এবং সকল ৬৪ জেলায় কুরিয়ার সার্ভিস।",
    why4Title: "দেখে টাকা পরিশোধের সুবিধা",
    why4Desc: "ক্যাশ অন ডেলিভারি উপলভ্য। রাইডারের সামনে কাপড় দেখে নিশ্চিত হয়ে মূল্য পরিশোধ করুন।",

    // Footer
    tangailStoreLocation: "নাগরপুর মেইন বাজার, নাগরপুর, টাঙ্গাইল, বাংলাদেশ",
    openingHours: "শোরুমের সময়সূচি:",
    satThuHours: "শনিবার – বৃহস্পতিবার: সকাল ৯:০০ – রাত ১০:০০",
    friHours: "শুক্রবার: দুপুর ২:৩০ – রাত ১০:০০",
    online247: "অনলাইন হোয়াটসঅ্যাপে ২৪/৭ অর্ডার গ্রহণ করা হয়",
    allRightsReserved: "সর্বস্বত্ব সংরক্ষিত।",
  },
};
