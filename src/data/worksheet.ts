export type HkState = 'Dirty' | 'Clean' | 'Inspected' | 'TouchUp';

export type RoomOccupancy =
'In House' |
'Occupied' |
'Expected Arrival' |
'Expected Departure' |
'Vacant' |
'Out of Order' |
'Out of Inventory' |
'Out of Service';

/** Every button on the status keypad. */
export type RoomStatusAction =
'Inspected' |
'Clean' |
'Dirty' |
'TouchUp' |
'Cancel Inspected' |
'Vacant' |
'Occupied' |
'OOO' |
'OOI' |
'OOS';

/** Rooms where Housekeeping and Front Office disagree on the physical state. */
export type RoomDiscrepancy = 'Sleep' | 'Keep';

/** Where the room sits in the guest journey today. */
export type GuestStatus = 'Arrived' | 'Arrivals' | 'Departed' | 'Arrivals Departed' | 'DayUse' | 'No Guest';

export type WorksheetGuest = {
  id: string;
  title: 'Mr' | 'Ms' | 'Mrs';
  name: string;
  gender: 'M' | 'F';
  country: string;
  arrival: string;
  departure: string;
  birthdayToday?: boolean;
  vip?: boolean;
  email?: boolean;
};

export type BillLine = {
  item: string;
  unit: string;
  quantity: number;
  price: number;
  amount: number;
};

export type PostedBill = {
  id: string;
  billNo: string;
  date: string;
  time: string;
  category: string;
  payment: string;
  note?: string;
  by: string;
  lines: BillLine[];
  subtotal: number;
  service: number;
  tax: number;
  total: number;
  status: 'Posted' | 'Void';
};

export type HkLogEntry = {
  id: string;
  date: string;
  time: string;
  category: string;
  item: string;
  quantity: number;
  amount: number;
  billNo: string;
  by: string;
  status: 'Posted' | 'Void';
};

export type AmenitySetupLine = {
  code: string;
  group: string;
  name: string;
  unit: string;
  /** Standard quantity set up in the room. */
  setup: number;
  /** Quantity posted to the room today. */
  posted: number;
};

export type AmenityExtraLine = {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  borrowedAt: string;
  staff: string;
  note?: string;
  returnable: boolean;
};

export type AmenityReturnLine = {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  dueBy: string;
};

export type AmenityLogEntry = {
  id: string;
  date: string;
  time: string;
  kind: 'Setup' | 'Extra' | 'Return';
  item: string;
  quantity: number;
  by: string;
};

export type WorksheetRoom = {
  number: string;
  building: string;
  floor: string;
  roomType: string;
  hkState: HkState;
  occupancy: RoomOccupancy;
  cleaning: boolean;
  /** Who is servicing the room right now, and since when. */
  cleaningBy?: {staff: string;role: string;since: string;};
  pax: number;
  arrival: string;
  departure: string;
  attendant?: string;
  confirmNo: string;
  folioNo: string;
  groupCode?: string;
  tags: string[];
  /** Guest asked for their stay to be kept confidential. */
  confidential: boolean;
  discrepancy?: RoomDiscrepancy;
  /** Guest journey state for the worksheet list. */
  guestStatus: GuestStatus;
  /** Date the next guest checks in, when the room turns over. */
  nextArrival?: string;
  /** Workload credits for this room. */
  workUnit: number;
  /** Standard minutes budgeted to service the room. */
  standardTime: number;
  note?: string;
  guests: WorksheetGuest[];
  bills: PostedBill[];
  hkLog: HkLogEntry[];
  amenitySetup: AmenitySetupLine[];
  amenityExtras: AmenityExtraLine[];
  amenityReturns: AmenityReturnLine[];
  amenityLog: AmenityLogEntry[];
};

export type BuildingKind = 'Building' | 'Cruise';

export type WorksheetBuilding = {
  name: string;
  kind: BuildingKind;
  floors: string[];
};

export const worksheetBuildings: WorksheetBuilding[] = [
{
  name: 'Main Building',
  kind: 'Building',
  floors: ['Floor 4', 'Floor 5', 'Floor 6', 'Floor 8', 'Floor 10', 'Floor 11', 'Floor 12']
},
{ name: 'Riverside Wing', kind: 'Building', floors: ['Floor 1', 'Floor 2', 'Floor 3'] },
{ name: 'AVO Cruise', kind: 'Cruise', floors: ['Deck 1', 'Deck 2', 'Deck 3'] }];


/** Tags a room can carry; a room can carry several at once. */
export const roomTagCatalog = [
'No Noise',
'Sleep Out',
'No Need',
'DND',
'Baby Cot',
'Late Check-out',
'VIP Service',
'Under Repair',
'Extra Bed'];


export type PostingCatalogItem = {id: string;name: string;price: number;unit: string;};

export type PostingCategory = {
  code: string;
  label: string;
  net: boolean;
  items: PostingCatalogItem[];
};

/** House Keeping posting catalogue used by the Post Item flow. */
export const postingCategories: PostingCategory[] = [
{
  code: '10',
  label: 'Beverage',
  net: true,
  items: [
  { id: 'bv-1', name: 'Evian – (Bottle)', price: 65_000, unit: 'Btl' },
  { id: 'bv-2', name: 'Heineken Beer – (Can)', price: 60_000, unit: 'Can' },
  { id: 'bv-3', name: 'Pepsi – (Can)', price: 35_000, unit: 'Can' },
  { id: 'bv-4', name: 'Pepsi Diet – (Can)', price: 35_000, unit: 'Can' },
  { id: 'bv-5', name: 'Perrier – (Bottle)', price: 80_000, unit: 'Btl' },
  { id: 'bv-6', name: 'Coconut Water – (Can)', price: 45_000, unit: 'Can' }]

},
{
  code: '20',
  label: 'Minibar',
  net: true,
  items: [
  { id: 'mb-1', name: 'Salted Cashew 40g', price: 55_000, unit: 'Pack' },
  { id: 'mb-2', name: 'Oreo Cookies', price: 40_000, unit: 'Pack' },
  { id: 'mb-3', name: 'Chocolate Bar', price: 60_000, unit: 'Bar' },
  { id: 'mb-4', name: 'Instant Noodle Cup', price: 50_000, unit: 'Cup' },
  { id: 'mb-5', name: 'Red Wine – Mini', price: 180_000, unit: 'Btl' }]

},
{
  code: '30',
  label: 'Food',
  net: false,
  items: [
  { id: 'fd-1', name: 'Club Sandwich', price: 180_000, unit: 'Plate' },
  { id: 'fd-2', name: 'Fried Rice Seafood', price: 165_000, unit: 'Plate' },
  { id: 'fd-3', name: 'Pho Bo', price: 150_000, unit: 'Bowl' },
  { id: 'fd-4', name: 'Seasonal Fruit Plate', price: 120_000, unit: 'Plate' },
  { id: 'fd-5', name: 'Aga dong suong 50gr', price: 299_000, unit: 'Pack' },
  { id: 'fd-6', name: 'Birthday Cake – Small', price: 350_000, unit: 'Pcs' }]

},
{
  code: '40',
  label: 'Other',
  net: false,
  items: [
  { id: 'ot-1', name: 'Iron service', price: 40_000, unit: 'Pcs' },
  { id: 'ot-2', name: 'Steam pressing only', price: 50_000, unit: 'Pcs' },
  { id: 'ot-3', name: 'Surcharge / Compensation', price: 200_000, unit: 'Case' },
  { id: 'ot-4', name: 'Extra bed', price: 350_000, unit: 'Night' }]

},
{
  code: '50',
  label: 'Laundry',
  net: true,
  items: [
  { id: 'ld-1', name: 'Shirt – wash & press', price: 60_000, unit: 'Pcs' },
  { id: 'ld-2', name: 'Trousers – wash & press', price: 70_000, unit: 'Pcs' },
  { id: 'ld-3', name: 'Dress – wash & press', price: 90_000, unit: 'Pcs' },
  { id: 'ld-4', name: 'Suit – dry clean', price: 150_000, unit: 'Set' },
  { id: 'ld-5', name: 'Express surcharge 50%', price: 75_000, unit: 'Order' }]

},
{
  code: '60',
  label: 'Spa & Wellness',
  net: false,
  items: [
  { id: 'sp-1', name: 'Foot Massage 60′', price: 450_000, unit: 'Session' },
  { id: 'sp-2', name: 'Body Massage 90′', price: 750_000, unit: 'Session' },
  { id: 'sp-3', name: 'Sauna Access', price: 200_000, unit: 'Pax' }]

},
{
  code: '70',
  label: 'Transport',
  net: false,
  items: [
  { id: 'tr-1', name: 'Airport Transfer – Sedan', price: 550_000, unit: 'Trip' },
  { id: 'tr-2', name: 'Airport Transfer – Van', price: 750_000, unit: 'Trip' },
  { id: 'tr-3', name: 'City Car Rental 4h', price: 900_000, unit: 'Trip' }]

},
{
  code: '80',
  label: 'Telephone',
  net: false,
  items: [
  { id: 'tl-1', name: 'Domestic Call', price: 5_000, unit: 'Min' },
  { id: 'tl-2', name: 'International Call', price: 25_000, unit: 'Min' }]

},
{
  code: '90',
  label: 'Business Center',
  net: false,
  items: [
  { id: 'bc-1', name: 'Printing B/W', price: 5_000, unit: 'Page' },
  { id: 'bc-2', name: 'Printing Color', price: 15_000, unit: 'Page' },
  { id: 'bc-3', name: 'Meeting Room 1h', price: 600_000, unit: 'Hour' }]

},
{
  code: '95',
  label: 'Amenity Sale',
  net: true,
  items: [
  { id: 'as-1', name: 'Bathrobe – sold', price: 850_000, unit: 'Pcs' },
  { id: 'as-2', name: 'Slipper – sold', price: 120_000, unit: 'Pair' },
  { id: 'as-3', name: 'Towel – sold', price: 280_000, unit: 'Pcs' }]

}];


export const paymentMethods = ['Room Charge', 'Cash', 'Credit Card', 'City Ledger'];

export const SERVICE_RATE = 0.05;
export const TAX_RATE = 0.1;

/** Service and tax are calculated the same way everywhere a bill is built. */
export function billTotals(subtotal: number, surchargePct = 0, discountPct = 0) {
  const surcharge = Math.round(subtotal * surchargePct / 100);
  const discount = Math.round(subtotal * discountPct / 100);
  const net = subtotal + surcharge - discount;
  const service = Math.round(net * SERVICE_RATE);
  const tax = Math.round((net + service) * TAX_RATE);
  return { surcharge, discount, net, service, tax, total: net + service + tax };
}

/** Amenities set up in every room, grouped the way housekeeping checks them. */
export const amenityCatalog = [
{ code: 'SF-01', group: 'Safety & Security', name: 'DND Sign', unit: 'Pcs', setup: 1 },
{ code: 'SF-02', group: 'Safety & Security', name: 'Mini Fire Extinguisher', unit: 'Pcs', setup: 1 },
{ code: 'SF-03', group: 'Safety & Security', name: 'Emergency Flashlight', unit: 'Pcs', setup: 1 },
{ code: 'SF-04', group: 'Safety & Security', name: 'Escape Route Map', unit: 'Sheet', setup: 1 },
{ code: 'SF-05', group: 'Safety & Security', name: 'Room Key Card', unit: 'Pcs', setup: 2 },
{ code: 'BA-01', group: 'Bathroom', name: 'Shampoo 30ml', unit: 'Btl', setup: 2 },
{ code: 'BA-02', group: 'Bathroom', name: 'Body Lotion 30ml', unit: 'Btl', setup: 2 },
{ code: 'BA-03', group: 'Bathroom', name: 'Dental Kit', unit: 'Set', setup: 2 },
{ code: 'BA-04', group: 'Bathroom', name: 'Slipper Disposable', unit: 'Pair', setup: 2 },
{ code: 'BA-05', group: 'Bathroom', name: 'Bath Towel 70x140', unit: 'Pcs', setup: 2 },
{ code: 'BV-01', group: 'Beverage', name: 'Mineral Water 500ml', unit: 'Btl', setup: 2 },
{ code: 'BV-02', group: 'Beverage', name: 'Instant Coffee Stick', unit: 'Stick', setup: 4 },
{ code: 'BV-03', group: 'Beverage', name: 'Tea Bag', unit: 'Bag', setup: 4 }];


export type AmenityExtraCatalogItem = {
  name: string;
  group: string;
  unit: string;
  returnable: boolean;
  /** Quantity left in the floor pantry; 0 means it cannot be lent. */
  stock: number;
};

export const amenityExtraCatalog: AmenityExtraCatalogItem[] = [
{ name: 'Extra Pillow', group: 'Bedding', unit: 'Pcs', returnable: true, stock: 8 },
{ name: 'Extra Blanket', group: 'Bedding', unit: 'Pcs', returnable: true, stock: 3 },
{ name: 'Baby Cot', group: 'Bedding', unit: 'Pcs', returnable: true, stock: 0 },
{ name: 'Extra Towel', group: 'Bathroom', unit: 'Pcs', returnable: false, stock: 12 },
{ name: 'Bathrobe', group: 'Bathroom', unit: 'Pcs', returnable: true, stock: 2 },
{ name: 'Slipper', group: 'Bathroom', unit: 'Pair', returnable: false, stock: 0 },
{ name: 'Iron & Board', group: 'Equipment', unit: 'Set', returnable: true, stock: 2 },
{ name: 'Hair Dryer', group: 'Equipment', unit: 'Pcs', returnable: true, stock: 4 },
{ name: 'Adapter Plug', group: 'Equipment', unit: 'Pcs', returnable: true, stock: 1 },
{ name: 'Humidifier', group: 'Equipment', unit: 'Pcs', returnable: true, stock: 0 }];


/** Extra catalogue grouped for the Amenity Posting picker. */
export const amenityExtraGroups = amenityExtraCatalog.reduce<{name: string;items: AmenityExtraCatalogItem[];}[]>(
  (groups, item) => {
    const group = groups.find((entry) => entry.name === item.group);
    if (group) group.items.push(item);else
    groups.push({ name: item.group, items: [item] });
    return groups;
  },
  []
);

export const amenityReturnReasons = ['Guest returned', 'Collected by HK', 'Damaged', 'Lost', 'Charged to folio', 'Other'];

export const amenityExtraReasons = ['Guest request', 'Room setup', 'Replacement', 'VIP treatment', 'Other'];

const roomTypes = ['DLX DBL', 'DLX TWIN', 'DBAL DBL', 'DBAL TWIN', 'FAM', 'NEO SUI', 'PM TW', 'PM DB'];

const guestNames = [
'KIRSTEN HANSEN',
'HANSEN LARS',
'NGUYEN THI THUY TRANG',
'CHI CHI NGUYEN',
'DINH XUAN LINH',
'TRAN THUY PHONG',
'HIEU HUYNH',
'NGOC HAI BUI',
'KIRILL MAMROSENKO',
'DANG KHOA NGUYEN',
'VO THI KIM QUYEN',
'ANH MANH HUNG'];


const countries = ['Viet Nam', 'Denmark', 'Korea', 'Japan', 'Australia', 'Singapore', 'France'];
const attendants = ['SML', 'LINH.NT', 'HOA.PT', 'TUAN.VM'];

/** Housekeepers currently on shift, used for the "cleaning now" marker. */
const housekeepers = [
{ staff: 'Nguyen Thi Linh', role: 'Room Attendant', since: '09:15' },
{ staff: 'Pham Thu Hoa', role: 'Room Attendant', since: '10:02' },
{ staff: 'Vo Minh Tuan', role: 'Public Area', since: '10:40' },
{ staff: 'Tran My Le', role: 'Room Attendant', since: '11:25' },
{ staff: 'Bui Ngoc Hai', role: 'Supervisor', since: '08:50' }];


const occupancyCycle: RoomOccupancy[] = [
'In House',
'Expected Departure',
'Vacant',
'Expected Arrival',
'In House',
'Vacant',
'Out of Inventory',
'Expected Departure',
'Vacant',
'Out of Order'];


const floorPlan: {building: string;floor: string;prefix: string;count: number;}[] = [
{ building: 'Main Building', floor: 'Floor 4', prefix: '4', count: 12 },
{ building: 'Main Building', floor: 'Floor 5', prefix: '5', count: 12 },
{ building: 'Main Building', floor: 'Floor 6', prefix: '6', count: 10 },
{ building: 'Main Building', floor: 'Floor 8', prefix: '8', count: 10 },
{ building: 'Main Building', floor: 'Floor 10', prefix: '10', count: 10 },
{ building: 'Main Building', floor: 'Floor 11', prefix: '11', count: 10 },
{ building: 'Main Building', floor: 'Floor 12', prefix: '12', count: 8 },
{ building: 'Riverside Wing', floor: 'Floor 1', prefix: 'RW1', count: 8 },
{ building: 'Riverside Wing', floor: 'Floor 2', prefix: 'RW2', count: 8 },
{ building: 'Riverside Wing', floor: 'Floor 3', prefix: 'RW3', count: 6 },
{ building: 'AVO Cruise', floor: 'Deck 1', prefix: 'D1', count: 8 },
{ building: 'AVO Cruise', floor: 'Deck 2', prefix: 'D2', count: 8 },
{ building: 'AVO Cruise', floor: 'Deck 3', prefix: 'D3', count: 6 }];


const hotelDate = '08/03/2026';
const nextDate = '09/03/2026';
const laterDate = '11/03/2026';

function guestsFor(index: number, pax: number, arrival: string, departure: string): WorksheetGuest[] {
  return Array.from({ length: pax }, (_, seat) => {
    const seed = index * 3 + seat;
    const female = seed % 2 === 0;
    return {
      id: `g-${index}-${seat}`,
      title: female ? seed % 4 === 0 ? 'Ms' : 'Mrs' : 'Mr',
      name: guestNames[seed % guestNames.length],
      gender: female ? 'F' : 'M',
      country: countries[seed % countries.length],
      arrival,
      departure,
      birthdayToday: index % 9 === 4 && seat === 0,
      vip: index % 11 === 3 && seat === 0,
      email: seed % 3 === 1
    };
  });
}

function billsFor(index: number, room: string): PostedBill[] {
  if (index % 4 !== 1) return [];
  const category = postingCategories[index % postingCategories.length];
  const first = category.items[index % category.items.length];
  const second = category.items[(index + 1) % category.items.length];
  const lines: BillLine[] = [
  { item: first.name, unit: first.unit, quantity: 1, price: first.price, amount: first.price },
  { item: second.name, unit: second.unit, quantity: 2, price: second.price, amount: second.price * 2 }];

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const totals = billTotals(subtotal);
  return [
  {
    id: `${room}-bill-1`,
    billNo: `HK-${room}-0${index % 7 + 1}`,
    date: hotelDate,
    time: '09:42',
    category: category.label,
    payment: paymentMethods[index % paymentMethods.length],
    note: index % 3 === 0 ? 'Served in room' : undefined,
    by: attendants[index % attendants.length],
    lines,
    subtotal,
    service: totals.service,
    tax: totals.tax,
    total: totals.total,
    status: 'Posted'
  }];

}

function hkLogFor(index: number, room: string, stayStart: string): HkLogEntry[] {
  if (index % 3 === 2) return [];
  const days = ['06/03/2026', '07/03/2026', hotelDate];
  return days.flatMap((date, day) => {
    if (date < stayStart) return [];
    const category = postingCategories[(index + day) % postingCategories.length];
    const item = category.items[(index + day) % category.items.length];
    const quantity = day % 2 + 1;
    return [
    {
      id: `${room}-log-${day}`,
      date,
      time: ['08:35', '13:20', '19:44'][day],
      category: category.label,
      item: item.name,
      quantity,
      amount: item.price * quantity,
      billNo: `HK-${room}-${100 + day}`,
      by: attendants[(index + day) % attendants.length],
      status: index % 7 === 3 && day === 0 ? 'Void' : 'Posted'
    } as HkLogEntry];

  });
}

function amenityFor(index: number, room: string) {
  const setup: AmenitySetupLine[] = amenityCatalog.map((entry, slot) => ({
    code: entry.code,
    group: entry.group,
    name: entry.name,
    unit: entry.unit,
    setup: entry.setup,
    posted: (index + slot) % 5 === 0 ? entry.setup : 0
  }));

  // Most in-house rooms have borrowed something, so the amenity screens always
  // have realistic extras and a matching return list to work with.
  const extraSlots = index % 4 === 3 ? 3 : index % 2 === 0 ? 2 : 1;
  const extraNotes = ['Requested by guest', 'VIP treatment', 'Replacement item', 'Room setup'];
  const extras: AmenityExtraLine[] = Array.from({ length: extraSlots }, (_, slot) => {
    const entry = amenityExtraCatalog[(index + slot * 3) % amenityExtraCatalog.length];
    return {
      id: `${room}-ex-${slot + 1}`,
      name: entry.name,
      unit: entry.unit,
      quantity: 1 + (index + slot) % 2,
      borrowedAt: `${hotelDate} ${['09:15', '10:20', '15:05'][slot % 3]}`,
      staff: attendants[(index + slot) % attendants.length],
      note: extraNotes[(index + slot) % extraNotes.length],
      returnable: entry.returnable
    };
  });

  const returns: AmenityReturnLine[] = extras.
  filter((entry) => entry.returnable).
  map((entry) => ({
    id: `${entry.id}-rt`,
    name: entry.name,
    unit: entry.unit,
    quantity: entry.quantity,
    dueBy: `${nextDate} 12:00`
  }));

  const log: AmenityLogEntry[] = [
  {
    id: `${room}-al-1`,
    date: hotelDate,
    time: '08:12',
    kind: 'Setup',
    item: amenityCatalog[index % amenityCatalog.length].name,
    quantity: 2,
    by: attendants[index % attendants.length]
  },
  ...(extras.length > 0 ?
  [
  {
    id: `${room}-al-2`,
    date: hotelDate,
    time: '10:20',
    kind: 'Extra' as const,
    item: extras[0].name,
    quantity: extras[0].quantity,
    by: attendants[(index + 1) % attendants.length]
  }] :

  [])];


  return { setup, extras, returns, log };
}

function tagsFor(index: number): string[] {
  const tags: string[] = [];
  if (index % 6 === 0) tags.push('No Noise');
  if (index % 7 === 2) tags.push('DND');
  if (index % 9 === 5) tags.push('No Need');
  if (index % 11 === 4) tags.push('Baby Cot');
  if (index % 13 === 6) tags.push('Late Check-out');
  if (index % 8 === 7) tags.push('VIP Service');
  return tags;
}

function buildRooms(): WorksheetRoom[] {
  const rooms: WorksheetRoom[] = [];
  let index = 0;
  floorPlan.forEach(({ building, floor, prefix, count }) => {
    for (let slot = 1; slot <= count; slot += 1) {
      const number = `${prefix}${String(slot).padStart(2, '0')}`;
      const occupancy = occupancyCycle[index % occupancyCycle.length];
      const occupied = occupancy === 'In House' || occupancy === 'Expected Departure';
      const hkState: HkState =
      occupancy === 'Out of Order' || occupancy === 'Out of Inventory' ?
      'Clean' :
      occupied ?
      index % 3 === 2 ?
      'TouchUp' :
      'Dirty' :
      index % 5 === 0 ?
      'Inspected' :
      'Clean';
      const pax = occupied ? index % 3 + 1 : occupancy === 'Expected Arrival' ? index % 2 + 1 : 0;
      const arrival = occupancy === 'Expected Arrival' ? nextDate : index % 4 === 0 ? '06/03/2026' : hotelDate;
      const departure = occupancy === 'Expected Departure' ? nextDate : index % 3 === 0 ? laterDate : nextDate;
      const amenity = amenityFor(index, number);
      const tags = tagsFor(index);
      const cleaning = occupancy !== 'Out of Order' && occupancy !== 'Out of Inventory' && index % 5 === 3;
      const discrepancy: RoomDiscrepancy | undefined =
      occupied && index % 9 === 5 ? 'Sleep' : occupied && index % 11 === 8 ? 'Keep' : undefined;
      if (discrepancy === 'Sleep' && !tags.includes('Sleep Out')) tags.push('Sleep Out');
      const guestStatus: GuestStatus =
      occupancy === 'Expected Arrival' ?
      'Arrivals' :
      occupancy === 'Expected Departure' ?
      index % 6 === 1 ?
      'Arrivals Departed' :
      'Departed' :
      occupancy === 'In House' ?
      index % 13 === 7 ?
      'DayUse' :
      'Arrived' :
      'No Guest';
      const nextArrival =
      occupancy === 'Expected Departure' || occupancy === 'Vacant' ?
      index % 3 === 0 ?
      nextDate :
      laterDate :
      occupancy === 'Expected Arrival' ?
      nextDate :
      undefined;
      const workUnit = occupied ? 2 + index % 3 : occupancy === 'Expected Arrival' ? 2 : 1;
      const standardTime = workUnit * 15;
      rooms.push({
        number,
        building,
        floor,
        roomType: roomTypes[index % roomTypes.length],
        hkState,
        occupancy,
        cleaning,
        cleaningBy: cleaning ? housekeepers[index % housekeepers.length] : undefined,
        pax,
        arrival,
        departure,
        attendant: index % 4 === 0 ? attendants[index % attendants.length] : undefined,
        confirmNo: `10${99_000 + index * 37}`,
        folioNo: `#${152_000 + index * 13}`,
        groupCode: index % 5 === 0 ? `GRP-${200 + index % 9}` : undefined,
        tags,
        confidential: pax > 0 && index % 10 === 6,
        discrepancy,
        guestStatus,
        nextArrival,
        workUnit,
        standardTime,
        note:
        index % 7 === 2 ?
        'Guest asked for late service' :
        index % 10 === 4 ?
        'Check minibar before departure' :
        undefined,
        guests: pax > 0 ? guestsFor(index, pax, arrival, departure) : [],
        bills: pax > 0 ? billsFor(index, number) : [],
        hkLog: pax > 0 ? hkLogFor(index, number, arrival) : [],
        amenitySetup: amenity.setup,
        amenityExtras: pax > 0 ? amenity.extras : [],
        amenityReturns: pax > 0 ? amenity.returns : [],
        amenityLog: pax > 0 ? amenity.log : []
      });
      index += 1;
    }
  });
  return rooms;
}

export const worksheetRooms: WorksheetRoom[] = buildRooms();

/** Housekeeping state colours, aligned with the room status legend. */
export const hkStateStyles: Record<HkState, {chip: string;dot: string;label: string;}> = {
  Inspected: { chip: 'border-emerald-200 bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', label: 'Inspected' },
  Clean: { chip: 'border-amber-200 bg-amber-50 text-amber-700', dot: 'bg-amber-400', label: 'Clean' },
  Dirty: { chip: 'border-red-200 bg-red-50 text-red-700', dot: 'bg-red-500', label: 'Dirty' },
  TouchUp: { chip: 'border-orange-200 bg-orange-50 text-orange-700', dot: 'bg-orange-400', label: 'TouchUp' }
};

export const occupancyStyles: Record<RoomOccupancy, {text: string;chip: string;short: string;}> = {
  'In House': { text: 'text-brand-700', chip: 'border-brand-200 bg-brand-50 text-brand-700', short: 'IH' },
  Occupied: { text: 'text-cyan-700', chip: 'border-cyan-200 bg-cyan-50 text-cyan-700', short: 'OCC' },
  'Expected Arrival': { text: 'text-teal-700', chip: 'border-teal-200 bg-teal-50 text-teal-700', short: 'ARR' },
  'Expected Departure': {
    text: 'text-[#d6407e]',
    chip: 'border-[#f472a2]/40 bg-[#f472a2]/10 text-[#d6407e]',
    short: 'DUE OUT'
  },
  Vacant: { text: 'text-slate-500', chip: 'border-slate-200 bg-slate-50 text-slate-600', short: 'VAC' },
  'Out of Order': { text: 'text-rose-600', chip: 'border-rose-200 bg-rose-50 text-rose-700', short: 'OOO' },
  'Out of Inventory': { text: 'text-slate-600', chip: 'border-slate-300 bg-slate-100 text-slate-700', short: 'OOI' },
  'Out of Service': { text: 'text-rose-600', chip: 'border-rose-200 bg-rose-50 text-rose-700', short: 'OOS' }
};

export const guestStatusStyles: Record<GuestStatus, string> = {
  Arrived: 'text-brand-700',
  Arrivals: 'text-teal-700',
  Departed: 'text-[#d6407e]',
  'Arrivals Departed': 'text-violet-700',
  DayUse: 'text-indigo-700',
  'No Guest': 'text-ink-faint'
};

/** Room discrepancy between Housekeeping and Front Office. */
export const discrepancyStyles: Record<RoomDiscrepancy, {chip: string;label: string;}> = {
  Sleep: { chip: 'bg-rose-50 text-rose-700 ring-rose-200', label: 'Sleep' },
  Keep: { chip: 'bg-purple-50 text-purple-700 ring-purple-200', label: 'Keep' }
};

export function guestDisplayName(guest: WorksheetGuest) {
  return `${guest.title} ${guest.name}`;
}

export function roomHasBirthday(room: WorksheetRoom) {
  return room.guests.some((guest) => guest.birthdayToday);
}