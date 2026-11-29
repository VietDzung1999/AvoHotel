import type {
  BookerInfo,
  PaymentSettings,
  RateCode,
  ReservationStatus,
  RoomType,
  ServiceItem,
  StatisticsInfo,
  StayFlags,
} from '../types/newReservation'

export const newFolioNumber = '172366'
export const hotelDate = '2026-07-30'

export const roomTypes: RoomType[] = [
  { code: 'DLXD', name: 'Deluxe Double', bed: 'King bed · 32 m²', maxAdults: 2, available: 4, rate: 3150000, roomNumbers: ['301', '302', '305', '308', '311'] },
  { code: 'DLXT', name: 'Deluxe Twin', bed: 'Twin beds · 32 m²', maxAdults: 2, available: 3, rate: 3150000, roomNumbers: ['303', '304', '306', '309'] },
  { code: 'PRED', name: 'Premier Double', bed: 'King bed · 40 m²', maxAdults: 2, available: 2, rate: 4200000, roomNumbers: ['501', '503', '507'] },
  { code: 'STDD', name: 'Standard Double', bed: 'Queen bed · 26 m²', maxAdults: 2, available: 5, rate: 2400000, roomNumbers: ['201', '202', '205', '207', '210', '212'] },
  { code: 'STDT', name: 'Standard Twin', bed: 'Twin beds · 26 m²', maxAdults: 2, available: 6, rate: 2400000, roomNumbers: ['203', '204', '206', '208', '209', '211', '214'] },
  { code: 'FAMR', name: 'Family Room', bed: 'King + sofa bed · 48 m²', maxAdults: 3, available: 1, rate: 5600000, roomNumbers: ['601', '602'] },
  { code: 'PRET', name: 'Premier Twin', bed: 'Twin beds · 40 m²', maxAdults: 2, available: 0, rate: 4200000, roomNumbers: ['502', '504'] },
  { code: 'JRSU', name: 'Junior Suite', bed: 'King bed · 56 m²', maxAdults: 2, available: 0, rate: 6800000, roomNumbers: ['701', '702'] },
  { code: 'OCVD', name: 'Ocean View Double', bed: 'King bed · 38 m²', maxAdults: 2, available: 0, rate: 4900000, roomNumbers: ['801', '802', '803'] },
  { code: 'EXSU', name: 'Executive Suite', bed: 'King bed · 72 m²', maxAdults: 3, available: -1, rate: 8500000, roomNumbers: ['901', '902'] },
  { code: 'CONN', name: 'Connecting Rooms', bed: 'King + twin · 64 m²', maxAdults: 4, available: -2, rate: 7200000, roomNumbers: ['605', '606'] },
  { code: 'PRES', name: 'Presidential Suite', bed: 'King bed · 140 m²', maxAdults: 4, available: -1, rate: 18000000, roomNumbers: ['1001'] },
]

export const rateCodes: RateCode[] = [
  { code: 'BAR', name: 'Best Available Rate', factor: 1 },
  { code: 'CORP', name: 'Corporate negotiated', factor: 0.85 },
  { code: 'PKGBB', name: 'Bed & breakfast package', factor: 1.12 },
  { code: 'LSTAY', name: 'Long stay', factor: 0.8 },
  { code: 'OTA', name: 'OTA net', factor: 0.9 },
]

export const serviceCatalog: ServiceItem[] = [
  { code: 'BA', name: 'Bathtub', price: 350000, unit: 'night', openPrice: false, breakdown: false },
  { code: 'BC', name: 'Babycot', price: 200000, unit: 'night', openPrice: false, breakdown: true },
  { code: 'BF', name: 'Breakfast upselling', price: 450000, unit: 'night', openPrice: false, breakdown: true },
  { code: 'CR', name: 'Car rental', price: 1200000, unit: 'item', openPrice: true, breakdown: false },
  { code: 'EB', name: 'Extra bed', price: 650000, unit: 'night', openPrice: false, breakdown: true },
  { code: 'LC', name: 'Late check-out', price: 800000, unit: 'stay', openPrice: true, breakdown: false },
  { code: 'AP', name: 'Airport pick-up', price: 900000, unit: 'item', openPrice: true, breakdown: false },
  { code: 'SP', name: 'Spa voucher', price: 1500000, unit: 'item', openPrice: true, breakdown: false },
]

export const statusOptions: { value: ReservationStatus; dot: string; badge: string }[] = [
  { value: 'Definite', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700' },
  { value: 'Tentative', dot: 'bg-amber-500', badge: 'bg-amber-50 text-amber-700' },
  { value: 'Waitlist', dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-700' },
  { value: 'Option', dot: 'bg-violet-500', badge: 'bg-violet-50 text-violet-700' },
]

export const paymentMethods = ['Cash', 'Credit Card', 'Bank Transfer', 'City Ledger', 'Voucher']

export const currencies = [
  { code: 'VND', rate: 1 },
  { code: 'USD', rate: 25400 },
  { code: 'EUR', rate: 27600 },
  { code: 'JPY', rate: 168 },
]

export const companies = ['FPT Software', 'Vietnam Airlines', 'Masan Group', 'Vingroup', 'PwC Vietnam', 'Individual']
export const marketSegments = ['Corporate', 'Leisure', 'Government', 'Group', 'Wholesale']
export const subSegments = ['Corporate Negotiated', 'Corporate Walk-in', 'FIT', 'MICE', 'Long Stay']
export const bookingSources = ['Direct - Phone', 'Direct - Email', 'Walk-in', 'Website', 'Booking.com', 'Expedia', 'Agoda']
export const promotionCodes = ['NONE', 'EARLYBIRD', 'SUMMER26', 'STAYLONGER', 'MEMBER10']

export const stayFlagOptions: { key: keyof StayFlags; label: string }[] = [
  { key: 'confidential', label: 'Confidential Room' },
  { key: 'houseUse', label: 'House Use' },
  { key: 'complimentary', label: 'Complimentary' },
  { key: 'nett', label: 'NETT' },
  { key: 'dontPrintRate', label: "Don't Print Rate" },
]

export const initialBooker: BookerInfo = {
  name: 'Nguyen Minh Anh',
  status: 'Definite',
  phone: '+84 903 456 789',
  email: 'minhanh.nguyen@fpt.com',
  company: 'FPT Software',
  address: '17 Duy Tan, Cau Giay, Ha Noi',
  notes: '',
}

export const initialPayment: PaymentSettings = {
  method: 'Credit Card',
  externalId: '',
  currency: 'VND',
  exchangeRate: '1',
  discountType: 'percent',
  discount: '0',
  updateExRate: false,
  noPost: false,
  mealCode: false,
}

export const initialStatistics: StatisticsInfo = {
  marketSegment: 'Corporate',
  subSegment: 'Corporate Negotiated',
  bookingSource: 'Direct - Phone',
  promotionCode: 'NONE',
}

export const initialStayFlags: StayFlags = {
  confidential: false,
  houseUse: false,
  complimentary: false,
  nett: false,
  dontPrintRate: false,
}
