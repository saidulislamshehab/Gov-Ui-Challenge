export interface SubMenuItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
  isHome?: boolean;
  external?: boolean;
  color: string;
  columns?: SubMenuItem[][];
}

export interface BannerSlide {
  alt: string;
  href: string | null;
  image: string;
  external?: boolean;
}

export interface SiteCountItem {
  count: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  href: string;
  icon?: string;
}

export interface GalleryCardItem {
  id: string;
  title: string;
  href: string;
  image: string;
  height?: number;
}

export interface QuickLinkItem {
  label: string;
  href: string;
  icon: string;
}

export interface HotlineItem {
  number: string;
  label: string;
  color: string;
}

export const SITE_DATE_BN = "৩১ ডিসেম্বর ২০২৬";
export const SITE_TITLE_BN = "বাংলাদেশ জাতীয় তথ্য বাতায়ন";
export const SITE_UPDATED_BN =
  "সাইটটি শেষ হাল-নাগাদ করা হয়েছে: শনিবার, ১৭ অক্টোবর, ২০২৬ এ ১০:৫৩:৩২";
export const SITE_COPYRIGHT_BN =
  "© 2026 সর্বস্বত্ব সংরক্ষিত বাংলাদেশ.গভ.বিডি (জাতীয় পোর্টাল)";

export const PORTAL_MENUS: MenuItem[] = [
  {
    id: "home",
    label: "হোম",
    href: "/",
    isHome: true,
    color: "rgb(255, 69, 0)",
  },
  {
    id: "about-bd",
    label: "বাংলাদেশ সম্পর্কিত",
    href: "#",
    color: "rgb(255, 20, 147)",
    columns: [
      [
        { label: "রাষ্ট্রপতির কার্যালয়", href: "https://bangabhaban.gov.bd", external: true },
        { label: "প্রধানমন্ত্রীর কার্যালয়", href: "https://pmo.gov.bd/", external: true },
        { label: "জাতীয় সংসদ", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e94", external: true },
        { label: "মন্ত্রিপরিষদ বিভাগ", href: "https://cabinet.gov.bd/", external: true },
      ],
      [
        { label: "অধিদপ্তরসমূহ ও অন্যান্য অফিস", href: "https://bangladesh.gov.bd/views/directorates-n-others", external: true },
        { label: "বাংলাদেশের পরিসংখ্যান", href: "https://bbs.gov.bd/", external: true },
        { label: "বাংলাদেশ ট্যুরিজম বোর্ড", href: "https://tourismboard.gov.bd/", external: true },
        { label: "বাংলাদেশ পর্যটন করপোরেশন", href: "https://www.parjatan.gov.bd/", external: true },
        { label: "বাংলাদেশ কোড", href: "http://bdlaws.minlaw.gov.bd/?language=bangla&page=home", external: true },
        { label: "বাংলাদেশ জিওকোড", href: "https://bbs.gov.bd/pages/static-pages/6922ded1933eb65569e1d95d", external: true },
        { label: "জাতীয় বাজেট", href: "https://mof.gov.bd/pages/budget-mofs?filters=%7B%22budget_year%22%3A%20%2269402ff33a9d8304af772963%22%7D", external: true },
      ],
    ],
  },
  {
    id: "eservices",
    label: "ই-সেবাসমূহ",
    href: "https://bangladesh.gov.bd/views/all-eservices-in-bangladesh",
    external: true,
    color: "rgb(0, 191, 255)",
    columns: [
      [{ label: "ই-সেবাসমূহ", href: "https://bangladesh.gov.bd/pages/np-services", external: true }],
    ],
  },
  {
    id: "service-sectors",
    label: "সেবাখাত",
    href: "https://bangladesh.gov.bd/views/service-sectors",
    external: true,
    color: "rgb(50, 205, 50)",
    columns: [
      [{ label: "সেবাখাত", href: "https://bangladesh.gov.bd/views/service-sectors", external: true }],
    ],
  },
  {
    id: "business",
    label: "ব্যবসা-বাণিজ্য",
    href: "#",
    color: "rgb(30, 144, 255)",
    columns: [
      [
        { label: "নতুন উদ্যোক্তা", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e7a", external: true },
        { label: "ট্রেড লাইসেন্স", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5a", external: true },
        { label: "ট্রেডিং কর্পোরেশন অফ বাংলাদেশ", href: "https://tcb.gov.bd/", external: true },
        { label: "বৈদেশিক বিনিয়োগ", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b", external: true },
      ],
      [
        { label: "নতুন ব্যবসা", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e60", external: true },
        { label: "ব্যাংক হিসাব খোলা", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e92", external: true },
        { label: "শেয়ার মার্কেট", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e7c", external: true },
        { label: "বাংলাদেশের ব্যবসায়িক সংগঠনসমূহ", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5e", external: true },
      ],
    ],
  },
  {
    id: "foreign-investment",
    label: "বৈদেশিক বিনিয়োগ",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b",
    external: true,
    color: "rgb(255, 105, 180)",
    columns: [
      [{ label: "বৈদেশিক বিনিয়োগ", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b", external: true }],
    ],
  },
  {
    id: "laws",
    label: "আইন-বিধি",
    href: "http://bdlaws.minlaw.gov.bd/?language=bangla&page=home",
    external: true,
    color: "rgb(0, 206, 209)",
    columns: [
      [{ label: "আইন-বিধি", href: "http://bdlaws.minlaw.gov.bd/?language=bangla&page=home", external: true }],
    ],
  },
  {
    id: "info-portal",
    label: "তথ্য বাতায়ন",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6b",
    external: true,
    color: "rgb(138, 43, 226)",
    columns: [
      [
        { label: "জেলা বাতায়ন", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e9f", external: true },
        { label: "সরকারি অফিসের তথ্য", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6b", external: true },
      ],
    ],
  },
  {
    id: "bangla-ai",
    label: "বাংলা এআই টুলস",
    href: "https://bangla.gov.bd/",
    external: true,
    color: "rgb(255, 165, 0)",
  },
  {
    id: "new-office",
    label: "সরকারি অফিসের নতুন ওয়েবসাইটের আবেদন",
    href: "https://pms.portal.gov.bd/office/outauth_new_office",
    external: true,
    color: "rgb(255, 99, 71)",
  },
];

export const BANNER_SLIDES: BannerSlide[] = [
  {
    alt: "ডিজিটাল গার্ড ফাইল",
    href: "https://bangladesh.gov.bd/views/gurd-files-category",
    image: "/images/banners/banner-2-guardfile.jpg",
    external: true,
  },
  {
    alt: "MyGov Banner",
    href: "https://www.mygov.bd/",
    image: "/images/banners/banner-1-mygov.jpeg",
    external: true,
  },
  {
    alt: "প্রয়োজনীয় অ্যাপস",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6e",
    image: "/images/banners/banner-3-apps.jpg",
    external: true,
  },
  {
    alt: "ই-সেবা",
    href: "https://bangladesh.gov.bd/views/all-eservices-in-bangladesh",
    image: "/images/banners/banner-4-eservice.jpg",
    external: true,
  },
  {
    alt: "333",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e73",
    image: "/images/banners/banner-5-333.png",
    external: true,
  },
  {
    alt: "শহিদ মিনার",
    href: null,
    image: "/images/banners/banner-6-shaheed-minar.jpeg",
  },
  {
    alt: "Renew Your Passport",
    href: "https://bangladesh.gov.bd/pages/np-services",
    image: "/images/banners/banner-7-passport.png",
    external: true,
  },
];

export const SITE_COUNTS: SiteCountItem[] = [
  { count: "৫৭", label: "মন্ত্রণালয় ও বিভাগ", href: "https://bangladesh.gov.bd/views/ministry-and-directorate-list" },
  { count: "৭২", label: "অধিদপ্তর", href: "https://bangladesh.gov.bd/views/directorates-n-others" },
  { count: "৫৭১", label: "অন্যান্য অফিস", href: "https://bangladesh.gov.bd/views/other-offices-list" },
  { count: "৮", label: "বিভাগ", href: "https://bangladesh.gov.bd/views/division-list" },
  { count: "৬৪", label: "জেলা", href: "https://bangladesh.gov.bd/views/district-list" },
  { count: "৫০২", label: "উপজেলা", href: "https://bangladesh.gov.bd/views/upazila-list" },
  { count: "৪৫৬৮", label: "ইউনিয়ন", href: "https://bangladesh.gov.bd/views/union-list" },
];

const svcUrl = (catId: string) =>
  `https://bangladesh.gov.bd/pages/np-services?page=1&filters=%7B%22service_category%22%3A%22${catId}%22%7D`;

const officeUrl = (sectorId: string) =>
  `https://bangladesh.gov.bd/pages/np-services?page=1&filters=%7B%22service_sector%22%3A%22${sectorId}%22%7D`;

export const POPULAR_SERVICES: ServiceItem[] = [
  { title: "ডিজিটাল সেন্টার", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "অর্থ ও বাণিজ্য", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "অনলাইন আবেদন", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "শিক্ষা-বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "অনলাইন নিবন্ধন", href: svcUrl("69a5597fc4774958d7c92fde"), icon: "/images/services/online-registration.png" },
  { title: "কৃষি", href: svcUrl("69a5597fc4774958d7c92fd9"), icon: "/images/services/agriculture.png" },
  { title: "নিয়োগ সংক্রান্ত", href: svcUrl("69a5597fc4774958d7c92fdb"), icon: "/images/services/recruitment.png" },
  { title: "পাসপোর্ট, ভিসা ও ইমিগ্রেশন", href: svcUrl("69a5597fc4774958d7c92fdc"), icon: "/images/services/passport-visa.png" },
  { title: "ভর্তির আবেদন", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "ইউটিলিটি বিল", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "পরীক্ষার ফলাফল", href: svcUrl("69a5597fc4774958d7c92fef"), icon: "/images/services/exam-results.png" },
  { title: "তথ্য ভাণ্ডার", href: svcUrl("69a5597fc4774958d7c92fe9"), icon: "/images/services/info-repository.png" },
  { title: "প্রশিক্ষণ", href: svcUrl("69a5597fc4774958d7c92fe0"), icon: "/images/services/training.png" },
  { title: "আয়কর", href: svcUrl("69a5597fc4774958d7c92fe1"), icon: "/images/services/income-tax.png" },
  { title: "যানবাহন সেবা", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "পোস্টাল ও কুরিয়ার", href: svcUrl("69a5597fc4774958d7c92fdf"), icon: "/images/services/postal-courier.png" },
  { title: "আপনার জিজ্ঞাসা", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "টিকিট বুকিং ও ক্রয়", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "স্বাস্থ্য বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe6"), icon: "/images/services/health.png" },
  { title: "ট্রেজারি চালান", href: svcUrl("69a5597fc4774958d7c92fd8"), icon: "/images/services/treasury-challan.png" },
  { title: "ফরমস", href: svcUrl("69a5597fc4774958d7c92fea"), icon: "/images/services/forms.png" },
  { title: "মৎস্য ও প্রাণী", href: svcUrl("69a55980c4774958d7c9307f"), icon: "/images/services/fisheries-livestock.png" },
  { title: "রেডিও, টিভির খবর", href: svcUrl("69a5597fc4774958d7c92fe3"), icon: "/images/services/radio-tv-news.png" },
  { title: "বাংলা এআই টুলস", href: svcUrl("69df6ab3e252a315b7e6cffb"), icon: "/images/services/bangla-ai-tools.png" },
];

export const NEW_SERVICES: ServiceItem[] = [
  { title: "ডিজিটাল সেন্টার", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "ইউটিলিটি বিল", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "অনলাইন আবেদন", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "আপনার জিজ্ঞাসা", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "যানবাহন সেবা", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "টিকিট বুকিং ও ক্রয়", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "অর্থ ও বাণিজ্য", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "পাসপোর্ট, ভিসা ও ইমিগ্রেশন", href: svcUrl("69a5597fc4774958d7c92fdc"), icon: "/images/services/passport-visa.png" },
  { title: "শিক্ষা-বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "কৃষি", href: svcUrl("69a5597fc4774958d7c92fd9"), icon: "/images/services/agriculture.png" },
  { title: "ভর্তির আবেদন", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "স্বাস্থ্য বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe6"), icon: "/images/services/health.png" },
];

export const MOBILE_SERVICES: ServiceItem[] = [
  { title: "Mobile Service", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-service.png" },
  { title: "Helpdesk", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-helpdesk.png" },
  { title: "কৃষি", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-agriculture.png" },
  { title: "Call Center", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-callcenter.png" },
  { title: "মৎস্য ও প্রাণী", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-fisheries.png" },
];

export const OFFICE_SERVICES: ServiceItem[] = [
  { title: "এটুআই", href: officeUrl("69a5597fc4774958d7c93030") },
  { title: "বাংলাদেশ বিনিয়োগ উনয়ন কতৃপক্ষ (বিডা)", href: officeUrl("69a5597fc4774958d7c92ff5") },
  { title: "ডেসকো", href: officeUrl("69a5597fc4774958d7c93023") },
  { title: "মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা", href: officeUrl("69a55980c4774958d7c93088") },
  { title: "স্হানীয় সরকার বিভাগ", href: officeUrl("69a5597fc4774958d7c92ff9") },
  { title: "জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি)", href: officeUrl("69a5597fc4774958d7c92ff0") },
  { title: "তথ্য মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308a") },
  { title: "প্রাথমিক শিক্ষা অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c92ffc") },
  { title: "তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ", href: officeUrl("69a5597fc4774958d7c93014") },
  { title: "পরিকল্পনা মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9309d") },
  { title: "শ্রম ও কর্মসংস্থান মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93091") },
  { title: "বাণিজ্য মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c9302e") },
  { title: "প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রনালয়", href: officeUrl("69a5597fc4774958d7c93035") },
  { title: "রেলপথ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308f") },
  { title: "জাতীয় গণযোগাযোগ ইনস্টিটিউট", href: officeUrl("69a5597fc4774958d7c93028") },
  { title: "আইন ও বিচার বিভাগ", href: officeUrl("69a5597fc4774958d7c9300e") },
  { title: "স্বাস্হ্য ও পরিবার কল্যাণ মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c9302a") },
  { title: "নৌ-পরিবহন মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308e") },
  { title: "প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9309b") },
  { title: "শিক্ষা মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c93008") },
  { title: "মুক্তিযুদ্ধ বিষয়ক মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93090") },
  { title: "প্রতিরক্ষা মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93096") },
  { title: "সড়ক পরিবহন ও মহাসড়ক বিভাগ", href: officeUrl("69a5597fc4774958d7c9300b") },
  { title: "স্বরাষ্ট্র মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93092") },
  { title: "বেসামরিক বিমান পরিবহন ও পর্যটন মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9309f") },
  { title: "সংস্কৃতি বিষয়ক মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93086") },
  { title: "ধর্ম মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c9300a") },
  { title: "মহিলা বিষয়ক অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93034") },
  { title: "পরিবেশ, বন ও জলবায়ু পরিবর্তন মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93095") },
  { title: "বিদ্যুৎ, জ্বালানি ও খনিজ সম্পদ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9309a") },
  { title: "সমাজকল্যাণ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93098") },
  { title: "বেতার", href: officeUrl("69a5597fc4774958d7c9301a") },
  { title: "ভূমি মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c930a1") },
  { title: "যুব ও ক্রীড়া মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308b") },
  { title: "পানি সম্পদ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308c") },
  { title: "মৎস্য ও প্রাণিসম্পদ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93094") },
  { title: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93099") },
  { title: "পররাষ্ট্র মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c93031") },
  { title: "বিজ্ঞান ও প্রযুক্তি মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c9308d") },
  { title: "গৃহায়ণ ও গণপূর্ত মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93097") },
  { title: "খাদ্য মন্ত্রণালয়", href: officeUrl("69a55980c4774958d7c93093") },
  { title: "এনএপিডি", href: officeUrl("69a5597fc4774958d7c92ff4") },
  { title: "বিপিএসসি", href: officeUrl("69a5597fc4774958d7c93002") },
  { title: "স্বাস্হ্য অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93000") },
  { title: "জাতীয় রাজস্ব বোর্ড", href: officeUrl("69a5597fc4774958d7c9301e") },
  { title: "গণগ্রন্থাগার অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c9300f") },
  { title: "পরিবেশ অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93013") },
  { title: "ব্যান্সডক", href: officeUrl("69a5597fc4774958d7c9300c") },
  { title: "জনপ্রশাসন মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c92ff6") },
  { title: "সমবায় অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93027") },
  { title: "বিসিসি", href: officeUrl("69a5597fc4774958d7c93007") },
  { title: "ডাক বিভাগ", href: officeUrl("69a5597fc4774958d7c93015") },
  { title: "শিক্ষা মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c92ffd") },
  { title: "আরজেএসসিএফ", href: officeUrl("69a5597fc4774958d7c92ff8") },
  { title: "বাংলাদেশ টেলিভিশন", href: officeUrl("69a5597fc4774958d7c9301b") },
  { title: "বাংলাদেশ ব্যাংক", href: officeUrl("69a5597fc4774958d7c9302b") },
  { title: "প্রাণিসম্পদ অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93021") },
  { title: "স্বাস্থ্য মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c93029") },
  { title: "নির্বাচন কমিশন", href: officeUrl("69a5597fc4774958d7c92ffa") },
  { title: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স", href: officeUrl("69a5597fc4774958d7c93012") },
  { title: "শিল্প মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c9302c") },
  { title: "বাংলাদেশ কোস্ট গার্ড", href: officeUrl("69a55980c4774958d7c930c4") },
  { title: "এনপিও", href: officeUrl("69a5597fc4774958d7c93039") },
  { title: "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c92ff1") },
  { title: "মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর", href: officeUrl("69a5597fc4774958d7c93009") },
  { title: "সিপিটিইউ", href: officeUrl("69a5597fc4774958d7c92ffb") },
  { title: "অর্থ বিভাগ, অর্থ মন্ত্রালয়", href: officeUrl("69a5597fc4774958d7c9303b") },
  { title: "কৃষি মন্ত্রণালয়", href: officeUrl("69a5597fc4774958d7c9301f") },
  { title: "ওয়াসা", href: officeUrl("69a5597fc4774958d7c93024") },
  { title: "ডিপিডিসি", href: officeUrl("69a5597fc4774958d7c93038") },
];

export const ALL_ESERVICES: ServiceItem[] = [
  { title: "অনলাইন আবেদন", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "আপনার জিজ্ঞাসা", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "ইউটিলিটি বিল", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "ডিজিটাল সেন্টার", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "শিক্ষা-বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "মৎস্য ও প্রাণী", href: svcUrl("69a55980c4774958d7c9307f"), icon: "/images/services/fisheries-livestock.png" },
  { title: "প্রশিক্ষণ", href: svcUrl("69a5597fc4774958d7c92fe0"), icon: "/images/services/training.png" },
  { title: "অনলাইন নিবন্ধন", href: svcUrl("69a5597fc4774958d7c92fde"), icon: "/images/services/online-registration.png" },
  { title: "পরীক্ষার ফলাফল", href: svcUrl("69a5597fc4774958d7c92fef"), icon: "/images/services/exam-results.png" },
  { title: "ফরমস", href: svcUrl("69a5597fc4774958d7c92fea"), icon: "/images/services/forms.png" },
  { title: "তথ্য ভাণ্ডার", href: svcUrl("69a5597fc4774958d7c92fe9"), icon: "/images/services/info-repository.png" },
  { title: "আয়কর", href: svcUrl("69a5597fc4774958d7c92fe1"), icon: "/images/services/income-tax.png" },
  { title: "পোস্টাল ও কুরিয়ার", href: svcUrl("69a5597fc4774958d7c92fdf"), icon: "/images/services/postal-courier.png" },
  { title: "রেডিও, টিভির খবর", href: svcUrl("69a5597fc4774958d7c92fe3"), icon: "/images/services/radio-tv-news.png" },
  { title: "কৃষি", href: svcUrl("69a5597fc4774958d7c92fd9"), icon: "/images/services/agriculture.png" },
  { title: "অর্থ ও বাণিজ্য", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "পাসপোর্ট, ভিসা ও ইমিগ্রেশন", href: svcUrl("69a5597fc4774958d7c92fdc"), icon: "/images/services/passport-visa.png" },
  { title: "নিয়োগ সংক্রান্ত", href: svcUrl("69a5597fc4774958d7c92fdb"), icon: "/images/services/recruitment.png" },
  { title: "ভর্তির আবেদন", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "টিকিট বুকিং ও ক্রয়", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "যানবাহন সেবা", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "ট্রেজারি চালান", href: svcUrl("69a5597fc4774958d7c92fd8"), icon: "/images/services/treasury-challan.png" },
  { title: "স্বাস্থ্য বিষয়ক", href: svcUrl("69a5597fc4774958d7c92fe6"), icon: "/images/services/health.png" },
  { title: "বাংলা এআই টুলস", href: svcUrl("69df6ab3e252a315b7e6cffb"), icon: "/images/services/bangla-ai-tools.png" },
];

export const HOME_GALLERY_COLUMNS: GalleryCardItem[][] = [
  [
    {
      id: "sightseeing",
      title: "দর্শনীয় স্থান",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/দর্শনীয়-স্থান-nkxan2-6a829da00d57305e407bd3d9",
      image: "/images/gallery/sightseeing.jpg",
      height: 285,
    },
    {
      id: "coxs-bazar",
      title: "কক্সবাজার",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/bnagladesh-suoxg2-6a82a1422adbdef9eae7e3d0",
      image: "/images/gallery/coxs-bazar.jpg",
      height: 285,
    },
  ],
  [
    {
      id: "natural-beauty",
      title: "প্রাকৃতিক সৌন্দর্য",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/new-photo-p77zew-6a82a01bee91f75135e75822",
      image: "/images/gallery/natural-beauty.jpg",
      height: 384,
    },
    {
      id: "boat-race",
      title: "নৌকা বাইচ",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/নৌকা-বাইচ-pvhmga-6a8fb104ee91f75135eaf874",
      image: "/images/gallery/boat-race.jpg",
      height: 186,
    },
  ],
  [
    {
      id: "winter-morning",
      title: "শীতের সকাল",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/visit-g6ymu4-6a82a09fdf1fe8071fd43bc4",
      image: "/images/gallery/winter-morning.jpg",
      height: 186,
    },
    {
      id: "sundarbans",
      title: "সুন্দরবন",
      href: "https://bangladesh.gov.bd/pages/photo-galleries/সুন্দরবন-m9vlv0-6a8fb52acb81efaf5dd041bf",
      image: "/images/gallery/sundarbans.jpg",
      height: 384,
    },
  ],
];

export const VIDEO_GALLERY_ITEMS = [
  {
    id: "QNUSIOMb6vI",
    title: "Beautiful Bangladesh - Land Of Stories",
    youtubeId: "QNUSIOMb6vI",
    href: "https://www.youtube.com/watch?v=QNUSIOMb6vI",
    thumbnail: "/images/gallery/video-beautiful-bd.jpg",
  },
];

export const PHOTO_GALLERY_LIST: GalleryCardItem[] = [
  {
    id: "visit-gzn9q1-6a82a09fdf1fe8071fd43bc4",
    title: "শীতের সকাল",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/visit-gzn9q1-6a82a09fdf1fe8071fd43bc4",
    image: "/images/gallery/winter-morning.jpg",
  },
  {
    id: "parliament-building-h9mat7-6a8fb91b9b63d6f04630f231",
    title: "সংসদ ভবন",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/parliament-building-h9mat7-6a8fb91b9b63d6f04630f231",
    image: "/images/gallery/parliament-building.jpg",
  },
  {
    id: "bnagladesh-8cmi7m-6a82a1422adbdef9eae7e3d0",
    title: "কক্সবাজার",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/bnagladesh-8cmi7m-6a82a1422adbdef9eae7e3d0",
    image: "/images/gallery/coxs-bazar.jpg",
  },
  {
    id: "sundarbans-hi7pb0-6a8fb52acb81efaf5dd041bf",
    title: "সুন্দরবন",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/sundarbans-hi7pb0-6a8fb52acb81efaf5dd041bf",
    image: "/images/gallery/sundarbans.jpg",
  },
  {
    id: "new-photo-tsfs0e-6a82a01bee91f75135e75822",
    title: "প্রাকৃতিক সৌন্দর্য",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/new-photo-tsfs0e-6a82a01bee91f75135e75822",
    image: "/images/gallery/natural-beauty.jpg",
  },
  {
    id: "sightseeing-ulni9v-6a829da00d57305e407bd3d9",
    title: "দর্শনীয় স্থান",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/sightseeing-ulni9v-6a829da00d57305e407bd3d9",
    image: "/images/gallery/sightseeing.jpg",
  },
  {
    id: "boat-race-itbp4h-6a8fb104ee91f75135eaf874",
    title: "নৌকা বাইচ",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/boat-race-itbp4h-6a8fb104ee91f75135eaf874",
    image: "/images/gallery/boat-race.jpg",
  },
];

export const OFFICE_TYPES: string[] = [
  "অফিসের ধরণ নির্বাচন করুন",
  "স্বায়ত্তশিত",
  "মন্ত্রণালয়",
  "মন্ত্রণালয় বিভাগ",
  "অধিদপ্তর",
  "কর্পোরেশন",
  "কমিশন",
  "কোম্পানি",
  "কর্তৃপক্ষ/অথরিটি",
  "এজেন্সী",
  "কাউন্সিল",
  "ট্রাস্ট",
  "জাদুঘর",
  "ফাউন্ডেশন",
  "একাডেমি",
  "দপ্তর/সংস্থা",
  "বোর্ড",
  "ইনস্টিটিউট",
  "ফেডারেশন",
  "ব্যুরো",
  "এডুকেশন বোর্ড",
  "ব্যাংক / বীমা / আর্থিক প্রতিষ্ঠান",
  "বিভাগীয় পোর্টাল",
  "জেলা পোর্টাল",
  "পৌরসভা পোর্টাল",
  "উপজেলা পোর্টাল",
  "ইউনিয়ন পোর্টাল",
  "রেজাল্ট",
  "প্রকল্প/কর্মসূচী",
  "বিদেশী দূতাবাস/মিশন",
  "জেলা পরিষদ পোর্টাল",
  "সিটি কর্পোরেশন পোর্টাল",
  "প্রশিক্ষণ",
  "শিক্ষা প্রতিষ্ঠান",
  "সরকারি মাঠ পর্যায়ের অফিস",
  "অন্যান্য",
];

export const SIDEBAR_QUICK_LINKS: QuickLinkItem[] = [
  {
    label: "সরকারি নিয়োগ বিজ্ঞপ্তি",
    href: "https://bangladesh.gov.bd/pages/job-tender-announcements",
    icon: "/images/site/gov-job-circular-icon.jpeg",
  },
  {
    label: "বাজেট",
    href: "https://mof.portal.gov.bd/site/view/budget_mof/%E0%A7%A8%E0%A7%A6%E0%A7%A7%E0%A7%AF-%E0%A7%A8%E0%A7%A6/",
    icon: "/images/site/budget_icon.png",
  },
  {
    label: "স্টক এক্সচেঞ্জ",
    href: "https://www.dsebd.org/",
    icon: "/images/site/stock_exchange_icon.png",
  },
  {
    label: "বৈদেশিক মুদ্রার হার",
    href: "https://www.bb.org.bd/en/index.php",
    icon: "/images/site/exchange_rate_icon.png",
  },
  {
    label: "আবহাওয়া",
    href: "https://live6.bmd.gov.bd/",
    icon: "/images/site/weather_icon.png",
  },
  {
    label: "ডিজিটাল গার্ড ফাইল",
    href: "https://bangladesh.gov.bd/views/gurd-files-category",
    icon: "/images/site/gurd-file.png",
  },
  {
    label: "সেবা সহজিকরণ",
    href: "https://bangladesh.gov.bd/views/sps-data",
    icon: "/images/site/sps.png",
  },
];

export const EMERGENCY_HOTLINES: HotlineItem[] = [
  { number: "৩৩৩", label: "সরকারি তথ্য ও সেবা", color: "#14AFFF" },
  { number: "৯৯৯", label: "জরুরি সেবা", color: "#C1282A" },
  { number: "১০২", label: "ফায়ার সার্ভিস হটলাইন", color: "#14AFFF" },
  { number: "১৬১০৭", label: "বিআরটিএ সার্ভিস পোর্টাল (বিএসপি)", color: "#14AFAA" },
  { number: "১০৩", label: "সুপ্রীম কোর্ট হেল্পলাইন", color: "#07a488" },
  { number: "১০৯", label: "নারী ও শিশু নির্যাতন প্রতিরোধ", color: "#546078" },
  { number: "১০৬", label: "দুদক", color: "#006A67" },
  { number: "১০২", label: "দুর্যোগের আগাম বার্তা", color: "#EA7000" },
  { number: "১৬১২২", label: "স্মার্ট ভূমি সেবা", color: "#2DAF61" },
  { number: "১০৯৮", label: "শিশু সহায়তা লাইন", color: "#1E90FF" },
  { number: "১৬১০৯", label: "বাংলাদেশ কর্মচারী কল্যাণ বোর্ড হটলাইন", color: "#EE1C25" },
  { number: "০১৯০৮৮৮৮৮৮৮", label: "মাদকদ্রব্য নিয়ন্ত্রণ হটলাইন", color: "#279E65" },
  { number: "১৬১১৩", label: "জরুরী অভ্যন্তরীণ নৌ-পরিবহন হটলাইন", color: "#123675" },
  { number: "১৬৪৪৫", label: "পাসপোর্ট বাতায়ন হটলাইন", color: "#0C3576" },
  { number: "১৬১৭১", label: "বাংলাদেশ মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট", color: "#EA2B27" },
  { number: "১৬১৩৫", label: "প্রবাসী কল সেন্টার", color: "#3370FF" },
  { number: "১৬৫৭৫", label: "ই-জিপি ইমার্জেন্সি হটলাইন", color: "#10431C" },
  { number: "১০০", label: "বাংলাদেশ টেলিযোগাযোগ সেবা সংক্রান্ত হটলাইন", color: "#F90101" },
  { number: "১৬৯৯৯", label: "বিদ্যুৎ বিভাগ সেবা সংক্রান্ত হটলাইন", color: "#FFA500" },
  { number: "১৬৬৯৯", label: "লিগ্যাল এইড হেল্পলাইন", color: "#F58A2A" },
  { number: "১৬৩৫৭", label: "শ্রমিক হেল্পলাইন", color: "#0A663D" },
  { number: "১৬১৩১", label: "সর্বজনীন পেনশন স্কিম হটলাইন", color: "#017339" },
  { number: "১৬১১১", label: "বাংলাদেশ কোস্ট গার্ড হটলাইন", color: "#110555" },
];
