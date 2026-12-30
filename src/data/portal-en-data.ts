export interface SubMenuItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  isInternal?: boolean;
  columns?: SubMenuItem[][];
}

export interface BannerSlide {
  id: string;
  title: string;
  alt: string;
  href: string | null;
  image: string;
}

export interface SiteStat {
  count: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  href: string;
  icon?: string;
}

export interface QuickLinkItem {
  label: string;
  href: string;
  icon: string;
  tone: "sage" | "sky" | "sand" | "slate";
}

export interface HotlineItem {
  number: string;
  label: string;
  category: "emergency" | "civic" | "utility" | "welfare";
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  albumId: string;
  albumTitle: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  cover: string;
  href: string;
  lastUpdated: string;
  photos: GalleryPhoto[];
  homeHeight?: number;
}

export const PORTAL_META = {
  siteTitle: "Bangladesh National Portal",
  siteSubtitle: "Government of the People's Republic of Bangladesh",
  date: "31 December 2026",
  searchPlaceholder: "Find here...",
  copyright: "© 2026 All Rights Reserved to bangladesh.gov.bd(National Portal)",
  lastUpdated: "Site last updated: Saturday, October 17, 2026 at 10:53:32",
  planningCredit: "Planning and implementation",
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    isInternal: true,
  },
  {
    id: "about-bd",
    label: "About Bangladesh",
    href: "#",
    columns: [
      [
        { label: "President's Office", href: "https://bangabhaban.gov.bd", external: true },
        { label: "The Prime Minister’s Office", href: "https://pmo.gov.bd/", external: true },
        { label: "National Parliament", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e94", external: true },
        { label: "Cabinet Division", href: "https://cabinet.gov.bd/", external: true },
      ],
      [
        { label: "Directorates and Other Offices", href: "https://bangladesh.gov.bd/views/directorates-n-others", external: true },
        { label: "Statistics of Bangladesh", href: "https://bbs.gov.bd/", external: true },
        { label: "Bangladesh Tourism Board", href: "https://tourismboard.gov.bd/", external: true },
        { label: "Bangladesh Parjatan Corporation", href: "https://www.parjatan.gov.bd/", external: true },
        { label: "Codes of Bangladesh", href: "http://bdlaws.minlaw.gov.bd/?language=bangla&page=home", external: true },
        { label: "Bangladesh GEO Code", href: "https://bbs.gov.bd/pages/static-pages/6922ded1933eb65569e1d95d", external: true },
        { label: "National Budget", href: "https://mof.gov.bd/pages/budget-mofs?filters=%7B%22budget_year%22%3A%20%2269402ff33a9d8304af772963%22%7D", external: true },
      ],
    ],
  },
  {
    id: "eservices",
    label: "e-Services",
    href: "https://bangladesh.gov.bd/views/all-eservices-in-bangladesh",
    external: true,
    columns: [
      [{ label: "e-Services", href: "https://bangladesh.gov.bd/pages/np-services", external: true }],
    ],
  },
  {
    id: "service-sectors",
    label: "Service Sectors",
    href: "https://bangladesh.gov.bd/views/service-sectors",
    external: true,
  },
  {
    id: "trade-business",
    label: "Trade & Business",
    href: "#",
    columns: [
      [
        { label: "New Investors", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e7a", external: true },
        { label: "Trade License", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5a", external: true },
        { label: "Trading Corporation of Bangladesh (TCB)", href: "https://tcb.gov.bd/", external: true },
        { label: "Foreign Investment", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b", external: true },
      ],
      [
        { label: "New Business", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e60", external: true },
        { label: "Open Bank Account", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e92", external: true },
        { label: "Share Market", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e7c", external: true },
        { label: "Trade Bodies of Bangladesh", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5e", external: true },
      ],
    ],
  },
  {
    id: "foreign-investment",
    label: "Foreign Investment",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e5b",
    external: true,
  },
  {
    id: "law-policy",
    label: "Law & Policy",
    href: "http://bdlaws.minlaw.gov.bd/?language=bangla&page=home",
    external: true,
  },
  {
    id: "national-portal",
    label: "National Portal",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6b",
    external: true,
    columns: [
      [
        { label: "District Portals", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e9f", external: true },
        { label: "Govt. Office Info", href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6b", external: true },
      ],
    ],
  },
  {
    id: "bangla-ai",
    label: "Bangla AI Tools",
    href: "https://bangla.gov.bd/",
    external: true,
  },
  {
    id: "office-form",
    label: "Office Creation Application",
    href: "https://pms.portal.gov.bd/office/outauth_new_office",
    external: true,
  },
];

export const HERO_BANNERS: BannerSlide[] = [
  {
    id: "mygov",
    title: "MyGov Platform",
    alt: "MyGov Banner",
    href: "https://www.mygov.bd/",
    image: "/images/banners/banner-1-mygov.jpeg",
  },
  {
    id: "guard-file",
    title: "Digital Guard File",
    alt: "Digital Guard File",
    href: "https://bangladesh.gov.bd/views/gurd-files-category",
    image: "/images/banners/banner-2-guardfile.jpg",
  },
  {
    id: "apps",
    title: "Necessary Apps",
    alt: "Necessary Apps",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e6e",
    image: "/images/banners/banner-3-apps.jpg",
  },
  {
    id: "esheba",
    title: "E-Sheba",
    alt: "E-Sheba",
    href: "https://bangladesh.gov.bd/views/all-eservices-in-bangladesh",
    image: "/images/banners/banner-4-eservice.jpg",
  },
  {
    id: "333",
    title: "National Helpline 333",
    alt: "333",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e73",
    image: "/images/banners/banner-5-333.png",
  },
  {
    id: "shaheed-minar",
    title: "Shaheed Minar",
    alt: "Shaheed Minar",
    href: null,
    image: "/images/banners/banner-6-shaheed-minar.jpeg",
  },
  {
    id: "passport",
    title: "Renew Your Passport",
    alt: "Renew Your Passport",
    href: "https://bangladesh.gov.bd/pages/np-services",
    image: "/images/banners/banner-7-passport.png",
  },
];

export const SITE_STATS: SiteStat[] = [
  { count: "57", label: "Ministry & Divisions", href: "https://bangladesh.gov.bd/views/ministry-and-directorate-list" },
  { count: "72", label: "Directorates", href: "https://bangladesh.gov.bd/views/directorates-n-others" },
  { count: "571", label: "Other Offices", href: "https://bangladesh.gov.bd/views/other-offices-list" },
  { count: "8", label: "Division", href: "https://bangladesh.gov.bd/views/division-list" },
  { count: "64", label: "District", href: "https://bangladesh.gov.bd/views/district-list" },
  { count: "502", label: "Upazila", href: "https://bangladesh.gov.bd/views/upazila-list" },
  { count: "4568", label: "Union", href: "https://bangladesh.gov.bd/views/union-list" },
];

const svcUrl = (catId: string) =>
  `https://bangladesh.gov.bd/pages/np-services?page=1&filters=%7B%22service_category%22%3A%22${catId}%22%7D`;

const officeUrl = (sectorId: string) =>
  `https://bangladesh.gov.bd/pages/np-services?page=1&filters=%7B%22service_sector%22%3A%22${sectorId}%22%7D`;

export const POPULAR_SERVICES_EN: ServiceItem[] = [
  { title: "Digital Center", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "Finance and Trade", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "Online Application", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "Education", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "Online Registration", href: svcUrl("69a5597fc4774958d7c92fde"), icon: "/images/services/online-registration.png" },
  { title: "Agriculture", href: svcUrl("69a5597fc4774958d7c92fd9"), icon: "/images/services/agriculture.png" },
  { title: "Recruitment", href: svcUrl("69a5597fc4774958d7c92fdb"), icon: "/images/services/recruitment.png" },
  { title: "Passport, Visa and Immigration", href: svcUrl("69a5597fc4774958d7c92fdc"), icon: "/images/services/passport-visa.png" },
  { title: "Admission", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "Utility Bills", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "Exam Results", href: svcUrl("69a5597fc4774958d7c92fef"), icon: "/images/services/exam-results.png" },
  { title: "Directory", href: svcUrl("69a5597fc4774958d7c92fe9"), icon: "/images/services/info-repository.png" },
  { title: "Training", href: svcUrl("69a5597fc4774958d7c92fe0"), icon: "/images/services/training.png" },
  { title: "Income Tax", href: svcUrl("69a5597fc4774958d7c92fe1"), icon: "/images/services/income-tax.png" },
  { title: "Vehicle Services", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "Postal and Courier", href: svcUrl("69a5597fc4774958d7c92fdf"), icon: "/images/services/postal-courier.png" },
  { title: "Ask Your Question", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "Ticket Booking & Purchase", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "Health Services", href: svcUrl("69a5597fc4774958d7c92fe6"), icon: "/images/services/health.png" },
  { title: "Treasury Invoice", href: svcUrl("69a5597fc4774958d7c92fd8"), icon: "/images/services/treasury-challan.png" },
  { title: "Forms", href: svcUrl("69a5597fc4774958d7c92fea"), icon: "/images/services/forms.png" },
  { title: "Fisheries and Livestock", href: svcUrl("69a55980c4774958d7c9307f"), icon: "/images/services/fisheries-livestock.png" },
  { title: "Radio, TV News", href: svcUrl("69a5597fc4774958d7c92fe3"), icon: "/images/services/radio-tv-news.png" },
  { title: "Bangla AI Tools", href: svcUrl("69df6ab3e252a315b7e6cffb"), icon: "/images/services/bangla-ai-tools.png" },
];

export const NEW_SERVICES_EN: ServiceItem[] = [
  { title: "Digital Center", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "Utility Bills", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "Online Application", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "Ask Your Question", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "Vehicle Services", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "Finance and Trade", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "Ticket Booking & Purchase", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "Recruitment", href: svcUrl("69a5597fc4774958d7c92fdb"), icon: "/images/services/recruitment.png" },
  { title: "Admission", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "Forms", href: svcUrl("69a5597fc4774958d7c92fea"), icon: "/images/services/forms.png" },
  { title: "Education", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "Online Registration", href: svcUrl("69a5597fc4774958d7c92fde"), icon: "/images/services/online-registration.png" },
];

export const MOBILE_SERVICES_EN: ServiceItem[] = [
  { title: "Call Center", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-callcenter.png" },
  { title: "Mobile Service", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-service.png" },
  { title: "Fisheries and Livestock", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-fisheries.png" },
  { title: "Helpdesk", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-helpdesk.png" },
  { title: "Agriculture", href: "https://bangladesh.gov.bd/pages/np-mservices?page=1&filters=%7B%7D", icon: "/images/services/mobile-agriculture.png" },
];

export const OFFICE_SERVICES_EN: ServiceItem[] = [
  { title: "Bangladesh Investment Development Authority (BIDA)", href: officeUrl("69a5597fc4774958d7c92ff5") },
  { title: "DESCO", href: officeUrl("69a5597fc4774958d7c93023") },
  { title: "Access to Information", href: officeUrl("69a5597fc4774958d7c93030") },
  { title: "National Institute of Masscommunication", href: officeUrl("69a5597fc4774958d7c93028") },
  { title: "Ministry of Home Affairs", href: officeUrl("69a55980c4774958d7c93092") },
  { title: "Ministry of Foreign Affairs", href: officeUrl("69a5597fc4774958d7c93031") },
  { title: "Ministry of Food", href: officeUrl("69a55980c4774958d7c93093") },
  { title: "Ministry of Housing and Public Works", href: officeUrl("69a55980c4774958d7c93097") },
  { title: "Directorate of Primary Education", href: officeUrl("69a5597fc4774958d7c92ffc") },
  { title: "Ministry of Fisheries And Livestock", href: officeUrl("69a55980c4774958d7c93094") },
  { title: "Ministry of Health and Family Welfare", href: officeUrl("69a55980c4774958d7c93099") },
  { title: "Ministry of Social Welfare", href: officeUrl("69a55980c4774958d7c93098") },
  { title: "Ministry of Science and Technology", href: officeUrl("69a55980c4774958d7c9308d") },
  { title: "Department of Women Affairs", href: officeUrl("69a5597fc4774958d7c93034") },
  { title: "Ministry of Civil Aviation and Tourism", href: officeUrl("69a55980c4774958d7c9309f") },
  { title: "Ministry of Youth and Sports", href: officeUrl("69a55980c4774958d7c9308b") },
  { title: "Ministry of Religious", href: officeUrl("69a5597fc4774958d7c9300a") },
  { title: "Ministry of Cultural Affairs", href: officeUrl("69a55980c4774958d7c93086") },
  { title: "Ministry of Land", href: officeUrl("69a55980c4774958d7c930a1") },
  { title: "Ministry of Power, Energy and Mineral Resources", href: officeUrl("69a55980c4774958d7c9309a") },
  { title: "Bangladesh Betar", href: officeUrl("69a5597fc4774958d7c9301a") },
  { title: "Ministry of Environment, Forest and Climate Change", href: officeUrl("69a55980c4774958d7c93095") },
  { title: "Ministry of Health & Family Welfare", href: officeUrl("69a5597fc4774958d7c9302a") },
  { title: "Ministry of Expatriate Welfare & Foreign Employment", href: officeUrl("69a5597fc4774958d7c93035") },
  { title: "Ministry of Railways", href: officeUrl("69a55980c4774958d7c9308f") },
  { title: "Ministry of Labour and Employment", href: officeUrl("69a55980c4774958d7c93091") },
  { title: "Ministry of Information", href: officeUrl("69a55980c4774958d7c9308a") },
  { title: "ICT Division", href: officeUrl("69a5597fc4774958d7c93014") },
  { title: "Ministry of Commerce", href: officeUrl("69a5597fc4774958d7c9302e") },
  { title: "Ministry of Planning", href: officeUrl("69a55980c4774958d7c9309d") },
  { title: "Law & Justice Division", href: officeUrl("69a5597fc4774958d7c9300e") },
  { title: "Bureau of Manpower, Employment and Training (BMET)", href: officeUrl("69a5597fc4774958d7c92ff0") },
  { title: "Ministry of Shipping", href: officeUrl("69a55980c4774958d7c9308e") },
  { title: "Ministry of Education", href: officeUrl("69a5597fc4774958d7c93008") },
  { title: "Ministry of Defence", href: officeUrl("69a55980c4774958d7c93096") },
  { title: "Local Government Division", href: officeUrl("69a5597fc4774958d7c92ff9") },
  { title: "Ministry of Water Resources", href: officeUrl("69a55980c4774958d7c9308c") },
  { title: "Road Transport & Highway Division", href: officeUrl("69a5597fc4774958d7c9300b") },
  { title: "Board of Intermediate and Secondary Education, Dhaka", href: officeUrl("69a55980c4774958d7c93088") },
  { title: "Ministry of Primary and Mass Education", href: officeUrl("69a55980c4774958d7c9309b") },
  { title: "Ministry of Liberation War Affairs", href: officeUrl("69a55980c4774958d7c93090") },
  { title: "National Board of Revenue", href: officeUrl("69a5597fc4774958d7c9301e") },
  { title: "NAPD", href: officeUrl("69a5597fc4774958d7c92ff4") },
  { title: "BPSC", href: officeUrl("69a5597fc4774958d7c93002") },
  { title: "Department of Public Library", href: officeUrl("69a5597fc4774958d7c9300f") },
  { title: "Directorate General of Health Services", href: officeUrl("69a5597fc4774958d7c93000") },
  { title: "Ministry of Public Administration", href: officeUrl("69a5597fc4774958d7c92ff6") },
  { title: "Directorate of Environment", href: officeUrl("69a5597fc4774958d7c93013") },
  { title: "BANSDOC", href: officeUrl("69a5597fc4774958d7c9300c") },
  { title: "Bangladesh Post Office", href: officeUrl("69a5597fc4774958d7c93015") },
  { title: "Department of Cooperative", href: officeUrl("69a5597fc4774958d7c93027") },
  { title: "BCC", href: officeUrl("69a5597fc4774958d7c93007") },
  { title: "RJSC&F", href: officeUrl("69a5597fc4774958d7c92ff8") },
  { title: "Bangladesh Bank", href: officeUrl("69a5597fc4774958d7c9302b") },
  { title: "Bangladesh Television", href: officeUrl("69a5597fc4774958d7c9301b") },
  { title: "Department of Livestock", href: officeUrl("69a5597fc4774958d7c93021") },
  { title: "Ministry of Health", href: officeUrl("69a5597fc4774958d7c93029") },
  { title: "Election Commission", href: officeUrl("69a5597fc4774958d7c92ffa") },
  { title: "Directorate of Fire Service & Civil Defence", href: officeUrl("69a5597fc4774958d7c93012") },
  { title: "Ministry of Industries", href: officeUrl("69a5597fc4774958d7c9302c") },
  { title: "Bangladesh Coast Guard", href: officeUrl("69a55980c4774958d7c930c4") },
  { title: "NPO", href: officeUrl("69a5597fc4774958d7c93039") },
  { title: "Department of Immigration & Passport", href: officeUrl("69a5597fc4774958d7c92ff1") },
  { title: "Directorate of Secondary & Higher Education", href: officeUrl("69a5597fc4774958d7c93009") },
  { title: "CPTU", href: officeUrl("69a5597fc4774958d7c92ffb") },
  { title: "Finance Division, Ministry of Finance", href: officeUrl("69a5597fc4774958d7c9303b") },
  { title: "Ministry of Agriculture", href: officeUrl("69a5597fc4774958d7c9301f") },
  { title: "WASA", href: officeUrl("69a5597fc4774958d7c93024") },
  { title: "DPDC", href: officeUrl("69a5597fc4774958d7c93038") },
];

export const ALL_ESERVICES_EN: ServiceItem[] = [
  { title: "Ask Your Question", href: svcUrl("69a5597fc4774958d7c92fe7"), icon: "/images/services/your-query.png" },
  { title: "Digital Center", href: svcUrl("69a5597fc4774958d7c92fe8"), icon: "/images/services/digital-center.png" },
  { title: "Utility Bills", href: svcUrl("69a5597fc4774958d7c92fda"), icon: "/images/services/utility-bill.png" },
  { title: "Online Application", href: svcUrl("69a5597fc4774958d7c92fdd"), icon: "/images/services/online-application.png" },
  { title: "Recruitment", href: svcUrl("69a5597fc4774958d7c92fdb"), icon: "/images/services/recruitment.png" },
  { title: "Forms", href: svcUrl("69a5597fc4774958d7c92fea"), icon: "/images/services/forms.png" },
  { title: "Finance and Trade", href: svcUrl("69a5597fc4774958d7c92fe5"), icon: "/images/services/finance-trade.png" },
  { title: "Passport, Visa and Immigration", href: svcUrl("69a5597fc4774958d7c92fdc"), icon: "/images/services/passport-visa.png" },
  { title: "Education", href: svcUrl("69a5597fc4774958d7c92fe2"), icon: "/images/services/education.png" },
  { title: "Ticket Booking & Purchase", href: svcUrl("69a5597fc4774958d7c92feb"), icon: "/images/services/ticket-booking.png" },
  { title: "Vehicle Services", href: svcUrl("69a5597fc4774958d7c92fe4"), icon: "/images/services/transport.png" },
  { title: "Treasury Invoice", href: svcUrl("69a5597fc4774958d7c92fd8"), icon: "/images/services/treasury-challan.png" },
  { title: "Admission", href: svcUrl("69a5597fc4774958d7c92fd7"), icon: "/images/services/admission.png" },
  { title: "Online Registration", href: svcUrl("69a5597fc4774958d7c92fde"), icon: "/images/services/online-registration.png" },
  { title: "Exam Results", href: svcUrl("69a5597fc4774958d7c92fef"), icon: "/images/services/exam-results.png" },
  { title: "Training", href: svcUrl("69a5597fc4774958d7c92fe0"), icon: "/images/services/training.png" },
  { title: "Health Services", href: svcUrl("69a5597fc4774958d7c92fe6"), icon: "/images/services/health.png" },
  { title: "Directory", href: svcUrl("69a5597fc4774958d7c92fe9"), icon: "/images/services/info-repository.png" },
  { title: "Radio, TV News", href: svcUrl("69a5597fc4774958d7c92fe3"), icon: "/images/services/radio-tv-news.png" },
  { title: "Agriculture", href: svcUrl("69a5597fc4774958d7c92fd9"), icon: "/images/services/agriculture.png" },
  { title: "Income Tax", href: svcUrl("69a5597fc4774958d7c92fe1"), icon: "/images/services/income-tax.png" },
  { title: "Postal and Courier", href: svcUrl("69a5597fc4774958d7c92fdf"), icon: "/images/services/postal-courier.png" },
  { title: "Fisheries and Livestock", href: svcUrl("69a55980c4774958d7c9307f"), icon: "/images/services/fisheries-livestock.png" },
  { title: "Bangla AI Tools", href: svcUrl("69df6ab3e252a315b7e6cffb"), icon: "/images/services/bangla-ai-tools.png" },
];

export const OFFICE_TYPES_EN: string[] = [
  "Select Office Type",
  "Autonomous",
  "Ministry",
  "Ministry Division",
  "Directorate",
  "Corporation",
  "Commission",
  "Company",
  "Authority",
  "Agency",
  "Council",
  "Trust",
  "Museum",
  "Foundation",
  "Academy",
  "Department/Agency",
  "Board",
  "Institution",
  "Federation",
  "Bureau",
  "Education Board",
  "Bank / Insurance / Financial Institute",
  "Division Portal",
  "District Portal",
  "Pourashava Portal",
  "Upazila Portal",
  "Union Portal",
  "Result",
  "Project/Programme",
  "Foreign Embassy/Mission",
  "Zila Porishod Portal",
  "City Corporation Portal",
  "Training",
  "Educational Institute",
  "Govt. Field Level Office",
  "Other",
];

export const QUICK_LINKS_EN: QuickLinkItem[] = [
  {
    label: "Government Job Circular",
    href: "https://bangladesh.gov.bd/pages/job-tender-announcements",
    icon: "/images/site/gov-job-circular-icon.jpeg",
    tone: "sage",
  },
  {
    label: "Budget",
    href: "https://mof.portal.gov.bd/site/view/budget_mof/%E0%A7%A8%E0%A7%A6%E0%A7%A7%E0%A7%AF-%E0%A7%A8%E0%A7%A6/",
    icon: "/images/site/budget_icon.png",
    tone: "sky",
  },
  {
    label: "Stock Exchange",
    href: "https://www.dsebd.org/",
    icon: "/images/site/stock_exchange_icon.png",
    tone: "sand",
  },
  {
    label: "Foreign Exchange Rate",
    href: "https://www.bb.org.bd/en/index.php",
    icon: "/images/site/exchange_rate_icon.png",
    tone: "slate",
  },
  {
    label: "Weather",
    href: "https://live6.bmd.gov.bd/",
    icon: "/images/site/weather_icon.png",
    tone: "sky",
  },
  {
    label: "Digital GURD File",
    href: "https://bangladesh.gov.bd/views/gurd-files-category",
    icon: "/images/site/gurd-file.png",
    tone: "sage",
  },
  {
    label: "Service Process Simplification",
    href: "https://bangladesh.gov.bd/views/sps-data",
    icon: "/images/site/sps.png",
    tone: "sand",
  },
];

export const EMERGENCY_HOTLINES_EN: HotlineItem[] = [
  { number: "333", label: "Government information and services", category: "civic" },
  { number: "999", label: "Emergency services", category: "emergency" },
  { number: "102", label: "Fire Service Hotline", category: "emergency" },
  { number: "16107", label: "BRTA Service Portal (BSP)", category: "civic" },
  { number: "103", label: "Supreme Court Helpline", category: "civic" },
  { number: "109", label: "Violence against women and children prevention", category: "welfare" },
  { number: "106", label: "Anti-Corruption Commission", category: "civic" },
  { number: "102", label: "Disaster warning", category: "emergency" },
  { number: "16122", label: "Smart Land Services", category: "civic" },
  { number: "1098", label: "Child help line", category: "welfare" },
  { number: "16109", label: "Bangladesh Employees Welfare Board Hotline", category: "welfare" },
  { number: "01908888888", label: "Drug Control Hotline", category: "emergency" },
  { number: "16113", label: "Emergency Inland Waterway Hotline", category: "utility" },
  { number: "16445", label: "Passport hotline", category: "civic" },
  { number: "16171", label: "Bangladesh Freedom Fighters Welfare Trust", category: "welfare" },
  { number: "16135", label: "Probashi Call Center", category: "civic" },
  { number: "16575", label: "E-GP Emergency Hotline", category: "utility" },
  { number: "100", label: "Bangladesh Telecommunication Services Hotline", category: "utility" },
  { number: "16999", label: "Electricity Department Service Hotline", category: "utility" },
  { number: "16699", label: "Legal Aid Helpline", category: "welfare" },
  { number: "16357", label: "Worker Helpline", category: "welfare" },
  { number: "16131", label: "Universal Pension Scheme Hotline", category: "welfare" },
  { number: "16111", label: "Bangladesh Coast Guard Hotline", category: "emergency" },
];

export const GALLERY_ALBUMS_EN: GalleryAlbum[] = [
  {
    id: "winter-morning",
    title: "Winter morning",
    cover: "/images/gallery/winter-morning.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/visit-g6ymu4-6a82a09fdf1fe8071fd43bc4",
    lastUpdated: "Thursday, August 27, 2026 at 10:16 AM",
    photos: [
      { src: "/images/gallery/winter-morning.jpg", alt: "Winter morning in rural Bangladesh", albumId: "winter-morning", albumTitle: "Winter morning" },
      { src: "/images/gallery/albums/winter-1.jpg", alt: "Winter morning landscape", albumId: "winter-morning", albumTitle: "Winter morning" },
      { src: "/images/gallery/albums/winter-2.jpeg", alt: "Morning mist across fields", albumId: "winter-morning", albumTitle: "Winter morning" },
      { src: "/images/gallery/albums/winter-3.jpg", alt: "Early winter sunrise", albumId: "winter-morning", albumTitle: "Winter morning" },
    ],
  },
  {
    id: "parliament-building",
    title: "Parliament Building",
    cover: "/images/gallery/parliament-building.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/%E0%A6%B8%E0%A6%82%E0%A6%B8%E0%A6%A6-%E0%A6%AD%E0%A6%AC%E0%A6%A8-sz6eja-6a8fb91b9b63d6f04630f231",
    lastUpdated: "Thursday, August 27, 2026 at 10:12 AM",
    photos: [
      { src: "/images/gallery/parliament-building.jpg", alt: "Jatiya Sangsad Bhaban — National Parliament Building of Bangladesh", albumId: "parliament-building", albumTitle: "Parliament Building" },
    ],
  },
  {
    id: "coxs-bazar",
    title: "Cox's Bazar",
    cover: "/images/gallery/coxs-bazar.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/bnagladesh-suoxg2-6a82a1422adbdef9eae7e3d0",
    lastUpdated: "Thursday, August 27, 2026 at 10:05 AM",
    photos: [
      { src: "/images/gallery/coxs-bazar.jpg", alt: "Cox's Bazar sea beach coastline", albumId: "coxs-bazar", albumTitle: "Cox's Bazar" },
      { src: "/images/gallery/albums/coxs-1.jpg", alt: "Cox's Bazar horizon view", albumId: "coxs-bazar", albumTitle: "Cox's Bazar" },
      { src: "/images/gallery/albums/coxs-2.jpg", alt: "Sunset over Cox's Bazar shore", albumId: "coxs-bazar", albumTitle: "Cox's Bazar" },
      { src: "/images/gallery/albums/coxs-3.jpg", alt: "Waves along Cox's Bazar beach", albumId: "coxs-bazar", albumTitle: "Cox's Bazar" },
    ],
  },
  {
    id: "sundarbans",
    title: "Sundarbans",
    cover: "/images/gallery/sundarbans.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%E0%A6%AC%E0%A6%A8-m9vlv0-6a8fb52acb81efaf5dd041bf",
    lastUpdated: "Thursday, August 27, 2026 at 09:55 AM",
    photos: [
      { src: "/images/gallery/sundarbans.jpg", alt: "Sundarbans mangrove forest waterways", albumId: "sundarbans", albumTitle: "Sundarbans" },
      { src: "/images/gallery/albums/sundarbans-1.jpg", alt: "Wildlife habitat in the Sundarbans", albumId: "sundarbans", albumTitle: "Sundarbans" },
    ],
  },
  {
    id: "natural-beauty",
    title: "Natural beauty",
    cover: "/images/gallery/natural-beauty.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/new-photo-p77zew-6a82a01bee91f75135e75822",
    lastUpdated: "Thursday, August 27, 2026 at 09:53 AM",
    photos: [
      { src: "/images/gallery/natural-beauty.jpg", alt: "Birds — Natural beauty of Bangladesh", albumId: "natural-beauty", albumTitle: "Natural beauty" },
      { src: "/images/gallery/albums/nature-1.jpg", alt: "Lush greenery of Bangladesh", albumId: "natural-beauty", albumTitle: "Natural beauty" },
      { src: "/images/gallery/albums/nature-2.jpg", alt: "Scenic countryside view", albumId: "natural-beauty", albumTitle: "Natural beauty" },
      { src: "/images/gallery/albums/nature-3.jpg", alt: "Riverine landscape of Bangladesh", albumId: "natural-beauty", albumTitle: "Natural beauty" },
      { src: "/images/gallery/albums/nature-4.jpg", alt: "Golden natural scenery", albumId: "natural-beauty", albumTitle: "Natural beauty" },
    ],
  },
  {
    id: "sightseeing",
    title: "Sightseeing",
    cover: "/images/gallery/sightseeing.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%E0%A7%80%E0%A7%9F-%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8-nkxan2-6a829da00d57305e407bd3d9",
    lastUpdated: "Thursday, August 27, 2026 at 09:50 AM",
    photos: [
      { src: "/images/gallery/sightseeing.jpg", alt: "Sightseeing landmark in Bangladesh", albumId: "sightseeing", albumTitle: "Sightseeing" },
      { src: "/images/gallery/albums/sight-1.jpg", alt: "Historic attraction in Bangladesh", albumId: "sightseeing", albumTitle: "Sightseeing" },
      { src: "/images/gallery/albums/sight-2.jpg", alt: "Popular travel destination", albumId: "sightseeing", albumTitle: "Sightseeing" },
      { src: "/images/gallery/albums/sight-3.jpg", alt: "Heritage architecture view", albumId: "sightseeing", albumTitle: "Sightseeing" },
    ],
  },
  {
    id: "boat-race",
    title: "Boat race",
    cover: "/images/gallery/boat-race.jpg",
    href: "https://bangladesh.gov.bd/pages/photo-galleries/%E0%A6%A8%E0%A7%8C%E0%A6%95%E0%A6%BE-%E0%A6%AC%E0%A6%BE%E0%A6%87%E0%A6%9A-pvhmga-6a8fb104ee91f75135eaf874",
    lastUpdated: "Thursday, August 27, 2026 at 09:37 AM",
    photos: [
      { src: "/images/gallery/boat-race.jpg", alt: "Traditional Nouka Baich boat race in Bangladesh", albumId: "boat-race", albumTitle: "Boat race" },
    ],
  },
];

export const ALL_GALLERY_PHOTOS_EN: GalleryPhoto[] = GALLERY_ALBUMS_EN.flatMap(
  (album) => album.photos
);

export const HOME_PREVIEW_ALBUMS_EN: GalleryAlbum[] = [
  GALLERY_ALBUMS_EN[5], // Sightseeing
  GALLERY_ALBUMS_EN[2], // Cox's Bazar
  GALLERY_ALBUMS_EN[4], // Natural beauty
  GALLERY_ALBUMS_EN[6], // Boat race
  GALLERY_ALBUMS_EN[0], // Winter morning
  GALLERY_ALBUMS_EN[3], // Sundarbans
];

export const VIDEO_ITEMS_EN = [
  {
    id: "QNUSIOMb6vI",
    title: "Beautiful Bangladesh - Land Of Stories",
    thumbnail: "/images/gallery/video-beautiful-bd.jpg",
    href: "https://www.youtube.com/watch?v=QNUSIOMb6vI",
  },
];
