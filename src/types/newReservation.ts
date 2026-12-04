export type ReservationStatus = 'Definite' | 'Tentative' | 'Seri Booking' | 'Waiting' | 'Waitlist' | 'Option'

export type RoomType = {
  code: string
  name: string
  bed: string
  maxAdults: number
  /** Rooms left for the stay. Zero is sold out, negative is already overbooked. */
  available: number
  /** Best Available Rate per night, VND. */
  rate: number
  roomNumbers: string[]
}

export type RateCode = {
  code: string
  name: string
  factor: number
}

export type ServiceUnit = 'night' | 'stay' | 'item'

export type ServiceItem = {
  code: string
  name: string
  price: number
  unit: ServiceUnit
  openPrice: boolean
  breakdown: boolean
}

export type GuestType = 'adult' | 'child'

export type GuestEntry = {
  id: string
  type: GuestType
  name: string
}

export type BookingRoom = {
  id: string
  typeCode: string
  roomNumber: string
  adults: number
  children: number
  guests: GuestEntry[]
  rateCode: string
  override: boolean
  rate: number
}

export type RoomDraft = {
  typeCode: string
  adults: number
  children: number
  rateCode: string
  rate: number
  override: boolean
}

export type ServiceFrequency = 'once' | 'nightly'

export type BookingService = {
  id: string
  code: string
  name: string
  price: number
  quantity: number
  frequency: ServiceFrequency
  startDate: string
  openPrice: boolean
  breakdown: boolean
}

export type BookerInfo = {
  name: string
  status: ReservationStatus
  phone: string
  email: string
  company: string
  address: string
  notes: string
}

export type DiscountType = 'percent' | 'amount'

export type PaymentSettings = {
  method: string
  externalId: string
  currency: string
  exchangeRate: string
  discountType: DiscountType
  discount: string
  updateExRate: boolean
  noPost: boolean
  mealCode: boolean
}

export type StatisticsInfo = {
  marketSegment: string
  subSegment: string
  bookingSource: string
  promotionCode: string
}

export type StayFlags = {
  confidential: boolean
  houseUse: boolean
  complimentary: boolean
  nett: boolean
  dontPrintRate: boolean
}

export type ReservationErrors = Partial<
  Record<
    | 'bookerName'
    | 'company'
    | 'paymentMethod'
    | 'marketSegment'
    | 'subSegment'
    | 'bookingSource'
    | 'promotionCode'
    | 'rooms',
    string
  >
>

export type RoomActions = {
  setRoomNumber: (roomId: string, roomNumber: string) => void
  setCount: (roomId: string, type: GuestType, count: number) => void
  setRateCode: (roomId: string, rateCode: string) => void
  toggleOverride: (roomId: string) => void
  setRate: (roomId: string, rate: number) => void
  renameGuest: (roomId: string, guestId: string, name: string) => void
  removeGuest: (roomId: string, guestId: string) => void
  removeRoom: (roomId: string) => void
}
