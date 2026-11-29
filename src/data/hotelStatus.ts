export type HotelLocationGroup = {building: string;floors: string[];};

/** Buildings / decks and their floors, used by the "All Hotels" selector. */
export const hotelLocations: HotelLocationGroup[] = [
{ building: 'Main Building', floors: ['Floor 3', 'Floor 4', 'Floor 5', 'Floor 6', 'Floor 8', 'Floor 10', 'Floor 12'] },
{ building: 'Riverside Wing', floors: ['Floor 1', 'Floor 2', 'Floor 3'] },
{ building: 'AVO Cruise', floors: ['Deck A', 'Deck B', 'Deck C'] }];


/* ---------- Sample detail rows for the drill-down drawers ---------- */

const guestNames = ['tri minh', 'Adult tri minh', 'Child tri minh', 'Adult AGODA B2C', 'Child AGODA B2C', 'Nguyen Lan', 'Tran Bao', 'Le Hoang', 'Pham Quynh', 'Do Khanh'];
const companies = ['Vinafco shipping Company', 'SMILE', 'AGODA B2C', 'Booking.com', 'Saigontourist', ''];
const roomTypes = ['PRET', 'DLXT', 'PRED', 'DLXD', 'EXS'];
const groups = ['', '', 'GRP-TOUR-218', '', 'GRP-MICE-305'];

export type MovementGuestRow = {
  seq: number;
  folio: string;
  name: string;
  vip: string;
  room: string;
  roomType: string;
  arrival: string;
  depart: string;
  guests: number;
  group: string;
  company: string;
};

export function movementGuests(label: string, count: number): MovementGuestRow[] {
  const seed = label.length * 7;
  return Array.from({ length: count }, (_, index) => {
    const n = seed + index;
    return {
      seq: index + 1,
      folio: String(172800 + n * 37 % 600),
      name: guestNames[n % guestNames.length],
      vip: n % 9 === 0 ? 'V1' : '',
      room: String([10, 6, 5, 3, 8][n % 5] * 100 + 1 + n % 12).padStart(4, '0'),
      roomType: roomTypes[n % roomTypes.length],
      arrival: '03/07/2016',
      depart: n % 4 === 0 ? '05/07/2016' : '03/07/2016',
      guests: 1 + n % 5,
      group: groups[n % groups.length],
      company: companies[n % companies.length]
    };
  });
}

export type HkRoomRow = {
  room: string;
  type: string;
  status: string;
  lastDpt: string;
  nextArr: string;
  discrepancy: string;
  os: boolean;
  building: string;
  view: string;
  attribute: string;
  exposure: string;
  notes: string;
};

const hkCodes: Record<string, string[]> = {
  'Inspected Rooms': ['OI'],
  'Clear Rooms': ['OC'],
  'Dirty Rooms': ['OD'],
  'Out Of Service': ['OOS'],
  'Discrepancy Skip': ['OD', 'OC'],
  'Discrepancy Sleep': ['VD', 'VC']
};

export function hkRooms(label: string, count: number): HkRoomRow[] {
  const codes = hkCodes[label] ?? ['VC'];
  const discrepancyOnly = label.startsWith('Discrepancy');
  return Array.from({ length: count }, (_, index) => {
    const floor = [3, 4, 5, 6, 8, 10][index % 6];
    const day = String(1 + index * 3 % 27).padStart(2, '0');
    return {
      room: `${floor}${String(1 + Math.floor(index / 6)).padStart(3, '0')}`,
      type: roomTypes[index % roomTypes.length],
      status: codes[index % codes.length],
      lastDpt: `${day}/03/2016`,
      nextArr: `${String(Math.min(28, Number(day) + 6)).padStart(2, '0')}/03/2016`,
      discrepancy: discrepancyOnly ? label.endsWith('Skip') ? 'Skip' : 'Sleep' : index % 5 === 0 ? 'Sleep' : '',
      os: index % 7 === 0,
      building: index % 4 === 3 ? 'Riverside Wing' : 'Main Building',
      view: index % 3 === 0 ? 'River' : index % 3 === 1 ? 'City' : '',
      attribute: index % 5 === 1 ? 'Connecting' : '',
      exposure: index % 2 ? 'East' : 'West',
      notes: index % 6 === 2 ? 'Guest requested late cleaning' : ''
    };
  });
}

/* ---------- Figures — exactly as in the source Hotel Status screen ---------- */

export type SummaryKey = 'hotel' | 'ooiPhu' | 'available' | 'ooo' | 'saleable';
export type SummaryRow = {key: SummaryKey;label: string;qty: string;};

/** Room Summary · Quantity */
export const roomSummary: SummaryRow[] = [
{ key: 'hotel', label: 'Hotel Rooms', qty: '174' },
{ key: 'ooiPhu', label: 'OOI/PHU', qty: '0 / 0' },
{ key: 'available', label: 'Available Rooms', qty: '174' },
{ key: 'ooo', label: 'Out Of Order', qty: '0' },
{ key: 'saleable', label: 'Saleable Rooms', qty: '174' }];


export type MovementRow = {label: string;rooms: number;pax: number;};

/** Movement · Rooms (clickable) · Pax */
export const movementRows: MovementRow[] = [
{ label: 'Departure Expected', rooms: 5, pax: 59 },
{ label: 'Departure Actual', rooms: 11, pax: 12 },
{ label: 'Arrivals Expected', rooms: 116, pax: 139 },
{ label: 'Pre-Assigned Rooms', rooms: 94, pax: 123 },
{ label: 'Arrivals Actual', rooms: 29, pax: 48 },
{ label: 'Current Occupied', rooms: 24, pax: 34 },
{ label: 'Stay Over', rooms: 0, pax: 0 },
{ label: 'Extended Stays', rooms: 3, pax: 3 },
{ label: 'Early Departures', rooms: 8, pax: 25 },
{ label: 'Day Rooms', rooms: 4, pax: 41 },
{ label: 'Same Day Reservations', rooms: 0, pax: 0 },
{ label: 'Walk Ins', rooms: 0, pax: 0 }];


export type HkRow = {label: string;occupied: number;vacant?: number;clickable: boolean;};

/** House Keeping · Occupied (clickable) · Vacant */
export const housekeepingRows: HkRow[] = [
{ label: 'Inspected Rooms', occupied: 4, vacant: 1, clickable: true },
{ label: 'Clear Rooms', occupied: 26, vacant: 7, clickable: true },
{ label: 'Dirty Rooms', occupied: 115, vacant: 11, clickable: true },
{ label: 'Out Of Service', occupied: 5, clickable: false }];


/** Discrepancy Skip · Discrepancy Sleep (both clickable) */
export const discrepancies = [
{ label: 'Discrepancy Skip', value: 3 },
{ label: 'Discrepancy Sleep', value: 138 }];


export type ProjectionKey = 'individuals' | 'groups' | 'occNoCompHu' | 'comp' | 'occNoHu' | 'houseUse' | 'totalOcc' | 'available';
export type ProjectionRow = {key: ProjectionKey;label: string;rooms: number;pax?: number;occupancy?: string;};

/** End Of Day Projection · Rooms · Pax · Occupancy */
export const endOfDay: ProjectionRow[] = [
{ key: 'individuals', label: 'Individuals', rooms: 149, pax: 178 },
{ key: 'groups', label: 'Groups', rooms: 0, pax: 0 },
{ key: 'occNoCompHu', label: 'Occ (W/O Comp, HU)', rooms: 149, pax: 178, occupancy: '85.6%' },
{ key: 'comp', label: 'Comp', rooms: 6, pax: 10, occupancy: '-' },
{ key: 'occNoHu', label: 'Occ (W/O HU)', rooms: 155, pax: 188, occupancy: '89.1%' },
{ key: 'houseUse', label: 'House Use', rooms: 0, pax: 0 },
{ key: 'totalOcc', label: 'Total Occ', rooms: 155, pax: 188, occupancy: '89.1%' },
{ key: 'available', label: 'Available Tonight', rooms: 19 }];


export type ForecastKey = 'revenue' | 'adr' | 'revpar';

/** Forecast · Quantity */
export const forecastRows: {key: ForecastKey;label: string;value: string;}[] = [
{ key: 'revenue', label: 'Forecast Rm Rev. (Definite + Tentative)', value: '44.661.449' },
{ key: 'adr', label: 'Average Room Rate (Inc Comp, Exc HU)', value: '288.138' },
{ key: 'revpar', label: 'Room Rev PAR', value: '256.675' }];


/* ---------- Chart series (sample trend data around today's real figures) ---------- */

export type MovementPoint = {time: string;arrRooms: number;arrPax: number;depRooms: number;depPax: number;};

/** Cumulative arrivals / departures through the day — ends on Arrivals Actual 29/48 and Departure Actual 11/12. */
export const movementTrend: MovementPoint[] = [
{ time: '06:00', arrRooms: 0, arrPax: 0, depRooms: 1, depPax: 1 },
{ time: '08:00', arrRooms: 2, arrPax: 3, depRooms: 3, depPax: 3 },
{ time: '10:00', arrRooms: 5, arrPax: 8, depRooms: 6, depPax: 7 },
{ time: '12:00', arrRooms: 11, arrPax: 18, depRooms: 9, depPax: 10 },
{ time: '14:00', arrRooms: 19, arrPax: 32, depRooms: 10, depPax: 11 },
{ time: '16:00', arrRooms: 25, arrPax: 41, depRooms: 11, depPax: 12 },
{ time: '18:00', arrRooms: 29, arrPax: 48, depRooms: 11, depPax: 12 }];


/** Movement progress — actual vs expected, as in the original screen. */
export const movementProgress = [
{ label: 'Pre-Assigned Rooms', value: 94, of: 116, ofLabel: 'Arrivals Expected', tone: 'bg-brand' },
{ label: 'Arrivals Actual', value: 29, of: 116, ofLabel: 'Arrivals Expected', tone: 'bg-teal-500' },
{ label: 'Departure Actual', value: 11, of: 16, ofLabel: 'Departures today', tone: 'bg-[#f472a2]' }];


export type ForecastPoint = {day: string;revenue: number;occupancy: number;};

/** Next 7 days — today is the real 44.661.449 / 89.1%. Revenue in millions VND. */
export const forecastSeries: ForecastPoint[] = [
{ day: 'Today', revenue: 44.66, occupancy: 89.1 },
{ day: '+1', revenue: 41.2, occupancy: 84.5 },
{ day: '+2', revenue: 38.9, occupancy: 79.3 },
{ day: '+3', revenue: 43.5, occupancy: 86.8 },
{ day: '+4', revenue: 47.8, occupancy: 92.0 },
{ day: '+5', revenue: 49.1, occupancy: 93.7 },
{ day: '+6', revenue: 42.3, occupancy: 85.1 }];


/** Room Breakdown bars — derived from Room Summary + End Of Day. */
export const roomBreakdown = [
{ label: 'Saleable Rooms', value: 174, pct: 100 },
{ label: 'Occupied Rooms', value: 155, pct: 89.1 },
{ label: 'Available Tonight', value: 19, pct: 10.9 },
{ label: 'Out Of Order', value: 0, pct: 0 }];


/** Derived for the occupancy ring: Total Occ vs Available Tonight out of Hotel Rooms. */
export const occupancySnapshot = { hotelRooms: 174, totalOcc: 155, availableTonight: 19, pct: '89.1%' };