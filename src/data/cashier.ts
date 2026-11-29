export type FolioTransaction = {
  id: string;
  date: string;
  code: string;
  description: string;
  ref: string;
  orgRoom: string;
  subAmt: number;
  debit: number | null;
  credit: number | null;
  tax: string;
  invDate: string;
  user: string;
  comment: string | null;
};

export type FolioGuest = {
  initials: string;
  name: string;
  primary?: boolean;
  stay: string;
  nights: number;
  status: 'In-House';
};

export type CashierRoom = {
  number: string;
  guest: string;
  status: 'In-House';
  balance: number;
  floor: string;
  groupId: string | null;
  groupName: string | null;
  roomType: string;
  folio: string;
  confirmation: string;
  arrival: string;
  departure: string;
  company: string;
  taCode: string;
  guestSummary: string;
  guests: FolioGuest[];
  transactions: FolioTransaction[];
};

export const cashierFloors = ['All', 'Floor 3', 'Floor 5', 'Floor 6', 'Floor 7', 'Floor 8', 'Floor 9', 'Floor 10'];

type RoomSeed = {
  number: string;
  guest: string;
  balance: number;
  floor: string;
  company?: string;
  taCode?: string;
  extraGuest?: string;
  groupId?: string;
  groupName?: string;
  roomType?: string;
  charges?: {code: string;description: string;amount: number;}[];
};

const roomTypes = ['Deluxe King', 'Deluxe Twin', 'Premier Riverview D', 'Premier Riverview T', 'Superior King'];

const seeds: RoomSeed[] = [
{
  number: '1001',
  guest: '828516551',
  balance: 3974084,
  floor: 'Floor 10',
  charges: [
  { code: '110', description: 'Tien phong (Room Charge)', amount: 3200000 },
  { code: '220', description: 'Minibar', amount: 174084 },
  { code: '310', description: 'Laundry service', amount: 600000 }]

},
{
  number: '1002',
  guest: 'AGODA B2C',
  balance: 0,
  floor: 'Floor 10',
  company: 'LIBERTY CENTRAL SAIGON RIVERSIDE',
  extraGuest: 'B2C Child AGODA',
  charges: [{ code: '110', description: 'Tien phong (Room Charge)', amount: 0 }]
},
{ number: '1003', guest: 'Shinnn', balance: 0, floor: 'Floor 10' },
{ number: '1004', guest: 'Shinata Hiyosuke', balance: 0, floor: 'Floor 10' },
{ number: '1005', guest: 'Tri Minh', balance: 0, floor: 'Floor 10' },
{
  number: '1006',
  guest: 'EXOTISSIMO TRAVEL VIETNAM',
  balance: 0,
  floor: 'Floor 10',
  taCode: 'EXO-114',
  groupId: 'grp-exo',
  groupName: 'EXOTISSIMO · Group B'
},
{
  number: '1007',
  guest: 'SAFFRON TRAVEL',
  balance: 0,
  floor: 'Floor 10',
  taCode: 'SAF-208',
  groupId: 'grp-exo',
  groupName: 'EXOTISSIMO · Group B'
},
{
  number: '1008',
  guest: 'Kim Huyn',
  balance: 0,
  floor: 'Floor 10',
  groupId: 'grp-exo',
  groupName: 'EXOTISSIMO · Group B'
},
{
  number: '1009',
  guest: 'Le Nguyen',
  balance: 80850,
  floor: 'Floor 10',
  charges: [{ code: '220', description: 'Minibar', amount: 80850 }]
},
{ number: '1101', guest: 'Tri Minh', balance: 0, floor: 'Floor 9' },
{ number: '1102', guest: '6009574017', balance: 5, floor: 'Floor 9' },
{
  number: '1103',
  guest: 'Walkin',
  balance: 300000,
  floor: 'Floor 9',
  charges: [{ code: '110', description: 'Tien phong (Room Charge)', amount: 300000 }]
},
{ number: '1104', guest: '758256485', balance: 0, floor: 'Floor 9' },
{
  number: '1105',
  guest: 'TMR 175',
  balance: 1250000,
  floor: 'Floor 9',
  charges: [
  { code: '110', description: 'Tien phong (Room Charge)', amount: 1100000 },
  { code: '410', description: 'Restaurant', amount: 150000 }]

},
{ number: '1106', guest: 'HO THUYET', balance: 0, floor: 'Floor 9' },
{ number: '1107', guest: 'Shizuka', balance: 0, floor: 'Floor 9' },
{
  number: '1108',
  guest: 'Vietravel HCM',
  balance: 460000,
  floor: 'Floor 8',
  taCode: 'VTV-001',
  charges: [{ code: '410', description: 'Restaurant', amount: 460000 }]
},
{ number: '1109', guest: 'Nguyen An', balance: 0, floor: 'Floor 8' },
{ number: '1201', guest: 'Booking.com B2C', balance: 0, floor: 'Floor 8' },
{
  number: '1202',
  guest: 'Tran Bao',
  balance: 92500,
  floor: 'Floor 8',
  charges: [{ code: '220', description: 'Minibar', amount: 92500 }]
},
{ number: '1203', guest: 'Hikari Sato', balance: 0, floor: 'Floor 7' },
{ number: '1204', guest: 'Expedia B2C', balance: 0, floor: 'Floor 7' },
{
  number: '1205',
  guest: 'Pham Quoc',
  balance: 1500000,
  floor: 'Floor 7',
  charges: [{ code: '110', description: 'Tien phong (Room Charge)', amount: 1500000 }]
},
{ number: '1206', guest: 'Walkin', balance: 0, floor: 'Floor 7' },
{
  number: '1301',
  guest: 'Le Thanh',
  balance: 0,
  floor: 'Floor 6',
  groupId: 'grp-tnk',
  groupName: 'TNK Travel · Group A'
},
{
  number: '1302',
  guest: 'ASIA DMC',
  balance: 780000,
  floor: 'Floor 6',
  taCode: 'ADM-330',
  charges: [{ code: '110', description: 'Tien phong (Room Charge)', amount: 780000 }]
},
{ number: '1303', guest: 'Kenji Ito', balance: 0, floor: 'Floor 5' },
{ number: '1304', guest: 'Hoang Yen', balance: 0, floor: 'Floor 5' },
{
  number: '1305',
  guest: 'TNK Travel',
  balance: 250000,
  floor: 'Floor 3',
  taCode: 'TNK-045',
  groupId: 'grp-tnk',
  groupName: 'TNK Travel · Group A',
  charges: [{ code: '410', description: 'Restaurant', amount: 250000 }]
},
{
  number: '1306',
  guest: 'Walkin',
  balance: 0,
  floor: 'Floor 3',
  groupId: 'grp-tnk',
  groupName: 'TNK Travel · Group A'
}];


function initialsOf(name: string) {
  const parts = name.replace(/[^a-zA-Z ]/g, '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const cashierRooms: CashierRoom[] = seeds.map((seed, index) => {
  const charges = seed.charges ?? [{ code: '110', description: 'Tien phong (Room Charge)', amount: seed.balance }];
  const guests: FolioGuest[] = [
  {
    initials: initialsOf(seed.guest),
    name: seed.guest,
    primary: true,
    stay: '07/03/2016 → 08/03/2016',
    nights: 1,
    status: 'In-House'
  }];

  if (seed.extraGuest) {
    guests.push({
      initials: initialsOf(seed.extraGuest),
      name: seed.extraGuest,
      stay: '07/03/2016 → 08/03/2016',
      nights: 1,
      status: 'In-House'
    });
  }

  return {
    number: seed.number,
    guest: seed.guest,
    status: 'In-House',
    balance: seed.balance,
    floor: seed.floor,
    groupId: seed.groupId ?? null,
    groupName: seed.groupName ?? null,
    roomType: seed.roomType ?? roomTypes[index % roomTypes.length],
    folio: String(173720 + index * 3),
    confirmation: String(1099420 + index * 7),
    arrival: 'Mar 07',
    departure: 'Mar 08',
    company: seed.company ?? 'LIBERTY CENTRAL SAIGON RIVERSIDE',
    taCode: seed.taCode ?? 'N/A',
    guestSummary: `${guests.length} guest${guests.length > 1 ? 's' : ''} · ${guests.length}A`,
    guests,
    transactions: charges.map((charge, chargeIndex) => ({
      id: `${seed.number}-tx-${chargeIndex}`,
      date: '07/03/2016',
      code: charge.code,
      description: charge.description,
      ref: String(120 + chargeIndex + index),
      orgRoom: seed.number,
      subAmt: charge.amount,
      debit: charge.amount === 0 ? null : charge.amount,
      credit: null,
      tax: 'V1',
      invDate: '07/03/2016',
      user: 'SML',
      comment: null
    }))
  };
});

export const cashierTotalRooms = 152;

export function groupRooms(groupId: string | null) {
  if (!groupId) return [];
  return cashierRooms.filter((room) => room.groupId === groupId);
}