import { guestProfileFor, type GuestProfile } from './guests';

export type ReservationSubGuest = {
  name: string;
  arrival: string;
  departure: string;
  company: string;
  bkSts: string;
  bookTime: string;
};

export type StayRoomGuest = GuestProfile;

export type RoomService = {
  id: string;
  name: string;
  date: string;
  qty: number;
  amount: number;
  /** Already used by the guest, so it is posted to the folio. */
  consumed: boolean;
};

export type StayRoom = {
  id: string;
  roomNo: string;
  typeCode: string;
  typeName: string;
  status: 'Booked' | 'In House' | 'Due Out' | 'Cancelled';
  arrival: string;
  departure: string;
  nights: number;
  adults: number;
  children: number;
  roomCharge: number;
  rateCode: string;
  services: RoomService[];
  guests: StayRoomGuest[];
  /** Room tags (No Noise, DND…) — set when the booking is opened from the Room Map. */
  tags?: string[];
};

export type ReservationRow = {
  id: string;
  sts: 'IH' | 'ARR' | 'DO' | 'CI' | 'CXL';
  bkSts: string;
  folio: string;
  conf: string;
  name: string;
  pax: number;
  rate: string;
  vip: string;
  room: string;
  type: string;
  typeName: string;
  booked: string;
  arrival: string;
  departure: string;
  arrTime: string;
  deptTime: string;
  bookTime: string;
  adt: number;
  chl: number;
  enf: number;
  nat: string;
  comp: string;
  hu: string;
  specials: string;
  notice: string;
  shr: number;
  mcflsp: string;
  group: string;
  company: string;
  sales: string;
  flagged?: boolean;
  checkinOnline?: boolean;
  /** Guest asked for their stay to be kept confidential. */
  confidential?: boolean;
  /** Which summary counters this reservation belongs to. */
  counters: string[];
  /** Special services posted against the primary room. */
  services?: RoomService[];
  /** Signature captured on the registration card, when the guest has signed. */
  signatureUrl?: string;
  guests: ReservationSubGuest[];
  /** Rooms held under the same booking group, shown together in the detail panel. */
  groupRooms?: StayRoom[];
};

export const reservationRows: ReservationRow[] = [
{
  id: 'r-140136',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '140136',
  conf: '1077167',
  name: 'BEDFORD',
  pax: 3,
  rate: 'VND2,380,000.00 ++',
  vip: '-',
  room: '9003',
  type: 'PRET',
  typeName: 'Premium Triple',
  booked: 'PRET',
  arrival: '06/03/16',
  departure: '09/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 05:12 PM',
  adt: 3,
  chl: 0,
  enf: 0,
  nat: '-',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0010',
  group: '-',
  company: 'VIDOTOUR-AUDLEY',
  sales: 'S06',
  counters: ['in-house'],
  guests: [
  {
    name: 'BEDFORD',
    arrival: '06/03/16',
    departure: '09/03/16',
    company: 'VIDOTOUR-AUDLEY',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:12 PM'
  },
  {
    name: 'BEDFORD, Adult',
    arrival: '06/03/16',
    departure: '09/03/16',
    company: 'VIDOTOUR-AUDLEY',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:12 PM'
  },
  {
    name: 'BEDFORD, Adult',
    arrival: '06/03/16',
    departure: '09/03/16',
    company: 'VIDOTOUR-AUDLEY',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:12 PM'
  }]

},
{
  id: 'r-141985',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '141985',
  conf: '1078446',
  name: 'SGEN256705',
  pax: 2,
  rate: 'VND2,380,000.00 (LS',
  vip: '-',
  room: '2301',
  type: 'LCSD',
  typeName: 'Luxury Colonial Suite',
  booked: 'PRED',
  arrival: '07/03/16',
  departure: '08/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 05:13 PM',
  adt: 2,
  chl: 0,
  enf: 0,
  nat: '-',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'EXOTISSIMO TRAVEL-TP.HCM',
  sales: 'S06',
  flagged: true,
  counters: ['in-house', 'check-out'],
  guests: [
  {
    name: 'MATHIESEN, HERDIS',
    arrival: '07/03/16',
    departure: '08/03/16',
    company: 'EXOTISSIMO TRAVEL-TP.HCM',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:13 PM'
  },
  {
    name: 'MATHIESEN, POUL ERIK',
    arrival: '07/03/16',
    departure: '08/03/16',
    company: 'EXOTISSIMO TRAVEL-TP.HCM',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:13 PM'
  }]

},
{
  id: 'r-144013',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '144013',
  conf: '1079870',
  name: '02529 H',
  pax: 2,
  rate: 'VND2,150,000.00 (LS',
  vip: '-',
  room: '1005',
  type: 'PRED',
  typeName: 'Premium Double',
  booked: 'DLXD',
  arrival: '08/03/16',
  departure: '11/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 10:28 PM',
  adt: 2,
  chl: 0,
  enf: 0,
  nat: '-',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0010',
  group: '-',
  company: 'DESTINATION ASIA',
  sales: 'S06',
  counters: ['in-house'],
  guests: [
  {
    name: 'DUNNE, RICHARD',
    arrival: '08/03/16',
    departure: '11/03/16',
    company: '-',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  },
  {
    name: 'LIEBANA, JUANA SUSI',
    arrival: '08/03/16',
    departure: '11/03/16',
    company: '-',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  }]

},
{
  id: 'r-144689',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '144689',
  conf: '1080335',
  name: 'SGUK148809',
  pax: 2,
  rate: 'VND2,270,000.00 (LS',
  vip: '-',
  room: '2005',
  type: 'SIGD',
  typeName: 'Signature Double',
  booked: 'PRED',
  arrival: '06/03/16',
  departure: '08/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 10:28 PM',
  adt: 2,
  chl: 0,
  enf: 0,
  nat: '-',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'TRAILS OF INDOCHINA',
  sales: 'S07',
  flagged: true,
  counters: ['in-house', 'due-out'],
  guests: [
  {
    name: 'BOMIER, CLAUDIA ELIZABETH',
    arrival: '06/03/16',
    departure: '08/03/16',
    company: 'TRAILS OF INDOCHINA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  },
  {
    name: 'BOMIER, BRUCE MC CARRON',
    arrival: '06/03/16',
    departure: '08/03/16',
    company: 'TRAILS OF INDOCHINA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  }]

},
{
  id: 'r-148588',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '148588',
  conf: '1082895',
  name: 'ZIMMERHAKL',
  pax: 1,
  rate: 'VND2,060,000.00 (L',
  vip: '-',
  room: '1411',
  type: 'PRED',
  typeName: 'Premium Double',
  booked: 'PRED',
  arrival: '07/03/16',
  departure: '09/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 10:28 PM',
  adt: 1,
  chl: 0,
  enf: 0,
  nat: '-',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'EASIA TRAVEL',
  sales: 'S06',
  counters: ['in-house'],
  guests: []
},
{
  id: 'r-151101',
  sts: 'IH',
  bkSts: 'Definite',
  folio: '151101',
  conf: '1084731',
  name: 'BROOME',
  pax: 1,
  rate: 'VND2,320,000.00 (LS',
  vip: '-',
  room: '1206',
  type: 'DLXT',
  typeName: 'Deluxe Twin',
  booked: 'PRED',
  arrival: '08/03/16',
  departure: '10/03/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 10:28 PM',
  adt: 1,
  chl: 0,
  enf: 0,
  nat: 'GBR',
  comp: 'N',
  hu: 'N',
  specials: 'Late arrival',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'VIDOTOUR-AUDLEY',
  sales: 'S06',
  flagged: true,
  checkinOnline: true,
  counters: ['in-house', 'checkin-online'],
  guests: []
},
{
  id: 'r-152233',
  sts: 'ARR',
  bkSts: 'Definite',
  folio: '152233',
  conf: '1099440',
  name: 'LÊ MINH TRÍ',
  pax: 2,
  rate: 'VND0.00 (NETT)',
  vip: '-',
  room: '1108',
  type: 'DLXT',
  typeName: 'Deluxe Twin',
  booked: 'DLXT',
  arrival: '03/07/16',
  departure: '04/07/16',
  arrTime: '13:00',
  deptTime: '11:00',
  bookTime: '08/13/26, 10:28 PM',
  adt: 2,
  chl: 1,
  enf: 0,
  nat: 'VNM',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: 'Online check-in',
  shr: 0,
  mcflsp: '0000',
  group: 'GRP-204',
  company: 'SMILE',
  sales: 'S06',
  checkinOnline: true,
  counters: ['arriving-today', 'checkin-online'],
  signatureUrl: "/9c027d4c-cbc8-4252-aa27-37a518d02959.jpg",
  services: [
  { id: 'svc-204-1', name: 'Airport pickup (SGN)', date: '03/07/16 12:10', qty: 1, amount: 450000, consumed: true },
  { id: 'svc-204-2', name: 'Extra breakfast', date: '04/07/16 07:00', qty: 2, amount: 320000, consumed: false },
  { id: 'svc-204-3', name: 'Baby cot', date: '03/07/16 14:00', qty: 1, amount: 150000, consumed: true }],

  guests: [
  {
    name: 'tri minh',
    arrival: '03/07/16',
    departure: '04/07/16',
    company: 'SMILE',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  },
  {
    name: 'LÊ MINH TRÍ',
    arrival: '03/07/16',
    departure: '04/07/16',
    company: 'SMILE',
    bkSts: 'Definite',
    bookTime: '08/13/26, 10:28 PM'
  }],

  groupRooms: [
  {
    id: 'grp-204-202',
    roomNo: '202',
    typeCode: 'RT2B',
    typeName: 'Retreat 2BR',
    status: 'Booked',
    arrival: '03/07/16 13:00',
    departure: '05/07/16 15:00',
    nights: 2,
    adults: 4,
    children: 1,
    roomCharge: 1317647,
    rateCode: 'RT2B-PROMO',
    services: [
    { id: 'svc-202-1', name: 'Late check-out (15:00)', date: '05/07/16 12:00', qty: 1, amount: 600000, consumed: false },
    { id: 'svc-202-2', name: 'Laundry', date: '04/07/16 09:20', qty: 3, amount: 240000, consumed: true }],

    guests: []
  },
  {
    id: 'grp-204-305',
    roomNo: '305',
    typeCode: 'DLXD',
    typeName: 'Deluxe Double',
    status: 'Booked',
    arrival: '04/07/16 14:00',
    departure: '06/07/16 12:00',
    nights: 2,
    adults: 2,
    children: 0,
    roomCharge: 1882353,
    rateCode: 'DLXD-BAR',
    services: [],
    guests: [guestProfileFor('PHAM, QUOC ANH', 'VNM')]
  }]

},
{
  id: 'r-152401',
  sts: 'DO',
  bkSts: 'Definite',
  folio: '152401',
  conf: '1099871',
  name: 'HANSEN, KIRSTEN',
  pax: 2,
  rate: 'VND1,980,000.00 (LS',
  vip: 'V1',
  room: '0708',
  type: 'PRED',
  typeName: 'Premium Double',
  booked: 'PRED',
  arrival: '02/07/16',
  departure: '03/07/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 05:13 PM',
  adt: 2,
  chl: 0,
  enf: 0,
  nat: 'DNK',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: 'VIP amenities',
  shr: 0,
  mcflsp: '0010',
  group: 'GRP-118',
  company: 'EXOTISSIMO TRAVEL-TP.HCM',
  sales: 'S07',
  counters: ['due-out', 'check-out'],
  guests: [
  {
    name: 'HANSEN, KIRSTEN',
    arrival: '02/07/16',
    departure: '03/07/16',
    company: 'EXOTISSIMO TRAVEL-TP.HCM',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:13 PM'
  },
  {
    name: 'HANSEN, LARS',
    arrival: '02/07/16',
    departure: '03/07/16',
    company: 'EXOTISSIMO TRAVEL-TP.HCM',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:13 PM'
  }],

  groupRooms: [
  {
    id: 'grp-118-0710',
    roomNo: '0710',
    typeCode: 'PRED',
    typeName: 'Premium Double',
    status: 'Due Out',
    arrival: '02/07/16 14:00',
    departure: '04/07/16 12:00',
    nights: 2,
    adults: 2,
    children: 0,
    roomCharge: 3960000,
    rateCode: 'PRED-LS',
    services: [
    { id: 'svc-0710-1', name: 'Minibar', date: '02/07/16 21:40', qty: 4, amount: 380000, consumed: true }],

    guests: []
  }]

},
{
  id: 'r-152510',
  sts: 'CI',
  bkSts: 'Definite',
  folio: '152510',
  conf: '1100233',
  name: 'NGUYEN, THU HA',
  pax: 1,
  rate: 'VND1,750,000.00 (LS',
  vip: '-',
  room: '0902',
  type: 'DLXD',
  typeName: 'Deluxe Double',
  booked: 'DLXD',
  arrival: '03/07/16',
  departure: '05/07/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 05:12 PM',
  adt: 1,
  chl: 0,
  enf: 0,
  nat: 'VNM',
  comp: 'N',
  hu: 'N',
  specials: 'High floor',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'DESTINATION ASIA',
  sales: 'S06',
  counters: ['arriving-today', 'check-in'],
  guests: [
  {
    name: 'NGUYEN, THU HA',
    arrival: '03/07/16',
    departure: '05/07/16',
    company: 'DESTINATION ASIA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 05:12 PM'
  }]

},
{
  id: 'r-152622',
  sts: 'CXL',
  bkSts: 'Cancelled',
  folio: '152622',
  conf: '1100587',
  name: 'WALKER, JAMES',
  pax: 2,
  rate: 'VND2,120,000.00 (LS',
  vip: '-',
  room: '1503',
  type: 'PRET',
  typeName: 'Premium Triple',
  booked: 'PRET',
  arrival: '04/07/16',
  departure: '06/07/16',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 05:13 PM',
  adt: 2,
  chl: 0,
  enf: 0,
  nat: 'AUS',
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: 'Cancelled by agent',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  company: 'EASIA TRAVEL',
  sales: 'S07',
  counters: ['cancel'],
  guests: []
}];


/** Shared column values so the extra demo rows stay readable. */
const demoDefaults = {
  bkSts: 'Definite',
  vip: '-',
  arrTime: '14:00',
  deptTime: '12:00',
  bookTime: '08/13/26, 09:05 AM',
  chl: 0,
  enf: 0,
  comp: 'N',
  hu: 'N',
  specials: '-',
  notice: '-',
  shr: 0,
  mcflsp: '0000',
  group: '-',
  sales: 'S06',
  guests: [] as ReservationSubGuest[]
};

const demoRows: ReservationRow[] = [
{
  ...demoDefaults,
  id: 'r-152701',
  sts: 'IH',
  folio: '152701',
  conf: '1101044',
  name: 'OKONKWO, ADA',
  pax: 2,
  rate: 'VND2,410,000.00 (LS',
  room: '1802',
  type: 'SIGD',
  typeName: 'Signature Double',
  booked: 'SIGD',
  arrival: '01/07/16',
  departure: '05/07/16',
  adt: 2,
  nat: 'NGA',
  company: 'DESTINATION ASIA',
  counters: ['in-house'],
  services: [
  { id: 'svc-1802-1', name: 'Spa package', date: '02/07/16 16:00', qty: 2, amount: 1200000, consumed: true },
  { id: 'svc-1802-2', name: 'Minibar', date: '03/07/16 22:10', qty: 3, amount: 285000, consumed: true }],

  guests: [
  {
    name: 'OKONKWO, ADA',
    arrival: '01/07/16',
    departure: '05/07/16',
    company: 'DESTINATION ASIA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  },
  {
    name: 'OKONKWO, CHIKE',
    arrival: '01/07/16',
    departure: '05/07/16',
    company: 'DESTINATION ASIA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-152744',
  sts: 'IH',
  folio: '152744',
  conf: '1101190',
  name: 'TANAKA, YUKI',
  pax: 1,
  rate: 'VND1,890,000.00 (LS',
  room: '1104',
  type: 'DLXD',
  typeName: 'Deluxe Double',
  booked: 'DLXD',
  arrival: '30/06/16',
  departure: '04/07/16',
  adt: 1,
  nat: 'JPN',
  specials: 'Quiet floor',
  company: 'EASIA TRAVEL',
  sales: 'S07',
  counters: ['in-house', 'due-out'],
  flagged: true,
  guests: [
  {
    name: 'TANAKA, YUKI',
    arrival: '30/06/16',
    departure: '04/07/16',
    company: 'EASIA TRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-152802',
  sts: 'ARR',
  folio: '152802',
  conf: '1101377',
  name: 'GRP-311 / VIETRAVEL',
  pax: 6,
  rate: 'VND2,050,000.00 (GRP',
  room: '0501',
  type: 'PRED',
  typeName: 'Premium Double',
  booked: 'PRED',
  arrival: '03/07/16',
  departure: '06/07/16',
  arrTime: '13:30',
  adt: 2,
  nat: 'VNM',
  group: 'GRP-311',
  company: 'VIETRAVEL',
  counters: ['arriving-today'],
  guests: [
  {
    name: 'DO, MINH KHOA',
    arrival: '03/07/16',
    departure: '06/07/16',
    company: 'VIETRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  },
  {
    name: 'DO, THANH MAI',
    arrival: '03/07/16',
    departure: '06/07/16',
    company: 'VIETRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }],

  groupRooms: [
  {
    id: 'grp-311-0502',
    roomNo: '0502',
    typeCode: 'PRED',
    typeName: 'Premium Double',
    status: 'Booked',
    arrival: '03/07/16 13:30',
    departure: '06/07/16 12:00',
    nights: 3,
    adults: 2,
    children: 0,
    roomCharge: 6150000,
    rateCode: 'PRED-GRP',
    services: [
    { id: 'svc-0502-1', name: 'Group dinner', date: '03/07/16 19:00', qty: 2, amount: 900000, consumed: false }],

    guests: []
  },
  {
    id: 'grp-311-0503',
    roomNo: '0503',
    typeCode: 'DLXT',
    typeName: 'Deluxe Twin',
    status: 'Booked',
    arrival: '04/07/16 13:30',
    departure: '06/07/16 12:00',
    nights: 2,
    adults: 2,
    children: 0,
    roomCharge: 4600000,
    rateCode: 'DLXT-GRP',
    services: [],
    guests: [guestProfileFor('NGUYEN, THU HA', 'VNM')]
  }]

},
{
  ...demoDefaults,
  id: 'r-152855',
  sts: 'ARR',
  folio: '152855',
  conf: '1101482',
  name: 'MARTINEZ, LUCIA',
  pax: 2,
  rate: 'VND2,240,000.00 (LS',
  room: '1305',
  type: 'DLXT',
  typeName: 'Deluxe Twin',
  booked: 'DLXT',
  arrival: '03/07/16',
  departure: '07/07/16',
  adt: 2,
  nat: 'ESP',
  notice: 'Online check-in',
  company: 'TRAILS OF INDOCHINA',
  checkinOnline: true,
  counters: ['arriving-today', 'checkin-online'],
  services: [
  { id: 'svc-1305-1', name: 'Airport pickup (SGN)', date: '03/07/16 11:30', qty: 1, amount: 450000, consumed: false }],

  guests: [
  {
    name: 'MARTINEZ, LUCIA',
    arrival: '03/07/16',
    departure: '07/07/16',
    company: 'TRAILS OF INDOCHINA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  },
  {
    name: 'MARTINEZ, PABLO',
    arrival: '03/07/16',
    departure: '07/07/16',
    company: 'TRAILS OF INDOCHINA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-152908',
  sts: 'CI',
  folio: '152908',
  conf: '1101596',
  name: 'SCHMIDT, ANNA',
  pax: 1,
  rate: 'VND2,150,000.00 (LS',
  room: '0806',
  type: 'PRED',
  typeName: 'Premium Double',
  booked: 'PRED',
  arrival: '03/07/16',
  departure: '06/07/16',
  adt: 1,
  nat: 'DEU',
  company: 'EXOTISSIMO TRAVEL-TP.HCM',
  counters: ['arriving-today', 'check-in'],
  services: [
  { id: 'svc-0806-1', name: 'Extra breakfast', date: '04/07/16 07:15', qty: 1, amount: 160000, consumed: true }],

  guests: [
  {
    name: 'SCHMIDT, ANNA',
    arrival: '03/07/16',
    departure: '06/07/16',
    company: 'EXOTISSIMO TRAVEL-TP.HCM',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-152977',
  sts: 'DO',
  folio: '152977',
  conf: '1101733',
  name: 'GRP-402 / AUDLEY',
  pax: 4,
  rate: 'VND2,300,000.00 (GRP',
  room: '1601',
  type: 'LCSD',
  typeName: 'Luxury Colonial Suite',
  booked: 'LCSD',
  arrival: '01/07/16',
  departure: '03/07/16',
  adt: 2,
  nat: 'GBR',
  vip: 'V2',
  group: 'GRP-402',
  company: 'VIDOTOUR-AUDLEY',
  sales: 'S07',
  counters: ['due-out', 'check-out'],
  services: [
  { id: 'svc-1601-1', name: 'Butler service', date: '01/07/16 15:00', qty: 2, amount: 1500000, consumed: true }],

  guests: [
  {
    name: 'BROOME, ALICE',
    arrival: '01/07/16',
    departure: '03/07/16',
    company: 'VIDOTOUR-AUDLEY',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }],

  groupRooms: [
  {
    id: 'grp-402-1602',
    roomNo: '1602',
    typeCode: 'LCSD',
    typeName: 'Luxury Colonial Suite',
    status: 'Due Out',
    arrival: '01/07/16 14:00',
    departure: '03/07/16 12:00',
    nights: 2,
    adults: 2,
    children: 0,
    roomCharge: 4600000,
    rateCode: 'LCSD-VIP',
    services: [
    { id: 'svc-1602-1', name: 'Laundry', date: '02/07/16 08:40', qty: 5, amount: 420000, consumed: true }],

    guests: []
  }]

},
{
  ...demoDefaults,
  id: 'r-153044',
  sts: 'DO',
  folio: '153044',
  conf: '1101871',
  name: 'KOWALSKI, PIOTR',
  pax: 2,
  rate: 'VND1,960,000.00 (LS',
  room: '0703',
  type: 'DLXD',
  typeName: 'Deluxe Double',
  booked: 'DLXD',
  arrival: '02/07/16',
  departure: '03/07/16',
  adt: 2,
  nat: 'POL',
  company: 'EASIA TRAVEL',
  counters: ['due-out'],
  guests: [
  {
    name: 'KOWALSKI, PIOTR',
    arrival: '02/07/16',
    departure: '03/07/16',
    company: 'EASIA TRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-153102',
  sts: 'CXL',
  bkSts: 'Cancelled',
  folio: '153102',
  conf: '1102006',
  name: 'LARSEN, METTE',
  pax: 2,
  rate: 'VND2,080,000.00 (LS',
  room: '1409',
  type: 'PRET',
  typeName: 'Premium Triple',
  booked: 'PRET',
  arrival: '05/07/16',
  departure: '08/07/16',
  adt: 2,
  nat: 'DNK',
  notice: 'No-show, charged 1 night',
  company: 'EXOTISSIMO TRAVEL-TP.HCM',
  counters: ['cancel'],
  guests: []
},
{
  ...demoDefaults,
  id: 'r-153180',
  sts: 'IH',
  folio: '153180',
  conf: '1102155',
  name: 'ALMEIDA, RAFAEL',
  pax: 1,
  rate: 'VND2,290,000.00 (LS',
  room: '2102',
  type: 'SIGD',
  typeName: 'Signature Double',
  booked: 'SIGD',
  arrival: '02/07/16',
  departure: '06/07/16',
  adt: 1,
  nat: 'BRA',
  checkinOnline: true,
  company: 'DESTINATION ASIA',
  counters: ['in-house', 'checkin-online'],
  guests: [
  {
    name: 'ALMEIDA, RAFAEL',
    arrival: '02/07/16',
    departure: '06/07/16',
    company: 'DESTINATION ASIA',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

},
{
  ...demoDefaults,
  id: 'r-153241',
  sts: 'IH',
  folio: '153241',
  conf: '1102288',
  name: 'PARK, JI-HOON',
  pax: 3,
  rate: 'VND2,520,000.00 (LS',
  room: '1903',
  type: 'PRET',
  typeName: 'Premium Triple',
  booked: 'PRET',
  arrival: '01/07/16',
  departure: '04/07/16',
  adt: 2,
  chl: 1,
  nat: 'KOR',
  company: 'EASIA TRAVEL',
  counters: ['in-house', 'check-out'],
  services: [
  { id: 'svc-1903-1', name: 'Baby cot', date: '01/07/16 15:30', qty: 1, amount: 150000, consumed: true },
  { id: 'svc-1903-2', name: 'Late check-out (15:00)', date: '04/07/16 12:00', qty: 1, amount: 600000, consumed: false }],

  guests: [
  {
    name: 'PARK, JI-HOON',
    arrival: '01/07/16',
    departure: '04/07/16',
    company: 'EASIA TRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  },
  {
    name: 'PARK, SO-YEON',
    arrival: '01/07/16',
    departure: '04/07/16',
    company: 'EASIA TRAVEL',
    bkSts: 'Definite',
    bookTime: '08/13/26, 09:05 AM'
  }]

}];


reservationRows.push(...demoRows);

export type SummaryStat = {
  key: string;
  label: string;
  value: number;
  icon: string;
  tone: string;
};

function countFor(key: string) {
  return reservationRows.filter((row) => row.counters.includes(key)).length;
}

/** Checkin Online first, Total Results last, per front-office triage order. */
export const reservationSummary: SummaryStat[] = [
{ key: 'checkin-online', label: 'Checkin Online', value: countFor('checkin-online'), icon: 'smartphone', tone: 'text-brand' },
{ key: 'arriving-today', label: 'Arriving Today', value: countFor('arriving-today'), icon: 'arriving', tone: 'text-teal-700' },
{ key: 'due-out', label: 'Due Out', value: countFor('due-out'), icon: 'dueOut', tone: 'text-[#d6407e]' },
{ key: 'in-house', label: 'In House', value: countFor('in-house'), icon: 'inHouse', tone: 'text-brand-700' },
{ key: 'check-in', label: 'Check-In', value: countFor('check-in'), icon: 'checkIn', tone: 'text-emerald-600' },
{ key: 'check-out', label: 'Check-Out on Date', value: countFor('check-out'), icon: 'checkOut', tone: 'text-sky-600' },
{ key: 'cancel', label: 'Cancel / No-Show', value: countFor('cancel'), icon: 'cancel', tone: 'text-ink-muted' },
{ key: 'total', label: 'Total Results', value: reservationRows.length, icon: 'total', tone: 'text-ink' }];


export type DetailGuest = StayRoomGuest & {
  /** Empty capture slots offered next to the photos already on file. */
  photoSlots: number;
};

export type FooterState =
'arriving-today' |
'checkin-online' |
'in-house' |
'check-in' |
'check-out' |
'due-out' |
'cancel';

export type BookingDetail = {
  confirm: string;
  reference: string;
  status: string;
  roomNo: string;
  isGroup: boolean;
  groupCode: string;
  checkinOnline: boolean;
  booker: {name: string;phone: string;company: string;note: string;};
  registrationCard: {signed: boolean;label: string;signatureUrl?: string;signedBy?: string;signedAt?: string;};
  stay: {sameDates: boolean;};
  rooms: StayRoom[];
  identification: DetailGuest[];
  rate: {rateCodes: {code: string;rooms: string[];}[];breakdownAmount: string;};
  totals: {
    rooms: number;
    guests: number;
    roomTotal: number;
    serviceTotal: number;
    total: number;
    folioBalance: number;
    consumedServices: number;
  };
  payment: {label: string;value: boolean;}[];
  paymentInfo?: {
    method: string;
    externalId?: string;
    currency: string;
    exchangeRate: string;
    discountType: 'percent' | 'amount';
    discount: string;
    discountAmount?: number;
  };
  seller: {marketBusiness: string;marketChannel: string;subSegment: string;};
  footerState: FooterState;
  /** Guest asked for their stay to be kept confidential. */
  confidential?: boolean;
  /** Guests celebrating a birthday on the hotel date. */
  birthdayGuestIds?: string[];
};

/** Sample data: mark a few bookings as confidential stays. */
reservationRows.forEach((row, index) => {
  if (index % 5 === 2) row.confidential = true;
});

/** The most operationally relevant counter decides the available footer actions. */
const footerPriority: FooterState[] = [
'cancel',
'check-in',
'in-house',
'due-out',
'check-out',
'checkin-online',
'arriving-today'];


function footerStateOf(row: ReservationRow): FooterState {
  return footerPriority.find((state) => row.counters.includes(state)) ?? 'arriving-today';
}

const statusByCode: Record<ReservationRow['sts'], StayRoom['status']> = {
  IH: 'In House',
  ARR: 'Booked',
  CI: 'In House',
  DO: 'Due Out',
  CXL: 'Cancelled'
};

export function formatVnd(amount: number) {
  return `${amount.toLocaleString('en-US')} VND`;
}

/** Parses the dd/mm/yy strings used across the reservation list. */
function parseDate(value: string) {
  const [day, month, year] = value.split('/').map((part) => Number(part));
  return new Date(2000 + year, month - 1, day);
}

function nightsBetween(arrival: string, departure: string) {
  const diff = parseDate(departure).getTime() - parseDate(arrival).getTime();
  return Math.max(1, Math.round(diff / 86400000));
}

function parseAmount(rate: string) {
  const digits = rate.replace(/[^\d.]/g, '').split('.')[0];
  return Number(digits || 0);
}

/** The detail record shown in the booking panel, keyed off the selected room row. */
export function buildBookingDetail(row: ReservationRow): BookingDetail {
  const primaryGuests: StayRoomGuest[] = row.guests.map((guest) => guestProfileFor(guest.name, row.nat));

  const primaryNights = nightsBetween(row.arrival, row.departure);
  const primaryRoom: StayRoom = {
    id: `${row.id}-primary`,
    roomNo: row.room,
    typeCode: row.type,
    typeName: row.typeName,
    status: statusByCode[row.sts],
    arrival: `${row.arrival} ${row.arrTime}`,
    departure: `${row.departure} ${row.deptTime}`,
    nights: primaryNights,
    adults: row.adt,
    children: row.chl,
    roomCharge: parseAmount(row.rate) * primaryNights,
    rateCode: `${row.type}-${row.sales}`,
    services: row.services ?? [],
    guests: primaryGuests
  };

  const rooms = [primaryRoom, ...(row.groupRooms ?? [])];
  const identification: DetailGuest[] = (
  primaryGuests.length > 0 ? primaryGuests : [guestProfileFor(row.name, row.nat)]).
  map((guest) => ({ ...guest, photoSlots: Math.max(1, 2 - guest.photos.length) }));

  const allServices = rooms.flatMap((stayRoom) => stayRoom.services);
  const roomTotal = rooms.reduce((total, stayRoom) => total + stayRoom.roomCharge, 0);
  const serviceTotal = allServices.reduce((total, service) => total + service.amount, 0);
  const consumedServiceTotal = allServices.
  filter((service) => service.consumed).
  reduce((total, service) => total + service.amount, 0);
  const sameDates = rooms.every(
    (stayRoom) => stayRoom.arrival === rooms[0].arrival && stayRoom.departure === rooms[0].departure
  );

  return {
    confirm: row.conf,
    reference: `#${row.folio}`,
    status: row.bkSts === 'Cancelled' ? 'Cancelled' : 'Tentative',
    roomNo: row.room,
    isGroup: row.group !== '-',
    groupCode: row.group,
    checkinOnline: Boolean(row.checkinOnline),
    confidential: Boolean(row.confidential),
    booker: {
      name: identification[0].displayName,
      phone: identification[0].phone === '—' ? 'No phone number' : identification[0].phone,
      company: row.company,
      note: row.notice === '-' ? 'No special note from the booker.' : row.notice
    },
    registrationCard: row.signatureUrl ?
    {
      signed: true,
      label: 'Signed by guest',
      signatureUrl: row.signatureUrl,
      signedBy: identification[0].displayName,
      signedAt: `${row.arrival} ${row.arrTime}`
    } :
    { signed: false, label: 'Not signed yet' },
    stay: { sameDates },
    rooms,
    identification,
    rate: {
      rateCodes: rooms.reduce<{code: string;rooms: string[];}[]>((codes, stayRoom) => {
        const existing = codes.find((entry) => entry.code === stayRoom.rateCode);
        if (existing) existing.rooms.push(stayRoom.roomNo);else
        codes.push({ code: stayRoom.rateCode, rooms: [stayRoom.roomNo] });
        return codes;
      }, []),
      breakdownAmount: formatVnd(roomTotal)
    },
    totals: {
      rooms: rooms.length,
      guests: rooms.reduce((total, stayRoom) => total + stayRoom.guests.length, 0),
      roomTotal,
      serviceTotal,
      total: roomTotal + serviceTotal,
      folioBalance: roomTotal + consumedServiceTotal,
      consumedServices: allServices.filter((service) => service.consumed).length
    },
    payment: [
    { label: 'No Post', value: false },
    { label: 'NETT Rate', value: true },
    { label: "Don't Print Rate", value: false },
    { label: 'Rate Override', value: false },
    { label: 'Update ExRate at C/I', value: true }],
    paymentInfo: {
      method: 'Credit Card',
      currency: 'VND',
      exchangeRate: '1',
      discountType: 'percent',
      discount: '0',
      discountAmount: 0
    },

    footerState: footerStateOf(row),
    seller: {
      marketBusiness: 'Assign booking',
      marketChannel: 'Chatbox Online',
      subSegment: 'Crew'
    }
  };
}