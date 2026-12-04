/** Mock data for the Night Audit wizard (mirrors PMS night-audit.js payloads). */

export type FolioTicket = {
  folioNum: string;
  guestName: string;
  companyName: string;
  roomCode: string;
  roomTypeCode: string;
  roomRate: number;
  numGuest: number;
  folioBalance: number;
  arrivalDate: string;
  departureDate: string;
  notice?: string;
  guestType: 'B' | 'G'; // only Booker ('B') rows are listed
  // Booking detail (popup)
  bookerName?: string;
  status?: string;
  phone?: string;
  email?: string;
  address?: string;
  paymentMethod?: string;
  deposit?: number;
  market?: string;
  source?: string;
  segment?: string;
  rateCode?: string;
  guests?: { name: string; type: 'B' | 'G'; nationality: string }[];
};

export type RoomCharge = {
  id: number;
  folioNum: string;
  room: string;
  roomTypeCode: string;
  companyName?: string;
  bookerName: string;
  amount: number;
  breakfastAmount: number;
  currency: string;
  posted: boolean;
};

export type CutOffStep = {
  orderNo: number;
  keyData: string;
  steps: string;
  done: 0 | 1;
  error: 0 | 1;
};

export const pendingCheckOuts: FolioTicket[] = [
  { folioNum: 'F240311', guestName: 'Nguyên Hoàng Minh Ngọc Châu', companyName: 'Vietravel', roomCode: '203', roomTypeCode: 'DLX', roomRate: 1800000, numGuest: 2, folioBalance: 0, arrivalDate: '2016-03-04', departureDate: '2016-03-07', notice: 'Late checkout 14:00', guestType: 'B', status: 'Definite', phone: '0903 123 456', email: 'chau.nhm@gmail.com', address: '12 Nguyen Hue, Q.1, TP.HCM', paymentMethod: 'Visa ****4821', deposit: 5400000, market: 'Corporate', source: 'Vietravel', segment: 'Business', rateCode: 'CORP', guests: [{ name: 'Nguyên Hoàng Minh Ngọc Châu', type: 'B', nationality: 'VN' }, { name: 'Le Thi Hoa', type: 'G', nationality: 'VN' }] },
  { folioNum: 'F240318', guestName: 'John Smith', companyName: 'Agoda', roomCode: '305', roomTypeCode: 'SUP', roomRate: 1450000, numGuest: 1, folioBalance: 2350000, arrivalDate: '2016-03-05', departureDate: '2016-03-07', guestType: 'B', status: 'Definite', email: 'j.smith@mail.com', address: '221B Baker St, London', paymentMethod: 'OTA Virtual Card', deposit: 900000, market: 'OTA', source: 'Agoda', rateCode: 'OTA-NR', guests: [{ name: 'John Smith', type: 'B', nationality: 'GB' }] },
  { folioNum: 'F240322', guestName: 'Tran Thi Mai', companyName: 'Walk-in', roomCode: '412', roomTypeCode: 'STD', roomRate: 950000, numGuest: 2, folioBalance: 480000, arrivalDate: '2016-03-06', departureDate: '2016-03-07', notice: 'Minibar pending', guestType: 'B' },
  { folioNum: 'F240322', guestName: 'Le Van Binh', companyName: 'Walk-in', roomCode: '412', roomTypeCode: 'STD', roomRate: 0, numGuest: 0, folioBalance: 0, arrivalDate: '2016-03-06', departureDate: '2016-03-07', guestType: 'G' },
];

export const pendingCheckIns: FolioTicket[] = [
  { folioNum: 'F240401', guestName: 'Kim Min Jun', companyName: 'Booking.com', roomCode: '', roomTypeCode: 'DLX', roomRate: 1800000, numGuest: 2, folioBalance: 0, arrivalDate: '2016-03-07', departureDate: '2016-03-10', notice: 'Airport pickup', guestType: 'B', status: 'Guaranteed', email: 'minjun.kim@naver.com', address: 'Gangnam-gu, Seoul', paymentMethod: 'Prepaid (OTA)', market: 'OTA', source: 'Booking.com', guests: [{ name: 'Kim Min Jun', type: 'B', nationality: 'KR' }, { name: 'Lee Ji Eun', type: 'G', nationality: 'KR' }] },
  { folioNum: 'F240405', guestName: 'Pham Quoc Huy', companyName: 'Saigontourist', roomCode: '508', roomTypeCode: 'STE', roomRate: 3200000, numGuest: 3, folioBalance: 1500000, arrivalDate: '2016-03-07', departureDate: '2016-03-09', guestType: 'B' },
];

export const roomCharges: RoomCharge[] = [
  { id: 1, folioNum: 'F240290', room: '201', roomTypeCode: 'DLX', companyName: 'Vietravel', bookerName: 'Hoang Lan', amount: 1800000, breakfastAmount: 200000, currency: 'VND', posted: false },
  { id: 2, folioNum: 'F240295', room: '202', roomTypeCode: 'DLX', bookerName: 'David Brown', amount: 1800000, breakfastAmount: 0, currency: 'VND', posted: false },
  { id: 3, folioNum: 'F240301', room: '304', roomTypeCode: 'SUP', companyName: 'Agoda', bookerName: 'Sato Yuki', amount: 1450000, breakfastAmount: 150000, currency: 'VND', posted: true },
  { id: 4, folioNum: 'F240307', room: '410', roomTypeCode: 'STD', bookerName: 'Vo Thanh Tam', amount: 950000, breakfastAmount: 100000, currency: 'VND', posted: false },
  { id: 5, folioNum: 'F240309', room: '502', roomTypeCode: 'STE', companyName: 'Expedia', bookerName: 'Anna Muller', amount: 3200000, breakfastAmount: 300000, currency: 'VND', posted: false },
  { id: 6, folioNum: 'F240310', room: '506', roomTypeCode: 'STE', bookerName: 'Do Minh Khoa', amount: 3200000, breakfastAmount: 0, currency: 'VND', posted: true },
];

const keys: [string, string][] = [
  ['UpdateExrate', 'Update exchange rate'],
  ['UpdateCutOffSts', 'Update cut-off status'],
  ['CheckDiscrepancy', 'Check room discrepancy'],
  ['CheckDueOuts', 'Check due outs'],
  ['CheckNoshowGuests', 'Check no-show guests'],
  ['CheckRoomTax', 'Check room tax'],
  ['CheckSpecialService', 'Check special services'],
  ['UpdateFlag', 'Update flag'],
  ['ChangeHotelDate', 'Change hotel date'],
  ['UpdateRoomStatus', 'Update room status'],
  ['UpdateGuestHistory', 'Update guest history'],
  ['UpdateGuestEveryDay', 'Update in-house guests'],
  ['UpdateMemberPoint', 'Update member points'],
  ['UpdateStatistic', 'Update statistics'],
  ['ChangeAuditorDate', 'Change auditor date'],
  ['ChangeReportDate', 'Change report date'],
  ['UpdateRate', 'Update rate'],
  ['UpdateCloseFlag', 'Update close flag'],
  ['BackupData', 'Backup data'],
];

export const cutOffSteps: CutOffStep[] = keys.map(([keyData, steps], i) => ({
  orderNo: i + 1,
  keyData,
  steps,
  done: 0,
  error: 0,
}));

/** Step that fails on the first run so the error grid can be demoed. */
export const mockFailingStep = 'CheckDiscrepancy';
export const mockDiscrepancyRows = [
  { Room: '305', FOStatus: 'OC', HKStatus: 'VD', ReportDate: '07/03/2016' },
  { Room: '411', FOStatus: 'VC', HKStatus: 'OD', ReportDate: '07/03/2016' },
];

export const HOTEL_DATE = '2016-03-07';
