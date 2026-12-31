export interface OfficeLevelOption {
  id:
    | "select"
    | "central"
    | "divisional"
    | "district"
    | "upazila"
    | "union"
    | "field";
  label: string;
}

export const OFFICE_LEVELS_EN: OfficeLevelOption[] = [
  { id: "select", label: "Select Office Level" },
  { id: "central", label: "Central / National Level Office" },
  { id: "divisional", label: "Divisional Level Office" },
  { id: "district", label: "District Level Office" },
  { id: "upazila", label: "Upazila Level Office" },
  { id: "union", label: "Union Level Office" },
  { id: "field", label: "Field Level Office" },
];

export const BD_DIVISIONS: string[] = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

export const BD_DISTRICTS_BY_DIVISION: Record<string, string[]> = {
  Dhaka: [
    "Dhaka",
    "Faridpur",
    "Gazipur",
    "Gopalganj",
    "Kishoreganj",
    "Madaripur",
    "Manikganj",
    "Munshiganj",
    "Narayanganj",
    "Narsingdi",
    "Rajbari",
    "Shariatpur",
    "Tangail",
  ],
  Chattogram: [
    "Bandarban",
    "Brahmanbaria",
    "Chandpur",
    "Chattogram",
    "Cox's Bazar",
    "Cumilla",
    "Feni",
    "Khagrachhari",
    "Lakshmipur",
    "Noakhali",
    "Rangamati",
  ],
  Rajshahi: [
    "Bogura",
    "Chapainawabganj",
    "Joypurhat",
    "Naogaon",
    "Natore",
    "Pabna",
    "Rajshahi",
    "Sirajganj",
  ],
  Khulna: [
    "Bagerhat",
    "Chuadanga",
    "Jashore",
    "Jhenaidah",
    "Khulna",
    "Kushtia",
    "Magura",
    "Meherpur",
    "Narail",
    "Satkhira",
  ],
  Barishal: [
    "Barguna",
    "Barishal",
    "Bhola",
    "Jhalokati",
    "Patuakhali",
    "Pirojpur",
  ],
  Sylhet: ["Habiganj", "Moulvibazar", "Sunamganj", "Sylhet"],
  Rangpur: [
    "Dinajpur",
    "Gaibandha",
    "Kurigram",
    "Lalmonirhat",
    "Nilphamari",
    "Panchagarh",
    "Rangpur",
    "Thakurgaon",
  ],
  Mymensingh: ["Jamalpur", "Mymensingh", "Netrokona", "Sherpur"],
};

export const BD_CITY_CORPORATIONS: string[] = [
  "Dhaka North City Corporation",
  "Dhaka South City Corporation",
  "Chattogram City Corporation",
  "Gazipur City Corporation",
  "Narayanganj City Corporation",
  "Khulna City Corporation",
  "Rajshahi City Corporation",
  "Sylhet City Corporation",
  "Barishal City Corporation",
  "Rangpur City Corporation",
  "Cumilla City Corporation",
  "Mymensingh City Corporation",
];

export const BD_EDUCATION_BOARDS: string[] = [
  "Dhaka Education Board",
  "Chattogram Education Board",
  "Rajshahi Education Board",
  "Khulna Education Board",
  "Barishal Education Board",
  "Sylhet Education Board",
  "Comilla Education Board",
  "Dinajpur Education Board",
  "Mymensingh Education Board",
  "Madrasah Education Board",
  "Technical Education Board",
];

/** Office types that skip the Office Level picker and go straight to a dedicated sub-list */
export const OFFICE_TYPE_DIRECT_LIST: Record<
  string,
  { label: string; options: string[] }
> = {
  "Division Portal": { label: "Select Division", options: BD_DIVISIONS },
  "City Corporation Portal": {
    label: "Select City Corporation",
    options: BD_CITY_CORPORATIONS,
  },
  "Education Board": {
    label: "Select Education Board",
    options: BD_EDUCATION_BOARDS,
  },
};

export function resolvePortalDirectoryUrl(params: {
  officeType: string;
  officeLevel: OfficeLevelOption["id"];
  division: string;
  district: string;
  directChoice: string;
}): string {
  const { officeType, division, district, directChoice } = params;

  const queryParts = [officeType];
  if (directChoice) queryParts.push(directChoice);
  if (district) queryParts.push(`${district} District`);
  else if (division) queryParts.push(`${division} Division`);

  if (
    officeType === "Ministry" ||
    officeType === "Ministry Division" ||
    officeType === "Directorate" ||
    officeType === "Department/Agency"
  ) {
    return "https://bangladesh.gov.bd/views/ministry-and-directorate-list";
  }

  return `https://bangladesh.gov.bd/site/search?key=${encodeURIComponent(
    queryParts.join(" ")
  )}`;
}
