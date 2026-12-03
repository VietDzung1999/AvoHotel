import {
  buildBookingDetail,
  reservationRows,
  type BookingDetail,
  type ReservationRow,
} from "./reservations";

export type Gender = "Male" | "Female" | "-";

export type FutureStay = {
  sts: "RES" | "GTD" | "TEN";
  folio: string;
  arrival: string;
  departure: string;
  room: string;
  shr: number;
  adult: number;
  child: number;
  roomType: string;
  rate: string;
};

export type HistoryStay = {
  folio: string;
  visit: number;
  arrival: string;
  departure: string;
  room: string;
  totalRvn: string;
  roomRvn: string;
  fnbRvn: string;
  otherRvn: string;
};

export type GuestRecord = {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  salutation: string;
  gender: Gender;
  dob: string;
  joined: string;
  vip: boolean;
  // Contact
  phone: string;
  telFax: string;
  email: string;
  address2: string;
  address4: string;
  postalCode: string;
  country: string;
  city: string;
  state: string;
  // Travel documents & entry
  passport: string;
  visaNo: string;
  visaDateBy: string;
  nationality: string;
  language: string;
  residenceNo: string;
  purpose: string;
  entryFrom: string;
  entryPort: string;
  entryDateFrom: string;
  entryDateTo: string;
  // Business
  occupation: string;
  company: string;
  tacd1: string;
  memberId: string;
  // Payment
  cardType: string;
  cardNo: string;
  cardExpirate: string;
  // Notes
  notes: string;
  // Statistic
  firstVisit: string;
  lastVisit: string;
  lastRoom: string;
  totalNights: number;
  totalStays: number;
  cancellations: number;
  noShows: number;
  totalRevenue: string;
  rate: string;
  tacd2: string;
  marketSegment: string;
  marketBusiness: string;
  subSegment: string;
  bookingSource: string;
  focComplimentary: string;
  future: FutureStay[];
  history: HistoryStay[];
};

const EMPTY = "-";

type Seed = Partial<GuestRecord> &
  Pick<GuestRecord, "id" | "firstName" | "lastName" | "title" | "gender">;

/** Demo birthdays: always "today" so the birthday marker can be shown in any demo session. */
const birthdayToday = (year: number) => {
  const now = new Date();
  return `${String(now.getMonth() + 1).padStart(2, "0")}/${String(
    now.getDate()
  ).padStart(2, "0")}/${year}`;
};

const seeds: Seed[] = [
  {
    id: "54374",
    firstName: "New Guest",
    lastName: "",
    title: "Ms",
    gender: "Female",
    dob: "08/10/2026",
    joined: "08/10/2026",
  },
  {
    id: "54550",
    firstName: "Walkin",
    lastName: "",
    title: "",
    gender: "-",
    dob: "08/10/2026",
    joined: "08/10/2026",
  },
  {
    id: "55574",
    firstName: "Walkin",
    lastName: "",
    title: "",
    gender: "-",
    dob: "08/10/2026",
    joined: "08/10/2026",
  },
  {
    id: "27855",
    firstName: "Manabu",
    lastName: "Nagasaka",
    title: "Mr",
    gender: "Male",
    dob: "11/30/1979",
    joined: "07/03/2016",
    salutation: "NAGASAKA MANABU",
    phone: "+81 90 4412 8830",
    email: "m.nagasaka@toyo-trading.jp",
    city: "Osaka",
    country: "Japan",
    nationality: "Japanese",
    language: "Japanese",
    passport: "TK8842210",
    visaNo: "VN-22841",
    visaDateBy: "08/28/2019 · HCMC Immigration",
    purpose: "Business",
    entryFrom: "Osaka (KIX)",
    entryPort: "Tan Son Nhat",
    entryDateFrom: "10/18/2025",
    entryDateTo: "11/17/2025",
    occupation: "Sales Director",
    company: "Toyo Trading Co.",
    memberId: "AVO-GLD-0081",
    cardType: "VISA",
    cardNo: "4111 2233 9081 4412",
    cardExpirate: "09/28",
    notes: "Prefers high floor, non-smoking. Green tea in room on arrival.",
    vip: true,
    firstVisit: "06/15/2024",
    lastVisit: "10/20/2025",
    lastRoom: "603",
    totalNights: 15,
    totalStays: 5,
    totalRevenue: "42,000,000",
    marketSegment: "Corporate",
    bookingSource: "Direct",
    rate: "CORP-TOYO",
  },
  {
    id: "30342",
    firstName: "Linh",
    lastName: "Tran",
    title: "Ms",
    gender: "Female",
    dob: birthdayToday(1992),
    joined: "07/03/2016",
    salutation: "TRAN THUY LINH",
    phone: "+84 903 118 245",
    email: "linh.tran@gmail.com",
    city: "Hanoi",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    passport: "C4821190",
    purpose: "Leisure",
    notes: "Birthday stay — arrange cake and card.",
    firstVisit: "03/29/2025",
    lastVisit: "03/30/2025",
    lastRoom: "A512B",
    totalNights: 1,
    totalStays: 1,
    totalRevenue: "3,108,466",
    marketSegment: "Leisure",
    bookingSource: "Direct",
    rate: "BAR",
  },
  {
    // Sample duplicate: re-created at the desk with the same phone number as #30342.
    id: "55710",
    firstName: "Linh",
    lastName: "Tran",
    title: "Ms",
    gender: "Female",
    dob: birthdayToday(1992),
    joined: "09/14/2026",
    phone: "+84 903 118 245",
  },
  {
    id: "55308",
    firstName: "David",
    lastName: "Miller",
    title: "Mr",
    gender: "Male",
    dob: "04/12/1985",
    joined: "01/14/2023",
    salutation: "MILLER DAVID",
    phone: "+1 415 555 0182",
    email: "dmiller@outlook.com",
    city: "San Francisco",
    country: "United States",
    nationality: "American",
    language: "English",
    passport: "561128834",
    purpose: "Leisure",
    company: "Freelance",
    firstVisit: "01/14/2023",
    lastVisit: "05/02/2026",
    lastRoom: "1105",
    totalNights: 9,
    totalStays: 3,
    cancellations: 1,
    totalRevenue: "27,450,000",
    marketSegment: "Leisure",
    bookingSource: "Booking.com",
    rate: "OTA-BAR",
  },
  {
    id: "55309",
    firstName: "Minh",
    lastName: "Nguyen",
    title: "Mr",
    gender: "Male",
    dob: "02/22/1990",
    joined: "02/10/2024",
    salutation: "NGUYEN VAN MINH",
    phone: "+84 912 445 670",
    email: "minh.nv@fpt.com.vn",
    city: "Da Nang",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    occupation: "Engineer",
    company: "FPT Software",
    purpose: "Business",
    firstVisit: "02/10/2024",
    lastVisit: "08/12/2026",
    lastRoom: "808",
    totalNights: 22,
    totalStays: 8,
    totalRevenue: "61,600,000",
    marketSegment: "Corporate",
    bookingSource: "Direct",
    rate: "CORP-FPT",
    memberId: "AVO-SLV-1192",
  },
  {
    id: "39457",
    firstName: "Sophie",
    lastName: "Laurent",
    title: "Ms",
    gender: "Female",
    dob: "07/19/1988",
    joined: "11/03/2022",
    salutation: "LAURENT SOPHIE",
    phone: "+33 6 12 44 89 01",
    email: "sophie.laurent@orange.fr",
    city: "Lyon",
    country: "France",
    nationality: "French",
    language: "French",
    passport: "18FV22841",
    purpose: "Leisure",
    vip: true,
    notes: "Allergic to peanuts. Requests feather-free pillows.",
    firstVisit: "11/03/2022",
    lastVisit: "07/22/2026",
    lastRoom: "1203",
    totalNights: 18,
    totalStays: 4,
    totalRevenue: "58,900,000",
    marketSegment: "Leisure",
    bookingSource: "Expedia",
    rate: "OTA-BB",
  },
  {
    id: "2521",
    firstName: "Hana",
    lastName: "Kim",
    title: "Ms",
    gender: "Female",
    dob: "12/03/1995",
    joined: "05/20/2019",
    salutation: "KIM HANA",
    phone: "+82 10 2284 7731",
    email: "hana.kim@naver.com",
    city: "Seoul",
    country: "Korea",
    nationality: "Korean",
    language: "Korean",
    passport: "M44128830",
    purpose: "Leisure",
    firstVisit: "05/20/2019",
    lastVisit: "12/28/2025",
    lastRoom: "507",
    totalNights: 11,
    totalStays: 4,
    noShows: 1,
    totalRevenue: "30,250,000",
    marketSegment: "Leisure",
    bookingSource: "Agoda",
    rate: "OTA-RO",
  },
  {
    id: "41102",
    firstName: "James",
    lastName: "Wilson",
    title: "Mr",
    gender: "Male",
    dob: "09/09/1976",
    joined: "09/02/2021",
    salutation: "WILSON JAMES",
    phone: "+44 7700 900 412",
    email: "j.wilson@bt.co.uk",
    city: "London",
    country: "United Kingdom",
    nationality: "British",
    language: "English",
    passport: "533882104",
    occupation: "Consultant",
    company: "KPMG",
    purpose: "Business",
    cardType: "AMEX",
    cardNo: "3782 822463 11008",
    cardExpirate: "03/27",
    tacd1: "TA-AMEXGBT",
    firstVisit: "09/02/2021",
    lastVisit: "06/14/2026",
    lastRoom: "1001",
    totalNights: 31,
    totalStays: 9,
    totalRevenue: "96,100,000",
    marketSegment: "Corporate",
    bookingSource: "GDS",
    rate: "CORP-KPMG",
    vip: true,
  },
  {
    id: "48820",
    firstName: "Mei",
    lastName: "Chen",
    title: "Ms",
    gender: "Female",
    dob: "03/15/1983",
    joined: "04/18/2020",
    salutation: "CHEN MEI",
    phone: "+86 138 1022 4471",
    email: "chenmei@163.com",
    city: "Shanghai",
    country: "China",
    nationality: "Chinese",
    language: "Chinese",
    passport: "E88214410",
    purpose: "MICE",
    company: "Lotus Events",
    firstVisit: "04/18/2020",
    lastVisit: "03/05/2026",
    lastRoom: "905",
    totalNights: 7,
    totalStays: 2,
    cancellations: 2,
    totalRevenue: "19,600,000",
    marketSegment: "Group",
    marketBusiness: "MICE",
    bookingSource: "Travel Agent",
    rate: "GRP-MICE",
  },
  {
    id: "51207",
    firstName: "Anh",
    lastName: "Pham",
    title: "Mr",
    gender: "Male",
    dob: "06/30/1998",
    joined: "06/01/2025",
    salutation: "PHAM QUOC ANH",
    phone: "+84 988 220 114",
    email: "quocanh.pham@gmail.com",
    city: "Ho Chi Minh",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    purpose: "Leisure",
    firstVisit: "06/01/2025",
    lastVisit: "06/03/2025",
    lastRoom: "402",
    totalNights: 2,
    totalStays: 1,
    totalRevenue: "4,800,000",
    marketSegment: "Leisure",
    bookingSource: "Walk-in",
    rate: "BAR",
  },
  {
    id: "55624",
    firstName: "Walkin",
    lastName: "",
    title: "",
    gender: "-",
    dob: "08/10/2026",
    joined: "08/10/2026",
  },
  {
    id: "36611",
    firstName: "Lukas",
    lastName: "Schmidt",
    title: "Mr",
    gender: "Male",
    dob: "01/27/1981",
    joined: "10/11/2018",
    salutation: "SCHMIDT LUKAS",
    phone: "+49 151 2234 8801",
    email: "lukas.schmidt@web.de",
    city: "Munich",
    country: "Germany",
    nationality: "German",
    language: "German",
    passport: "C01X88214",
    purpose: "Leisure",
    notes: "Late check-out requested on every stay.",
    firstVisit: "10/11/2018",
    lastVisit: "02/19/2026",
    lastRoom: "1108",
    totalNights: 26,
    totalStays: 6,
    totalRevenue: "74,300,000",
    marketSegment: "Leisure",
    bookingSource: "Direct",
    rate: "BAR-BB",
  },
  {
    id: "29014",
    firstName: "Thu Ha",
    lastName: "Nguyen",
    title: "Mrs",
    gender: "Female",
    dob: "10/08/1987",
    joined: "02/14/2017",
    salutation: "NGUYEN THU HA",
    phone: "+84 905 774 210",
    email: "thuha.ng@vng.com.vn",
    city: "Hanoi",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    occupation: "HR Manager",
    company: "VNG Corp",
    purpose: "Business",
    firstVisit: "02/14/2017",
    lastVisit: "09/30/2026",
    lastRoom: "711",
    totalNights: 40,
    totalStays: 14,
    totalRevenue: "112,000,000",
    marketSegment: "Corporate",
    bookingSource: "Direct",
    rate: "CORP-VNG",
    memberId: "AVO-PLT-0021",
    vip: true,
  },
  {
    id: "44718",
    firstName: "Oliver",
    lastName: "Brown",
    title: "Mr",
    gender: "Male",
    dob: birthdayToday(1984),
    joined: "03/22/2019",
    salutation: "BROWN OLIVER",
    phone: "+61 412 330 918",
    email: "oliver.brown@bigpond.com",
    city: "Sydney",
    country: "Australia",
    nationality: "Australian",
    language: "English",
    passport: "PA7712045",
    purpose: "Leisure",
    notes:
      "Celebrating birthday with family — complimentary cake, twin connecting rooms.",
    firstVisit: "03/22/2019",
    lastVisit: "11/02/2026",
    lastRoom: "1206",
    totalNights: 19,
    totalStays: 5,
    totalRevenue: "52,400,000",
    marketSegment: "Leisure",
    bookingSource: "Direct",
    rate: "BAR-BB",
  },
  {
    id: "50931",
    firstName: "Yuki",
    lastName: "Tanaka",
    title: "Ms",
    gender: "Female",
    dob: birthdayToday(1996),
    joined: "08/05/2024",
    salutation: "TANAKA YUKI",
    phone: "+81 80 2231 0045",
    email: "yuki.tanaka@docomo.ne.jp",
    city: "Tokyo",
    country: "Japan",
    nationality: "Japanese",
    language: "Japanese",
    passport: "TR2290418",
    purpose: "Leisure",
    notes: "Prefers bathtub room, quiet floor.",
    firstVisit: "08/05/2024",
    lastVisit: "04/18/2026",
    lastRoom: "905",
    totalNights: 6,
    totalStays: 2,
    totalRevenue: "15,900,000",
    marketSegment: "Leisure",
    bookingSource: "Agoda",
    rate: "OTA-BB",
  },
  {
    id: "38025",
    firstName: "Quang Huy",
    lastName: "Le",
    title: "Mr",
    gender: "Male",
    dob: birthdayToday(1979),
    joined: "06/17/2017",
    salutation: "LE QUANG HUY",
    phone: "+84 908 552 133",
    email: "huy.le@vietcombank.com.vn",
    city: "Ho Chi Minh",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    occupation: "Branch Director",
    company: "Vietcombank",
    purpose: "Business",
    memberId: "AVO-GLD-0412",
    firstVisit: "06/17/2017",
    lastVisit: "10/28/2026",
    lastRoom: "1001",
    totalNights: 33,
    totalStays: 12,
    totalRevenue: "88,700,000",
    marketSegment: "Corporate",
    bookingSource: "Direct",
    rate: "CORP-VCB",
  },
  {
    id: "47390",
    firstName: "Emma",
    lastName: "Rossi",
    title: "Ms",
    gender: "Female",
    dob: "05/14/1991",
    joined: "09/09/2023",
    salutation: "ROSSI EMMA",
    phone: "+39 347 220 8814",
    email: "emma.rossi@libero.it",
    city: "Milan",
    country: "Italy",
    nationality: "Italian",
    language: "Italian",
    passport: "YB4418820",
    purpose: "Leisure",
    notes: "Vegetarian. Early breakfast at 6:30.",
    firstVisit: "09/09/2023",
    lastVisit: "09/12/2026",
    lastRoom: "711",
    totalNights: 8,
    totalStays: 3,
    totalRevenue: "24,300,000",
    marketSegment: "Leisure",
    bookingSource: "Booking.com",
    rate: "OTA-BAR",
  },
  {
    id: "42256",
    firstName: "Arjun",
    lastName: "Sharma",
    title: "Mr",
    gender: "Male",
    dob: "08/21/1987",
    joined: "01/30/2022",
    salutation: "SHARMA ARJUN",
    phone: "+91 98200 44712",
    email: "arjun.sharma@infosys.com",
    city: "Bangalore",
    country: "India",
    nationality: "Indian",
    language: "English",
    passport: "Z4410982",
    occupation: "Project Manager",
    company: "Infosys",
    purpose: "Business",
    notes: "Strict vegetarian (no egg).",
    firstVisit: "01/30/2022",
    lastVisit: "07/08/2026",
    lastRoom: "808",
    totalNights: 21,
    totalStays: 6,
    totalRevenue: "49,800,000",
    marketSegment: "Corporate",
    bookingSource: "GDS",
    rate: "CORP-INFY",
  },
  {
    id: "53318",
    firstName: "Thanh Mai",
    lastName: "Vo",
    title: "Ms",
    gender: "Female",
    dob: "11/19/2000",
    joined: "12/24/2025",
    salutation: "VO THANH MAI",
    phone: "+84 935 662 018",
    email: "mai.vo@gmail.com",
    city: "Hue",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    purpose: "Leisure",
    firstVisit: "12/24/2025",
    lastVisit: "12/26/2025",
    lastRoom: "507",
    totalNights: 2,
    totalStays: 1,
    totalRevenue: "5,200,000",
    marketSegment: "Leisure",
    bookingSource: "Traveloka",
    rate: "OTA-RO",
  },
  {
    id: "33187",
    firstName: "Robert",
    lastName: "Garcia",
    title: "Mr",
    gender: "Male",
    dob: "02/03/1969",
    joined: "04/11/2016",
    salutation: "GARCIA ROBERT",
    phone: "+34 612 448 207",
    email: "r.garcia@telefonica.es",
    city: "Madrid",
    country: "Spain",
    nationality: "Spanish",
    language: "Spanish",
    passport: "PAE118204",
    occupation: "CEO",
    company: "Iberia Tours",
    purpose: "Business",
    tacd1: "TA-IBERIA",
    cardType: "MASTER",
    cardNo: "5500 0000 4412 8830",
    cardExpirate: "11/27",
    firstVisit: "04/11/2016",
    lastVisit: "08/30/2026",
    lastRoom: "1108",
    totalNights: 47,
    totalStays: 16,
    totalRevenue: "138,500,000",
    marketSegment: "Corporate",
    bookingSource: "Travel Agent",
    rate: "TA-IBERIA",
    notes: "Suite upgrade when available. Newspaper: El País.",
  },
  {
    id: "49962",
    firstName: "Chloe",
    lastName: "Martin",
    title: "Mrs",
    gender: "Female",
    dob: "09/27/1990",
    joined: "06/02/2024",
    salutation: "MARTIN CHLOE",
    phone: "+1 604 555 0144",
    email: "chloe.martin@shaw.ca",
    city: "Vancouver",
    country: "Canada",
    nationality: "Canadian",
    language: "English",
    passport: "HK228104",
    purpose: "Leisure",
    notes: "Honeymoon couple — anniversary in June.",
    firstVisit: "06/02/2024",
    lastVisit: "06/06/2026",
    lastRoom: "1203",
    totalNights: 9,
    totalStays: 2,
    totalRevenue: "31,600,000",
    marketSegment: "Leisure",
    bookingSource: "Expedia",
    rate: "OTA-HM",
  },
  {
    id: "55801",
    firstName: "Walkin",
    lastName: "",
    title: "",
    gender: "-",
    dob: "-",
    joined: "11/03/2026",
  },
  {
    id: "45504",
    firstName: "Duc Thinh",
    lastName: "Hoang",
    title: "Mr",
    gender: "Male",
    dob: "04/02/1993",
    joined: "05/15/2023",
    salutation: "HOANG DUC THINH",
    phone: "+84 977 301 552",
    email: "thinh.hoang@viettel.com.vn",
    city: "Hanoi",
    country: "Vietnam",
    nationality: "Vietnamese",
    language: "Vietnamese",
    occupation: "Engineer",
    company: "Viettel",
    purpose: "Business",
    firstVisit: "05/15/2023",
    lastVisit: "10/05/2026",
    lastRoom: "402",
    totalNights: 14,
    totalStays: 7,
    totalRevenue: "36,400,000",
    marketSegment: "Corporate",
    bookingSource: "Direct",
    rate: "CORP-VTL",
  },
];

/** Sample upcoming stays: regulars get 1–3, a few first-timers already have their first booking. */
const futureTemplates: Omit<FutureStay, "folio">[] = [
  {
    sts: "GTD",
    arrival: "12/11/2026",
    departure: "14/11/2026",
    room: "B703",
    shr: 0,
    adult: 2,
    child: 0,
    roomType: "DLD",
    rate: "2,450,000",
  },
  {
    sts: "RES",
    arrival: "20/11/2026",
    departure: "23/11/2026",
    room: "1206",
    shr: 0,
    adult: 2,
    child: 1,
    roomType: "PRD",
    rate: "3,180,000",
  },
  {
    sts: "TEN",
    arrival: "05/12/2026",
    departure: "08/12/2026",
    room: "905",
    shr: 1,
    adult: 1,
    child: 0,
    roomType: "DLT",
    rate: "2,200,000",
  },
  {
    sts: "GTD",
    arrival: "24/12/2026",
    departure: "27/12/2026",
    room: "1108",
    shr: 0,
    adult: 2,
    child: 2,
    roomType: "EXS",
    rate: "5,600,000",
  },
  {
    sts: "RES",
    arrival: "30/12/2026",
    departure: "02/01/2027",
    room: "A512B",
    shr: 0,
    adult: 2,
    child: 0,
    roomType: "PRT",
    rate: "3,450,000",
  },
  {
    sts: "RES",
    arrival: "14/02/2027",
    departure: "16/02/2027",
    room: "711",
    shr: 0,
    adult: 2,
    child: 0,
    roomType: "PRD",
    rate: "3,900,000",
  },
];

function buildFuture(id: string, visited: boolean): FutureStay[] {
  const n = Number(id);
  const count = visited ? (n % 3) + 1 : n % 4 === 0 ? 1 : 0;
  return Array.from({ length: count }, (_, index) => {
    const template = futureTemplates[(n + index * 2) % futureTemplates.length];
    return { ...template, folio: String(552000 + (n % 1000) * 3 + index) };
  }).sort((a, b) =>
    a.arrival
      .split("/")
      .reverse()
      .join("")
      .localeCompare(b.arrival.split("/").reverse().join(""))
  );
}

const fill = (seed: Seed): GuestRecord => {
  const visited = (seed.totalStays ?? 0) > 0;
  return {
    salutation: EMPTY,
    dob: EMPTY,
    joined: "07/03/2016",
    vip: false,
    phone: EMPTY,
    telFax: EMPTY,
    email: EMPTY,
    address2: EMPTY,
    address4: EMPTY,
    postalCode: EMPTY,
    country: EMPTY,
    city: EMPTY,
    state: EMPTY,
    passport: EMPTY,
    visaNo: EMPTY,
    visaDateBy: EMPTY,
    nationality: EMPTY,
    language: EMPTY,
    residenceNo: EMPTY,
    purpose: EMPTY,
    entryFrom: EMPTY,
    entryPort: EMPTY,
    entryDateFrom: EMPTY,
    entryDateTo: EMPTY,
    occupation: EMPTY,
    company: EMPTY,
    tacd1: EMPTY,
    memberId: EMPTY,
    cardType: EMPTY,
    cardNo: EMPTY,
    cardExpirate: EMPTY,
    notes: "",
    firstVisit: EMPTY,
    lastVisit: EMPTY,
    lastRoom: EMPTY,
    totalNights: 0,
    totalStays: 0,
    cancellations: 0,
    noShows: 0,
    totalRevenue: "0",
    rate: EMPTY,
    tacd2: EMPTY,
    marketSegment: EMPTY,
    marketBusiness: EMPTY,
    subSegment: EMPTY,
    bookingSource: EMPTY,
    focComplimentary: EMPTY,
    future: buildFuture(seed.id, visited),
    history: visited
      ? Array.from(
          { length: Math.min(seed.totalStays ?? 0, 4) },
          (_, index) => ({
            folio: String(344431 - index * 1173 - Number(seed.id.slice(-2))),
            visit: (seed.totalStays ?? 1) - index,
            arrival: ["29/03/2025", "14/12/2024", "02/09/2024", "15/06/2024"][
              index
            ],
            departure: ["30/03/2025", "17/12/2024", "05/09/2024", "18/06/2024"][
              index
            ],
            room: [seed.lastRoom ?? "A512B", "1105", "807", "603"][index],
            totalRvn: ["3,108,466", "8,940,000", "7,520,000", "6,880,000"][
              index
            ],
            roomRvn: ["2,768,960", "7,350,000", "6,300,000", "5,940,000"][
              index
            ],
            fnbRvn: ["289,506", "1,210,000", "980,000", "720,000"][index],
            otherRvn: ["50,000", "380,000", "240,000", "220,000"][index],
          })
        )
      : [],
    ...seed,
  } as GuestRecord;
};

export const guestProfiles: GuestRecord[] = seeds.map(fill);

const pad = (value: number) => String(value).padStart(2, "0");
const todayUs = () => {
  const now = new Date();
  return `${pad(now.getMonth() + 1)}/${pad(
    now.getDate()
  )}/${now.getFullYear()}`;
};

/** Empty draft for "+ Guest" — opened in the profile panel in edit mode, not added until saved. */
export function blankGuestRecord(existing: GuestRecord[]): GuestRecord {
  const nextId = String(
    Math.max(...existing.map((guest) => Number(guest.id)), 55000) + 1
  );
  return fill({
    id: nextId,
    firstName: "",
    lastName: "",
    title: "",
    gender: "-",
    joined: todayUs(),
    future: [],
    history: [],
  });
}

/** Profile field inputs are named `gp-<label>`; this maps them back to record keys. */
const formFieldKeys: Record<string, keyof GuestRecord> = {
  "gp-firstname": "firstName",
  "gp-lastname": "lastName",
  "gp-title": "title",
  "gp-salutation": "salutation",
  "gp-gender": "gender",
  "gp-dobirth": "dob",
  "gp-phone": "phone",
  "gp-telfax": "telFax",
  "gp-email": "email",
  "gp-address2": "address2",
  "gp-address4": "address4",
  "gp-postalcode": "postalCode",
  "gp-country": "country",
  "gp-city": "city",
  "gp-state": "state",
  "gp-passport": "passport",
  "gp-visa": "visaNo",
  "gp-visadateby": "visaDateBy",
  "gp-nationality": "nationality",
  "gp-language": "language",
  "gp-residence": "residenceNo",
  "gp-purpose": "purpose",
  "gp-entryfrom": "entryFrom",
  "gp-entryport": "entryPort",
  "gp-entrydatefrom": "entryDateFrom",
  "gp-entrydateto": "entryDateTo",
  "gp-occupation": "occupation",
  "gp-company": "company",
  "gp-tacd1": "tacd1",
  "gp-memberid": "memberId",
  "gp-creditcardtype": "cardType",
  "gp-creditcard": "cardNo",
  "gp-cardexpirate": "cardExpirate",
  "gp-notes": "notes",
};

/** Applies the values currently in the profile form onto a record (only fields present in the form). */
export function applyProfileForm(
  base: GuestRecord,
  form: HTMLFormElement
): GuestRecord {
  const next = { ...base } as Record<string, unknown>;
  new FormData(form).forEach((raw, name) => {
    const key = formFieldKeys[name];
    if (!key) return;
    const value = String(raw).trim();
    if (key === "notes") next.notes = value;
    else if (key === "gender")
      next.gender = /^f/i.test(value)
        ? "Female"
        : /^m/i.test(value)
        ? "Male"
        : "-";
    else if (key === "firstName" || key === "lastName" || key === "title")
      next[key] = value;
    else next[key] = !value || value === "__/__" ? EMPTY : value;
  });
  return next as GuestRecord;
}

export const isEmptyValue = (value: string | undefined) =>
  !value || value === EMPTY;

/** Parses the mm/dd/yyyy strings used on profiles; empty values sort last. */
export const profileDateValue = (value: string) => {
  if (isEmptyValue(value)) return 0;
  const [month, day, year] = value.split("/").map(Number);
  return new Date(year, month - 1, day).getTime();
};

export const amountValue = (value: string) =>
  Number(value.replace(/[^\d]/g, "") || 0);

export const formatAmount = (value: number) => value.toLocaleString("en-US");

/** The ten fields front office needs to identify and contact a guest. */
const keyFields: (keyof GuestRecord)[] = [
  "lastName",
  "title",
  "gender",
  "dob",
  "phone",
  "email",
  "nationality",
  "passport",
  "country",
  "language",
];

export const profileCompleteness = (guest: GuestRecord) => {
  const filled = keyFields.filter((key) => {
    const value = guest[key];
    return typeof value === "string" && !isEmptyValue(value);
  }).length;
  return { filled, total: keyFields.length };
};

export const isIncomplete = (guest: GuestRecord) =>
  profileCompleteness(guest).filled < 6;

export const isReturning = (guest: GuestRecord) => guest.totalStays >= 2;

const matchKeys = (guest: GuestRecord) =>
  [guest.phone, guest.email, guest.passport]
    .filter((value) => !isEmptyValue(value))
    .map((value) => value.replace(/\s+/g, "").toLowerCase());

/** Profiles sharing a phone, email or passport — keyed by id, listing the other matching ids. */
export function findDuplicates(guests: GuestRecord[]) {
  const byKey = new Map<string, string[]>();
  guests.forEach((guest) => {
    matchKeys(guest).forEach((key) =>
      byKey.set(key, [...(byKey.get(key) ?? []), guest.id])
    );
  });
  const result = new Map<string, string[]>();
  byKey.forEach((ids) => {
    if (ids.length < 2) return;
    ids.forEach((id) => {
      const others = ids.filter((other) => other !== id);
      result.set(
        id,
        Array.from(new Set([...(result.get(id) ?? []), ...others]))
      );
    });
  });
  return result;
}

/** Merge keeps the target profile and fills its empty fields from the duplicate. */
export function mergeProfiles(
  keep: GuestRecord,
  drop: GuestRecord
): GuestRecord {
  const merged = { ...keep };
  (Object.keys(drop) as (keyof GuestRecord)[]).forEach((key) => {
    const current = merged[key];
    const incoming = drop[key];
    if (
      typeof current === "string" &&
      isEmptyValue(current) &&
      typeof incoming === "string" &&
      !isEmptyValue(incoming)
    ) {
      (merged as Record<string, unknown>)[key] = incoming;
    }
  });
  merged.notes = [keep.notes, drop.notes].filter(Boolean).join("\n") || "";
  return merged;
}

/** dd/mm/yyyy → nights between two stay dates. */
export const stayNights = (arrival: string, departure: string) => {
  const parse = (value: string) => {
    const [day, month, year] = value.split("/").map(Number);
    return new Date(year, month - 1, day).getTime();
  };
  return Math.max(
    1,
    Math.round((parse(departure) - parse(arrival)) / 86_400_000)
  );
};

const toShortDate = (value: string) => {
  const [day, month, year] = value.split("/");
  return `${day}/${month}/${year.slice(-2)}`;
};

/** Booking detail for a Future / History row — reuses the Reservation builder so the panel is identical. */
export function buildGuestStayDetail(
  guest: GuestRecord,
  stay: FutureStay | HistoryStay
): BookingDetail {
  const base = reservationRows[Number(stay.folio) % reservationRows.length];
  const upcoming = "sts" in stay;
  const name = guestDisplayName(guest).toUpperCase();
  const arrival = toShortDate(stay.arrival);
  const departure = toShortDate(stay.departure);
  const typeCode = upcoming ? stay.roomType : base.type;
  const row: ReservationRow = {
    ...base,
    sts: upcoming ? "ARR" : "DO",
    folio: stay.folio,
    name,
    room: stay.room,
    type: typeCode,
    typeName: typeCode === base.type ? base.typeName : typeCode,
    arrival,
    departure,
    group: "-",
    groupRooms: [],
    counters: [upcoming ? "arriving-today" : "check-out"],
    guests: [
      {
        name,
        arrival,
        departure,
        company: isEmptyValue(guest.company) ? base.company : guest.company,
        bkSts: base.bkSts,
        bookTime: base.bookTime,
      },
    ],
  };
  return { ...buildBookingDetail(row), birthdayGuestIds: [] };
}

export const guestDisplayName = (guest: GuestRecord) => {
  const title = guest.title ? `${guest.title}. ` : "";
  return (
    `${title}${[guest.firstName, guest.lastName]
      .filter(Boolean)
      .join(" ")}`.trim() || "Unnamed guest"
  );
};

export const guestInitials = (guest: GuestRecord) => {
  const parts = [guest.firstName, guest.lastName].filter(Boolean);
  if (parts.length === 0) return "?";
  return parts
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

export const guestLocation = (guest: GuestRecord) =>
  [guest.city, guest.country]
    .filter((part) => part && part !== EMPTY)
    .join(", ") || EMPTY;

/** Hotel "today" used for the birthday marker — matches the status bar date. */
export const isBirthdayToday = (guest: GuestRecord, today = new Date()) => {
  if (!guest.dob || guest.dob === EMPTY || guest.lastName === "") return false;
  const [month, day] = guest.dob.split("/").map(Number);
  return month === today.getMonth() + 1 && day === today.getDate();
};
