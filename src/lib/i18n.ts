import {
  ALL_ESERVICES,
  EMERGENCY_HOTLINES,
  MOBILE_SERVICES,
  NEW_SERVICES,
  OFFICE_SERVICES,
  PHOTO_GALLERY_LIST,
  POPULAR_SERVICES,
  PORTAL_MENUS,
  SIDEBAR_QUICK_LINKS,
  SITE_COUNTS,
  SITE_COPYRIGHT_BN,
  SITE_DATE_BN,
  SITE_TITLE_BN,
  SITE_UPDATED_BN,
  OFFICE_TYPES,
} from "@/data/portal-data";
import {
  ALL_ESERVICES_EN,
  EMERGENCY_HOTLINES_EN,
  GALLERY_ALBUMS_EN,
  MOBILE_SERVICES_EN,
  NAV_ITEMS,
  NEW_SERVICES_EN,
  OFFICE_SERVICES_EN,
  POPULAR_SERVICES_EN,
  QUICK_LINKS_EN,
  SITE_STATS,
  VIDEO_ITEMS_EN,
  HERO_BANNERS,
  OFFICE_TYPES_EN,
} from "@/data/portal-en-data";
import {
  BD_DISTRICTS_BY_DIVISION,
  BD_DIVISIONS,
  OFFICE_LEVELS_EN,
} from "@/data/bd-portals-hierarchy";

export type Locale = "en" | "bn";

const BN_MESSAGES = {
  "Bangladesh National Portal": SITE_TITLE_BN,
  "Government of the People's Republic of Bangladesh": "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
  "31 December 2026": SITE_DATE_BN,
  "© 2026 All Rights Reserved to bangladesh.gov.bd(National Portal)": SITE_COPYRIGHT_BN,
  "Site last updated: Saturday, October 17, 2026 at 10:53:32": SITE_UPDATED_BN,
  "Planning and implementation": "পরিকল্পনা ও বাস্তবায়নে",
  "Find here...": "এখানে খুঁজুন...",
  "Skip to main content": "মূল বিষয়বস্তুতে যান",
  "Search": "অনুসন্ধান",
  "Search Bangladesh National Portal": "বাংলাদেশ জাতীয় তথ্য বাতায়নে অনুসন্ধান",
  "Primary navigation": "প্রধান নেভিগেশন",
  "Select language": "ভাষা নির্বাচন করুন",
  "Language options": "ভাষার বিকল্প",
  "English": "English",
  "Bangla": "বাংলা",
  "Home": "হোম",
  "About Bangladesh": "বাংলাদেশ সম্পর্কিত",
  "e-Services": "ই-সেবাসমূহ",
  "Service Sectors": "সেবাখাত",
  "Trade & Business": "ব্যবসা-বাণিজ্য",
  "Foreign Investment": "বৈদেশিক বিনিয়োগ",
  "Law & Policy": "আইন ও নীতি",
  "National Portal": "জাতীয় তথ্য বাতায়ন",
  "Bangla AI Tools": "বাংলা এআই টুলস",
  "Office Creation Application": "সরকারি অফিসের নতুন ওয়েবসাইটের আবেদন",
  "More": "আরও",
  "Photo Gallery": "ছবি গ্যালারি",
  "Open menu": "মেনু খুলুন",
  "Close menu": "মেনু বন্ধ করুন",
  "Dismiss notice": "বার্তাটি বন্ধ করুন",
  "President's Office": "রাষ্ট্রপতির কার্যালয়",
  "Prime Minister's Office": "প্রধানমন্ত্রীর কার্যালয়",
  "The Prime Minister’s Office": "প্রধানমন্ত্রীর কার্যালয়",
  "National Parliament": "জাতীয় সংসদ",
  "Cabinet Division": "মন্ত্রিপরিষদ বিভাগ",
  "Directorates and Other Offices": "অধিদপ্তরসমূহ ও অন্যান্য অফিস",
  "Statistics of Bangladesh": "বাংলাদেশের পরিসংখ্যান",
  "Bangladesh Tourism Board": "বাংলাদেশ ট্যুরিজম বোর্ড",
  "Bangladesh Parjatan Corporation": "বাংলাদেশ পর্যটন করপোরেশন",
  "Codes of Bangladesh": "বাংলাদেশ কোড",
  "Bangladesh GEO Code": "বাংলাদেশ জিওকোড",
  "National Budget": "জাতীয় বাজেট",
  "Trading Corporation of Bangladesh (TCB)": "ট্রেডিং করপোরেশন অব বাংলাদেশ",
  "New Investors": "নতুন উদ্যোক্তা",
  "Trade License": "ট্রেড লাইসেন্স",
  "New Business": "নতুন ব্যবসা",
  "Open Bank Account": "ব্যাংক হিসাব খোলা",
  "Share Market": "শেয়ারবাজার",
  "Trade Bodies of Bangladesh": "বাংলাদেশের ব্যবসায়িক সংগঠনসমূহ",
  "District Portals": "জেলা বাতায়ন",
  "Govt. Office Info": "সরকারি অফিসের তথ্য",
  "See All e-Services": "সকল ই-সেবা",
  "Government Services": "সরকারি সেবা",
  "Citizen Services": "নাগরিক সেবা",
  "Popular Services": "জনপ্রিয় সেবা",
  "New Services": "নতুন সেবা",
  "Mobile Services": "মোবাইল সেবা",
  "Office Services": "দপ্তরভিত্তিক সেবা",
  "All e-Services": "সকল ই-সেবা",
  "Government service categories": "সরকারি সেবার বিভাগসমূহ",
  "Filter services...": "সেবা খুঁজুন...",
  "Filter": "খুঁজুন",
  "No services match this search.": "আপনার অনুসন্ধানের সঙ্গে মেলে এমন কোনো সেবা পাওয়া যায়নি।",
  "See More": "আরও দেখুন",
  "See Less": "কম দেখুন",
  "Show Less": "কম দেখুন",
  "Explore e-Services": "ই-সেবাসমূহ দেখুন",
  "Emergency Numbers": "জরুরি সেবা নম্বর",
  "Portal statistics": "তথ্য বাতায়নের পরিসংখ্যান",
  "View highlight": "হাইলাইট দেখুন",
  "Previous highlight": "আগের হাইলাইট",
  "Next highlight": "পরের হাইলাইট",
  "Pause highlight rotation": "হাইলাইটের স্বয়ংক্রিয় পরিবর্তন থামান",
  "Resume highlight rotation": "হাইলাইটের স্বয়ংক্রিয় পরিবর্তন চালু করুন",
  "24/7 Public Helplines": "২৪ ঘণ্টা সরকারি হেল্পলাইন",
  "Direct national hotline numbers for emergency response, public information, land, passport, utility, and citizen welfare support.": "জরুরি সহায়তা, সরকারি তথ্য, ভূমি, পাসপোর্ট, ইউটিলিটি ও নাগরিক কল্যাণ-সংক্রান্ত জাতীয় হটলাইন নম্বর।",
  "All": "সকল",
  "Emergency": "জরুরি",
  "Civic": "নাগরিক",
  "Welfare": "কল্যাণ",
  "Utilities": "ইউটিলিটি",
  "Civic Services": "নাগরিক সেবা",
  "Welfare & Rights": "কল্যাণ ও অধিকার",
  "Utilities & Transport": "ইউটিলিটি ও পরিবহন",
  "Show All Numbers": "সব নম্বর দেখুন",
  "All National Portals": "সকল জাতীয় তথ্য বাতায়ন",
  "Reset": "পুনরায় সেট করুন",
  "Select Office Type": "অফিসের ধরন নির্বাচন করুন",
  "Select Office Level": "অফিসের পর্যায় নির্বাচন করুন",
  "Select Option": "বিকল্প নির্বাচন করুন",
  "Select Division": "বিভাগ নির্বাচন করুন",
  "Select District": "জেলা নির্বাচন করুন",
  "Select City Corporation": "সিটি করপোরেশন নির্বাচন করুন",
  "Select Education Board": "শিক্ষা বোর্ড নির্বাচন করুন",
  "Show": "দেখুন",
  "Photo": "ছবি",
  "Video": "ভিডিও",
  "All Photo Gallery": "সকল ছবি দেখুন",
  "All photo gallery": "সকল ছবি দেখুন",
  "Video player": "ভিডিও প্লেয়ার",
  "Close video": "ভিডিও বন্ধ করুন",
  "Search photo gallery": "ছবি গ্যালারিতে অনুসন্ধান",
  "Loading photo gallery...": "ছবি গ্যালারি লোড হচ্ছে...",
  "Order by": "সাজান",
  "Default": "ডিফল্ট",
  "Title": "শিরোনাম",
  "Photo Gallery Type": "ছবি গ্যালারির ধরন",
  "Page items": "প্রতি পাতায়",
  "Previous": "পূর্ববর্তী",
  "Next": "পরবর্তী",
  "Albums ({count})": "অ্যালবাম ({count})",
  "All Photos ({count})": "সব ছবি ({count})",
  "photos": "টি ছবি",
  "{count} photos": "{count}টি ছবি",
  "{count} albums": "{count}টি অ্যালবাম",
  "{count} photographs": "{count}টি ছবি",
  "albums": "অ্যালবাম",
  "photographs": "ছবি",
  "entries": "টি",
  "Open": "খুলুন",
  "Source": "মূল পাতা",
  "View": "দেখুন",
  "Original Page": "মূল পাতা",
  "Close photo viewer": "ছবি দেখার উইন্ডো বন্ধ করুন",
  "Close gallery preview": "গ্যালারির প্রিভিউ বন্ধ করুন",
  "Previous photo": "আগের ছবি",
  "Next photo": "পরের ছবি",
  "Accessibility": "অ্যাক্সেসিবিলিটি",
  "Accessibility settings": "অ্যাক্সেসিবিলিটি সেটিংস",
  "Close accessibility panel": "অ্যাক্সেসিবিলিটি প্যানেল বন্ধ করুন",
  "Font Increase": "লেখা বড় করুন",
  "Font Decrease": "লেখা ছোট করুন",
  "Monochrome": "সাদাকালো",
  "Invert": "রং উল্টে দিন",
  "Big Cursor": "বড় কার্সর",
  "Highlight Links": "লিংক হাইলাইট করুন",
  "Highlight Headings": "শিরোনাম হাইলাইট করুন",
  "Reading Guide": "পড়ার নির্দেশক",
  "Download Screen Reader": "স্ক্রিন রিডার ডাউনলোড করুন",
  "Go to top": "ওপরে যান",
  "Passport & Visa": "পাসপোর্ট ও ভিসা",
  "Digital GURD File": "ডিজিটাল গার্ড ফাইল",
  "Service Simplification": "সেবা সহজীকরণ",
  "Government & Offices": "সরকার ও দপ্তর",
  "Ministries & Divisions": "মন্ত্রণালয় ও বিভাগ",
  "Directorates": "অধিদপ্তর",
  "Trade & Law": "বাণিজ্য ও আইন",
  "TCB Bangladesh": "টিসিবি বাংলাদেশ",
  "Codes & Laws": "আইন ও বিধি",
  "Exchange Rate": "বিনিময় হার",
  "Portal & Access": "তথ্য বাতায়ন ও প্রবেশ",
  "Screen Reader": "স্ক্রিন রিডার",
  "President’s Office": "রাষ্ট্রপতির কার্যালয়",
  "Prime Minister’s Office": "প্রধানমন্ত্রীর কার্যালয়",
  "Ministries and Directorates": "মন্ত্রণালয় ও অধিদপ্তর",
  "Photo Gallery albums": "ছবি গ্যালারির অ্যালবাম",
  "Search results": "অনুসন্ধানের ফলাফল",
  "No galleries match your search.": "আপনার অনুসন্ধানের সঙ্গে মেলে এমন কোনো গ্যালারি পাওয়া যায়নি।",
  "Photo viewer": "ছবি দেখার উইন্ডো",
  "Government emblem of Bangladesh": "বাংলাদেশ সরকারের প্রতীক",
  "Decorative Left": "বাম পাশের অলংকরণ",
  "Decorative Right": "ডান পাশের অলংকরণ",
  "a2i, Cabinet Division, ICT Division, and UNDP": "এটুআই, মন্ত্রিপরিষদ বিভাগ, আইসিটি বিভাগ ও ইউএনডিপি",
  "Explore authentic photography albums from the Bangladesh National Portal showcasing national landmarks, heritage, winter mornings, Sundarbans, and Cox's Bazar.": "বাংলাদেশের জাতীয় নিদর্শন, ঐতিহ্য, শীতের সকাল, সুন্দরবন ও কক্সবাজারের ছবি নিয়ে সাজানো অ্যালবাম দেখুন।",
  "Find authentic photographs and albums from the Bangladesh National Portal.": "বাংলাদেশ জাতীয় তথ্য বাতায়নের ছবি ও অ্যালবাম দেখুন।",
  "No services match “{query}” in {tab}.": "“{query}” অনুসন্ধানে {tab}-এ কোনো সেবা পাওয়া যায়নি।",
  "No galleries match “{query}”.": "“{query}” অনুসন্ধানে কোনো গ্যালারি পাওয়া যায়নি।",
  "Open {title} album ({count} photos)": "{title} অ্যালবাম খুলুন ({count}টি ছবি)",
  "View {title}": "{title} দেখুন",
  "View photo {index}: {title}": "ছবি দেখুন {index}: {title}",
  "Photo {index} of {count}": "{count}টির মধ্যে {index} নম্বর ছবি",
  "Updated {date}": "হালনাগাদ: {date}",
  "Showing {start} to {end} matching {kind}": "অনুসন্ধানের সঙ্গে মেলে এমন {kind}: {start}–{end}টি (মোট {end}টি)",
  "Showing {start} to {end} of total {count} {kind}": "মোট {count}টি {kind}-এর মধ্যে {start}–{end}টি দেখানো হচ্ছে",
  "{count} albums · {photos} photographs": "{count}টি অ্যালবাম · {photos}টি ছবি",
  "Show All {count} Numbers": "সব {count}টি নম্বর দেখুন",
  "See More ({count} more)": "আরও দেখুন ({count}টি)",
  "View highlight: {title}": "হাইলাইট দেখুন: {title}",
  "Breadcrumb": "ব্রেডক্রাম্ব",
  "Filter {label}": "{label} খুঁজুন",
  "Filter {label}...": "{label} খুঁজুন...",
  "Photo Gallery page": "ছবি গ্যালারি পাতা",
  "Page {number}": "{number} নম্বর পাতা",
} as const;

export type MessageKey = keyof typeof BN_MESSAGES;

const CONTENT_BN = new Map<string, string>(Object.entries(BN_MESSAGES));

function addTranslationsByHref(
  englishItems: { href: string; label?: string; title?: string; icon?: string }[],
  banglaItems: { href: string; label?: string; title?: string; icon?: string }[],
) {
  for (const englishItem of englishItems) {
    const banglaItem =
      banglaItems.find(
        (item) => englishItem.icon && item.icon === englishItem.icon,
      ) ?? banglaItems.find((item) => item.href === englishItem.href);
    const englishText = englishItem.label ?? englishItem.title;
    const banglaText = banglaItem?.label ?? banglaItem?.title;
    if (englishText && banglaText) CONTENT_BN.set(englishText, banglaText);
  }
}

for (const menu of NAV_ITEMS) {
  for (const column of menu.columns ?? []) {
    for (const item of column) {
      const match = PORTAL_MENUS.flatMap((entry) =>
        entry.columns?.flat() ?? [],
      ).find((entry) => entry.href === item.href);
      if (match) CONTENT_BN.set(item.label, match.label);
    }
  }
}

addTranslationsByHref(POPULAR_SERVICES_EN, POPULAR_SERVICES);
addTranslationsByHref(NEW_SERVICES_EN, NEW_SERVICES);
addTranslationsByHref(MOBILE_SERVICES_EN, MOBILE_SERVICES);
addTranslationsByHref(OFFICE_SERVICES_EN, OFFICE_SERVICES);
addTranslationsByHref(ALL_ESERVICES_EN, ALL_ESERVICES);
addTranslationsByHref(QUICK_LINKS_EN, SIDEBAR_QUICK_LINKS);

for (const stat of SITE_STATS) {
  const translated = SITE_COUNTS.find((item) => item.href === stat.href);
  if (translated) CONTENT_BN.set(stat.label, translated.label);
}

for (const [index, item] of EMERGENCY_HOTLINES_EN.entries()) {
  const translated = EMERGENCY_HOTLINES[index];
  if (translated) CONTENT_BN.set(item.label, translated.label);
}

for (const [index, item] of OFFICE_TYPES_EN.entries()) {
  const translated = OFFICE_TYPES[index];
  if (translated) CONTENT_BN.set(item, translated);
}

for (const album of GALLERY_ALBUMS_EN) {
  const translated = PHOTO_GALLERY_LIST.find(
    (item) => item.image === album.cover,
  );
  if (translated) CONTENT_BN.set(album.title, translated.title);
}

for (const slide of HERO_BANNERS) {
  const translations: Record<string, string> = {
    "MyGov Platform": "মাইগভ প্ল্যাটফর্ম",
    "Digital Guard File": "ডিজিটাল গার্ড ফাইল",
    "Necessary Apps": "প্রয়োজনীয় অ্যাপস",
    "E-Sheba": "ই-সেবা",
    "National Helpline 333": "জাতীয় হেল্পলাইন ৩৩৩",
    "MyGov Banner": "মাইগভ ব্যানার",
    "333": "৩৩৩",
    "Shaheed Minar": "শহীদ মিনার",
    "Renew Your Passport": "পাসপোর্ট নবায়ন করুন",
  };
  CONTENT_BN.set(slide.title, translations[slide.title] ?? slide.title);
  CONTENT_BN.set(slide.alt, translations[slide.alt] ?? slide.alt);
}

const GALLERY_TEXT_BN: Record<string, string> = {
  "Winter morning": "শীতের সকাল",
  "Winter morning in rural Bangladesh": "গ্রামবাংলার শীতের সকাল",
  "Winter morning landscape": "শীতের সকালের প্রাকৃতিক দৃশ্য",
  "Morning mist across fields": "মাঠজুড়ে সকালের কুয়াশা",
  "Early winter sunrise": "শীতের ভোরের সূর্যোদয়",
  "Parliament Building": "জাতীয় সংসদ ভবন",
  "Jatiya Sangsad Bhaban — National Parliament Building of Bangladesh": "জাতীয় সংসদ ভবন",
  "Cox's Bazar": "কক্সবাজার",
  "Cox's Bazar sea beach coastline": "কক্সবাজার সমুদ্রসৈকতের উপকূল",
  "Cox's Bazar horizon view": "কক্সবাজারের দিগন্তজোড়া দৃশ্য",
  "Sunset over Cox's Bazar shore": "কক্সবাজার সমুদ্রসৈকতে সূর্যাস্ত",
  "Waves along Cox's Bazar beach": "কক্সবাজার সমুদ্রসৈকতে ঢেউ",
  "Sundarbans": "সুন্দরবন",
  "Sundarbans mangrove forest waterways": "সুন্দরবনের ম্যানগ্রোভ বনের নদীপথ",
  "Wildlife habitat in the Sundarbans": "সুন্দরবনের বন্য প্রাণীর আবাসস্থল",
  "Natural beauty": "প্রাকৃতিক সৌন্দর্য",
  "Birds — Natural beauty of Bangladesh": "বাংলাদেশের প্রাকৃতিক সৌন্দর্যে পাখি",
  "Lush greenery of Bangladesh": "বাংলাদেশের সজীব সবুজ প্রকৃতি",
  "Scenic countryside view": "গ্রামবাংলার মনোরম দৃশ্য",
  "Riverine landscape of Bangladesh": "বাংলাদেশের নদীমাতৃক প্রাকৃতিক দৃশ্য",
  "Golden natural scenery": "সোনালি প্রাকৃতিক দৃশ্য",
  "Sightseeing": "দর্শনীয় স্থান",
  "Sightseeing landmark in Bangladesh": "বাংলাদেশের দর্শনীয় স্থান",
  "Historic attraction in Bangladesh": "বাংলাদেশের ঐতিহাসিক নিদর্শন",
  "Popular travel destination": "জনপ্রিয় ভ্রমণস্থান",
  "Heritage architecture view": "ঐতিহ্যবাহী স্থাপত্যের দৃশ্য",
  "Boat race": "নৌকাবাইচ",
  "Traditional Nouka Baich boat race in Bangladesh": "বাংলাদেশের ঐতিহ্যবাহী নৌকাবাইচ",
};

for (const [english, bangla] of Object.entries(GALLERY_TEXT_BN)) {
  CONTENT_BN.set(english, bangla);
}

for (const video of VIDEO_ITEMS_EN) {
  CONTENT_BN.set(video.title, GALLERY_TEXT_BN[video.title] ?? "সুন্দর বাংলাদেশ — গল্পের দেশ");
}

const GEOGRAPHY_BN: Record<string, string> = {
  Dhaka: "ঢাকা",
  Chattogram: "চট্টগ্রাম",
  Rajshahi: "রাজশাহী",
  Khulna: "খুলনা",
  Barishal: "বরিশাল",
  Sylhet: "সিলেট",
  Rangpur: "রংপুর",
  Mymensingh: "ময়মনসিংহ",
  Faridpur: "ফরিদপুর",
  Gazipur: "গাজীপুর",
  Gopalganj: "গোপালগঞ্জ",
  Kishoreganj: "কিশোরগঞ্জ",
  Madaripur: "মাদারীপুর",
  Manikganj: "মানিকগঞ্জ",
  Munshiganj: "মুন্সিগঞ্জ",
  Narayanganj: "নারায়ণগঞ্জ",
  Narsingdi: "নরসিংদী",
  Rajbari: "রাজবাড়ী",
  Shariatpur: "শরীয়তপুর",
  Tangail: "টাঙ্গাইল",
  Bandarban: "বান্দরবান",
  Brahmanbaria: "ব্রাহ্মণবাড়িয়া",
  Chandpur: "চাঁদপুর",
  "Cox's Bazar": "কক্সবাজার",
  Cumilla: "কুমিল্লা",
  Feni: "ফেনী",
  Khagrachhari: "খাগড়াছড়ি",
  Lakshmipur: "লক্ষ্মীপুর",
  Noakhali: "নোয়াখালী",
  Rangamati: "রাঙামাটি",
  Bogura: "বগুড়া",
  Chapainawabganj: "চাঁপাইনবাবগঞ্জ",
  Joypurhat: "জয়পুরহাট",
  Naogaon: "নওগাঁ",
  Natore: "নাটোর",
  Pabna: "পাবনা",
  Sirajganj: "সিরাজগঞ্জ",
  Bagerhat: "বাগেরহাট",
  Chuadanga: "চুয়াডাঙ্গা",
  Jashore: "যশোর",
  Jhenaidah: "ঝিনাইদহ",
  Kushtia: "কুষ্টিয়া",
  Magura: "মাগুরা",
  Meherpur: "মেহেরপুর",
  Narail: "নড়াইল",
  Satkhira: "সাতক্ষীরা",
  Barguna: "বরগুনা",
  Bhola: "ভোলা",
  Jhalokati: "ঝালকাঠি",
  Patuakhali: "পটুয়াখালী",
  Pirojpur: "পিরোজপুর",
  Habiganj: "হবিগঞ্জ",
  Moulvibazar: "মৌলভীবাজার",
  Sunamganj: "সুনামগঞ্জ",
  Dinajpur: "দিনাজপুর",
  Gaibandha: "গাইবান্ধা",
  Kurigram: "কুড়িগ্রাম",
  Lalmonirhat: "লালমনিরহাট",
  Nilphamari: "নীলফামারী",
  Panchagarh: "পঞ্চগড়",
  Thakurgaon: "ঠাকুরগাঁও",
  Jamalpur: "জামালপুর",
  Netrokona: "নেত্রকোণা",
  Sherpur: "শেরপুর",
  "Dhaka North City Corporation": "ঢাকা উত্তর সিটি করপোরেশন",
  "Dhaka South City Corporation": "ঢাকা দক্ষিণ সিটি করপোরেশন",
  "Chattogram City Corporation": "চট্টগ্রাম সিটি করপোরেশন",
  "Gazipur City Corporation": "গাজীপুর সিটি করপোরেশন",
  "Narayanganj City Corporation": "নারায়ণগঞ্জ সিটি করপোরেশন",
  "Khulna City Corporation": "খুলনা সিটি করপোরেশন",
  "Rajshahi City Corporation": "রাজশাহী সিটি করপোরেশন",
  "Sylhet City Corporation": "সিলেট সিটি করপোরেশন",
  "Barishal City Corporation": "বরিশাল সিটি করপোরেশন",
  "Rangpur City Corporation": "রংপুর সিটি করপোরেশন",
  "Cumilla City Corporation": "কুমিল্লা সিটি করপোরেশন",
  "Mymensingh City Corporation": "ময়মনসিংহ সিটি করপোরেশন",
  "Dhaka Education Board": "ঢাকা শিক্ষা বোর্ড",
  "Chattogram Education Board": "চট্টগ্রাম শিক্ষা বোর্ড",
  "Rajshahi Education Board": "রাজশাহী শিক্ষা বোর্ড",
  "Khulna Education Board": "খুলনা শিক্ষা বোর্ড",
  "Barishal Education Board": "বরিশাল শিক্ষা বোর্ড",
  "Sylhet Education Board": "সিলেট শিক্ষা বোর্ড",
  "Comilla Education Board": "কুমিল্লা শিক্ষা বোর্ড",
  "Dinajpur Education Board": "দিনাজপুর শিক্ষা বোর্ড",
  "Mymensingh Education Board": "ময়মনসিংহ শিক্ষা বোর্ড",
  "Madrasah Education Board": "মাদ্রাসা শিক্ষা বোর্ড",
  "Technical Education Board": "কারিগরি শিক্ষা বোর্ড",
};

for (const [english, bangla] of Object.entries(GEOGRAPHY_BN)) {
  CONTENT_BN.set(english, bangla);
}

for (const level of OFFICE_LEVELS_EN) {
  const translations: Record<string, string> = {
    "Central / National Level Office": "কেন্দ্রীয় / জাতীয় পর্যায়ের অফিস",
    "Divisional Level Office": "বিভাগীয় পর্যায়ের অফিস",
    "District Level Office": "জেলা পর্যায়ের অফিস",
    "Upazila Level Office": "উপজেলা পর্যায়ের অফিস",
    "Union Level Office": "ইউনিয়ন পর্যায়ের অফিস",
    "Field Level Office": "মাঠ পর্যায়ের অফিস",
  };
  const translated = translations[level.label];
  if (translated) CONTENT_BN.set(level.label, translated);
}

export type MessageValues = Record<string, string | number>;

export function translateMessage(
  locale: Locale,
  key: MessageKey,
  values?: MessageValues,
): string {
  const message = locale === "bn" ? BN_MESSAGES[key] : key;
  if (!values) return message;
  let result: string = message;
  for (const [name, value] of Object.entries(values)) {
    result = result.split(`{${name}}`).join(String(value));
  }
  return result;
}

export function translateContent(locale: Locale, value: string): string {
  if (locale === "en") return value;
  return CONTENT_BN.get(value) ?? value;
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-US").format(value);
}

export function localizeDigits(locale: Locale, value: string): string {
  return locale === "bn"
    ? value.replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[Number(digit)])
    : value;
}

export function formatDate(locale: Locale, value: string): string {
  if (locale === "en") return value;
  const parsed = new Date(value.replace(" at ", " "));
  if (Number.isNaN(parsed.getTime())) return translateContent(locale, value);
  return new Intl.DateTimeFormat("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  }).format(parsed);
}

export const getPortalMeta = (locale: Locale) =>
  locale === "bn"
    ? {
        siteTitle: SITE_TITLE_BN,
        siteSubtitle: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
        date: SITE_DATE_BN,
        searchPlaceholder: "এখানে খুঁজুন...",
        copyright: SITE_COPYRIGHT_BN,
        lastUpdated: SITE_UPDATED_BN,
        planningCredit: "পরিকল্পনা ও বাস্তবায়নে",
      }
    : {
        siteTitle: "Bangladesh National Portal",
        siteSubtitle: "Government of the People's Republic of Bangladesh",
        date: "31 December 2026",
        searchPlaceholder: "Find here...",
        copyright: "© 2026 All Rights Reserved to bangladesh.gov.bd(National Portal)",
        lastUpdated: "Site last updated: Saturday, October 17, 2026 at 10:53:32",
        planningCredit: "Planning and implementation",
      };

export const getOfficeTypeOptions = (locale: Locale) =>
  OFFICE_TYPES_EN.map((value, index) => ({
    value,
    label: locale === "bn" ? OFFICE_TYPES[index] ?? value : value,
  }));

export const getDivisionOptions = (locale: Locale) =>
  BD_DIVISIONS.map((value) => ({
    value,
    label: translateContent(locale, value),
  }));

export const getDistrictOptions = (locale: Locale, division: string) =>
  (BD_DISTRICTS_BY_DIVISION[division] ?? []).map((value) => ({
    value,
    label: translateContent(locale, value),
  }));

export const getDirectPortalOptions = (
  locale: Locale,
  options: string[],
) =>
  options.map((value) => ({
    value,
    label: translateContent(locale, value),
  }));
