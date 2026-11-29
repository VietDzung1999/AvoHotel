export type ContractStatus = 'active' | 'expired';

export type RoomType = {
  code: string;
  description: string;
  rooms: number;
};

export type AllotmentContract = {
  id: string;
  code: string;
  description: string;
  partner: string;
  partnerCode: string;
  from: string;
  to: string;
  status: ContractStatus;
  releaseDays: string;
  rate: string;
  comment: string;
  weekdays: string[];
  /** Rooms held per room type code. */
  allotments: Record<string, number>;
};

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const ROOM_TYPES: RoomType[] = [
{ code: 'ROH', description: 'Run of House', rooms: 182 },
{ code: 'DLXD', description: 'Deluxe Double', rooms: 31 },
{ code: 'DLXT', description: 'Deluxe Twin', rooms: 21 },
{ code: 'PRED', description: 'Premier Riverview D', rooms: 48 },
{ code: 'PRET', description: 'Premier Riverview T', rooms: 20 },
{ code: 'EXED', description: 'Executive Double', rooms: 15 },
{ code: 'EXET', description: 'Executive Twin', rooms: 5 },
{ code: 'SIGD', description: 'Signature River D', rooms: 22 },
{ code: 'SIGTB', description: 'Signature Twin B', rooms: 2 },
{ code: 'SIGDB', description: 'Signature Double B', rooms: 4 },
{ code: 'LCSD', description: 'Smile Central Sui', rooms: 4 },
{ code: 'SUITE', description: 'KING SUITE', rooms: 10 }];


export const allotmentContracts: AllotmentContract[] = [
{
  id: 'c-1',
  code: 'HD002',
  description: 'SUMMER SEASON OTA CONTRACT',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2016-03-07',
  to: '2016-03-07',
  status: 'active',
  releaseDays: '10',
  rate: 'TWD',
  comment: '',
  weekdays: [...WEEKDAYS],
  allotments: { PRED: 5, DLXD: 3 }
},
{
  id: 'c-2',
  code: 'HD003',
  description: 'SUMMER SEASON OTA CONTRACT',
  partner: 'SENSES JOURNEYS',
  partnerCode: '963',
  from: '2016-03-07',
  to: '2016-03-07',
  status: 'active',
  releaseDays: '7',
  rate: 'BAR — Best Available Rate',
  comment: '',
  weekdays: [...WEEKDAYS],
  allotments: { DLXT: 4 }
},
{
  id: 'c-3',
  code: 'HD004',
  description: 'SUMMER SEASON OTA CONTRACT',
  partner: 'THREELAND TRAVEL',
  partnerCode: '964',
  from: '2016-03-07',
  to: '2016-03-07',
  status: 'active',
  releaseDays: '14',
  rate: 'TA-NET10 — TA Net 10%',
  comment: '',
  weekdays: [...WEEKDAYS],
  allotments: { EXED: 2, EXET: 1 }
},
{
  id: 'c-4',
  code: 'K1',
  description: 'HOP DONG PRO NO 1LK',
  partner: '2J VINA',
  partnerCode: '962',
  from: '2016-03-07',
  to: '2016-03-07',
  status: 'active',
  releaseDays: '5',
  rate: 'CORP-STD — Corporate Standard',
  comment: 'Contract renewed yearly',
  weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  allotments: { ROH: 6 }
},
{
  id: 'c-5',
  code: '56789',
  description: 'HOP DONG PHONG PRED 30-31/07',
  partner: 'ASIA PACIFIC TRAVEL',
  partnerCode: '969',
  from: '2016-03-07',
  to: '2016-03-17',
  status: 'active',
  releaseDays: '10',
  rate: 'TWD',
  comment: '',
  weekdays: [...WEEKDAYS],
  allotments: { PRED: 5 }
},
{
  id: 'c-6',
  code: '56779',
  description: 'HOP DONG PHONG PRED 30-31/07/2026',
  partner: 'EXOTISSIMO TRAVEL',
  partnerCode: '970',
  from: '2016-03-07',
  to: '2016-03-08',
  status: 'active',
  releaseDays: '3',
  rate: 'PKG-BB — Package Bed & Breakfast',
  comment: '',
  weekdays: ['Fri', 'Sat', 'Sun'],
  allotments: { PRED: 8, PRET: 2 }
},
{
  id: 'c-7',
  code: 'HD002',
  description: 'HD TRI',
  partner: 'HG TRAVEL',
  partnerCode: '974',
  from: '2016-03-08',
  to: '2016-03-08',
  status: 'active',
  releaseDays: '10',
  rate: 'GRP-SERIES — Group Series',
  comment: '',
  weekdays: [...WEEKDAYS],
  allotments: { SUITE: 1 }
}];


const extraVietTours: AllotmentContract[] = [
{
  id: 'c-8',
  code: 'VT-2015-01',
  description: 'WINTER SERIES 2015',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2015-11-01',
  to: '2015-12-31',
  status: 'expired',
  releaseDays: '14',
  rate: 'TA-NET10 — TA Net 10%',
  comment: 'Series booking for European groups',
  weekdays: [...WEEKDAYS],
  allotments: { DLXD: 6, DLXT: 4 }
},
{
  id: 'c-9',
  code: 'VT-2016-02',
  description: 'TET HOLIDAY ALLOTMENT',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2016-01-20',
  to: '2016-02-20',
  status: 'expired',
  releaseDays: '21',
  rate: 'PKG-BB — Package Bed & Breakfast',
  comment: '',
  weekdays: ['Fri', 'Sat', 'Sun'],
  allotments: { PRED: 10, SUITE: 2 }
},
{
  id: 'c-10',
  code: 'VT-2016-03',
  description: 'SPRING FIT ALLOTMENT',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2016-03-01',
  to: '2016-05-31',
  status: 'active',
  releaseDays: '7',
  rate: 'BAR — Best Available Rate',
  comment: 'Auto release 7 days before arrival',
  weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  allotments: { DLXD: 4, PRET: 3 }
},
{
  id: 'c-11',
  code: 'VT-2016-04',
  description: 'SUMMER GROUP SERIES',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2016-06-01',
  to: '2016-08-31',
  status: 'active',
  releaseDays: '10',
  rate: 'GRP-SERIES — Group Series',
  comment: 'Pending signature from partner',
  weekdays: [...WEEKDAYS],
  allotments: { ROH: 12 }
},
{
  id: 'c-12',
  code: 'VT-2016-05',
  description: 'AUTUMN CORPORATE BLOCK',
  partner: 'VIET TOURS',
  partnerCode: '960',
  from: '2016-09-01',
  to: '2016-10-31',
  status: 'expired',
  releaseDays: '5',
  rate: 'CORP-STD — Corporate Standard',
  comment: '',
  weekdays: ['Mon', 'Tue', 'Wed', 'Thu'],
  allotments: { EXED: 5, EXET: 3, SIGD: 2 }
}];


allotmentContracts.push(...extraVietTours);

export function formatContractDate(value: string) {
  if (!value) return '–';
  const [year, month, day] = value.split('-');
  if (!year || !month || !day) return value;
  return `${Number(day)}/${Number(month)}/${year}`;
}