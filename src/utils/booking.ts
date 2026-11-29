import { addDays, differenceInCalendarDays, format, parseISO } from 'date-fns'
import { rateCodes, roomTypes } from '../data/newReservation'
import type { BookingRoom, BookingService, PaymentSettings, StayFlags } from '../types/newReservation'

export type BookingTotals = {
  roomGross: number
  rooms: number
  services: number
  discount: number
  grand: number
  taxIncluded: number
  waived: boolean
}

export function formatVnd(value: number) {
  return `${Math.round(value).toLocaleString('en-US')} ₫`
}

export function addNights(iso: string, nights: number) {
  return format(addDays(parseISO(iso), nights), 'yyyy-MM-dd')
}

export function nightsBetween(from: string, to: string) {
  return Math.max(1, differenceInCalendarDays(parseISO(to), parseISO(from)))
}

export function formatStayDate(iso: string, pattern = 'EEE, dd MMM yyyy') {
  return format(parseISO(iso), pattern)
}

export function stayDates(arrival: string, nights: number) {
  return Array.from({ length: nights }, (_, index) => addNights(arrival, index))
}

export function pluralize(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

export function rateFor(typeCode: string, rateCode: string) {
  const type = roomTypes.find((item) => item.code === typeCode)
  const factor = rateCodes.find((item) => item.code === rateCode)?.factor ?? 1
  return Math.round(((type?.rate ?? 0) * factor) / 1000) * 1000
}

/** Nightly services run from their start date to the end of the stay. */
export function serviceNights(service: BookingService, arrival: string, nights: number) {
  if (service.frequency === 'once') return 1
  const offset = differenceInCalendarDays(parseISO(service.startDate), parseISO(arrival))
  return Math.max(1, nights - Math.max(0, offset))
}

export function serviceLineTotal(service: BookingService, arrival: string, nights: number) {
  return service.price * service.quantity * serviceNights(service, arrival, nights)
}

export function computeTotals(
  rooms: BookingRoom[],
  services: BookingService[],
  arrival: string,
  nights: number,
  payment: PaymentSettings,
  flags: StayFlags,
): BookingTotals {
  const roomGross = rooms.reduce((sum, room) => sum + room.rate * nights, 0)
  const waived = flags.complimentary || flags.houseUse
  const roomCharge = waived ? 0 : roomGross
  const servicesTotal = services.reduce((sum, service) => sum + serviceLineTotal(service, arrival, nights), 0)
  const value = Number(payment.discount) || 0
  const discount =
    payment.discountType === 'percent'
      ? Math.round((roomCharge * Math.min(value, 100)) / 100)
      : Math.min(value, roomCharge + servicesTotal)
  const grand = Math.max(0, roomCharge + servicesTotal - discount)
  // Rates are quoted inclusive of 5% service charge and 10% VAT.
  const taxIncluded = Math.round(grand - grand / 1.155)
  return { roomGross, rooms: roomCharge, services: servicesTotal, discount, grand, taxIncluded, waived }
}
