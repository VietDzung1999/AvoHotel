import {
  buildRoomMapDetail,
  formatMapDate,
  mapRooms,
  ROOM_MAP_HOTEL_DATE_ISO,
  type MapRoom,
  type RoomMapStatus
} from '../data/roomMap';
import {
  initialPayment,
  initialStatistics,
  initialStayFlags,
  roomTypes
} from '../data/newReservation';
import { guestProfileFor, type GuestProfile } from '../data/guests';
import type { BookingDetail, FooterState, RoomService, StayRoom } from '../data/reservations';
import type {
  BookerInfo,
  BookingRoom,
  BookingService,
  PaymentSettings,
  RoomType,
  StatisticsInfo,
  StayFlags
} from '../types/newReservation';
import { computeTotals, formatVnd, nightsBetween, serviceLineTotal } from '../utils/booking';

export const ROOMS_STORAGE_KEY = 'avo-roommap-rooms-v2';
export const BOOKINGS_STORAGE_KEY = 'avo-roommap-bookings-v2';
export const MESSAGES_STORAGE_KEY = 'avo-roommap-messages-v2';
export const SEQ_STORAGE_KEY = 'avo-roommap-seq-v2';

export type StoredRoomState = 'Booked' | 'In House' | 'Due Out' | 'Checked Out' | 'Cancelled';

export type StoredRegistrationCard = {
  signed: boolean;
  signatureUrl?: string;
  signedBy?: string;
  signedAt?: string;
};

export type StoredGuestProfilePatch = Partial<
  Pick<
    GuestProfile,
    | 'displayName'
    | 'email'
    | 'gender'
    | 'dob'
    | 'idType'
    | 'idNumber'
    | 'idExpiry'
    | 'nationality'
    | 'phone'
    | 'address'
    | 'photos'
    | 'idCardUrl'
  >
>;

export type StoredBooking = {
  folio: string;
  confirmNo: string;
  booker: BookerInfo;
  arrival: string; // YYYY-MM-DD
  departure: string; // YYYY-MM-DD
  nights: number;
  flags: StayFlags;
  rooms: BookingRoom[];
  services: BookingService[];
  postedServices: RoomService[];
  payment: PaymentSettings;
  statistics: StatisticsInfo;
  groupCode?: string;
  roomStates: Record<string, StoredRoomState>;
  registrationCard?: StoredRegistrationCard;
  guestProfiles?: Record<string, StoredGuestProfilePatch>;
  cancelReason?: string;
  updatedAt: string;
};

export type RoomMessage = {
  id: string;
  roomNumber: string;
  folio?: string;
  caller: string;
  clerk: string;
  timeEntered: string;
  cleared?: string;
  message: string;
};

export function isoToMapDate(iso: string): string {
  if (!iso || !iso.includes('-')) return formatMapDate(0);
  const [y, m, d] = iso.split('-');
  return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
}

export function mapDateToIso(mapDate?: string): string {
  if (!mapDate) return ROOM_MAP_HOTEL_DATE_ISO;
  if (/^\d{4}-\d{2}-\d{2}$/.test(mapDate)) return mapDate;
  const parts = mapDate.split('/');
  if (parts.length !== 3) return ROOM_MAP_HOTEL_DATE_ISO;
  const [d, m, rawY] = parts;
  const y = rawY.length === 2 ? `20${rawY}` : rawY;
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

export function mapDateToShort(mapDate: string): string {
  if (!mapDate) return '';
  if (mapDate.length === 8 && mapDate[2] === '/' && mapDate[5] === '/') return mapDate;
  return mapDate.slice(0, 6) + mapDate.slice(8);
}

export function resolveFoStatus(
  arrivalIso: string,
  departureIso: string,
  checkedIn: boolean
): RoomMapStatus {
  if (checkedIn) {
    return departureIso <= ROOM_MAP_HOTEL_DATE_ISO ? 'Due Out' : 'In House';
  }
  return arrivalIso <= ROOM_MAP_HOTEL_DATE_ISO ? 'Expected Arrival' : 'Reservation';
}

export function loadRoomsStore(): MapRoom[] {
  if (typeof window === 'undefined') return mapRooms;
  try {
    const raw = window.localStorage.getItem(ROOMS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MapRoom[]) : mapRooms;
  } catch {
    return mapRooms;
  }
}

export function saveRoomsStore(rooms: MapRoom[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
  } catch {
    // ignore storage quota errors
  }
}

export function loadBookingsStore(): Record<string, StoredBooking> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredBooking>) : {};
  } catch {
    return {};
  }
}

export function saveBookingsStore(bookings: Record<string, StoredBooking>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // ignore storage quota errors
  }
}

export function loadMessagesStore(): Record<string, RoomMessage[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MESSAGES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, RoomMessage[]>) : {};
  } catch {
    return {};
  }
}

export function saveMessagesStore(messages: Record<string, RoomMessage[]>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // ignore storage quota errors
  }
}

function getSeq(): { folio: number; confirm: number } {
  const fallback = { folio: 172366, confirm: 1089100 };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(SEQ_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as { folio: number; confirm: number }) : fallback;
  } catch {
    return fallback;
  }
}

export function peekNextFolio(): { folio: string; confirmNo: string } {
  const seq = getSeq();
  return { folio: String(seq.folio + 1), confirmNo: String(seq.confirm + 1) };
}

export function allocateNextFolio(): { folio: string; confirmNo: string } {
  const seq = getSeq();
  const next = { folio: seq.folio + 1, confirm: seq.confirm + 1 };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SEQ_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return { folio: String(next.folio), confirmNo: String(next.confirm) };
}

export function resetRoomMapStore(): MapRoom[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(ROOMS_STORAGE_KEY);
      window.localStorage.removeItem(BOOKINGS_STORAGE_KEY);
      window.localStorage.removeItem(MESSAGES_STORAGE_KEY);
      window.localStorage.removeItem(SEQ_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return mapRooms;
}

function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export function findRoomConflict(
  rooms: MapRoom[],
  roomNumber: string,
  arrivalIso: string,
  departureIso: string,
  excludeConfirmNo?: string
): MapRoom | null {
  if (!roomNumber) return null;
  const target = rooms.find((r) => r.number === roomNumber);
  if (!target) return null;

  if (target.status === 'Out of Order' || target.status === 'Out of Inventory') {
    if (target.blockFrom && target.blockTo) {
      const bStart = mapDateToIso(target.blockFrom);
      const bEnd = mapDateToIso(target.blockTo);
      if (rangesOverlap(arrivalIso, departureIso, bStart, bEnd) || arrivalIso === bStart) {
        return target;
      }
    } else {
      return target;
    }
  }

  if (target.status !== 'Vacant' && target.confirmNo !== excludeConfirmNo) {
    const rStart = mapDateToIso(target.arrival);
    const rEnd = mapDateToIso(target.departure);
    if (rangesOverlap(arrivalIso, departureIso, rStart, rEnd) || arrivalIso === rStart) {
      return target;
    }
  }

  return null;
}

export function getAvailableRoomTypes(
  rooms: MapRoom[],
  arrivalIso: string,
  departureIso: string,
  excludeConfirmNo?: string
): RoomType[] {
  return roomTypes.map((type) => {
    const freeNumbers = rooms
      .filter(
        (r) =>
          r.roomType.code === type.code &&
          !findRoomConflict(rooms, r.number, arrivalIso, departureIso, excludeConfirmNo)
      )
      .map((r) => r.number);
    return {
      ...type,
      available: freeNumbers.length,
      roomNumbers: freeNumbers.length > 0 ? freeNumbers : type.roomNumbers
    };
  });
}

function footerStateForRoomStatus(status: RoomMapStatus, isArrivingToday: boolean): FooterState {
  if (status === 'Due Out') return 'due-out';
  if (status === 'In House') return isArrivingToday ? 'check-in' : 'in-house';
  return 'arriving-today';
}

export function buildLiveBookingDetail(
  room: MapRoom,
  roomsList: MapRoom[],
  bookings: Record<string, StoredBooking>
): BookingDetail {
  const stored = room.confirmNo ? bookings[room.confirmNo] : undefined;

  if (!stored) {
    const fallback = buildRoomMapDetail(room, roomsList);
    const isToday = mapDateToIso(room.arrival) === ROOM_MAP_HOTEL_DATE_ISO;
    return {
      ...fallback,
      footerState: footerStateForRoomStatus(room.status, isToday)
    };
  }

  const arrivalShort = mapDateToShort(isoToMapDate(stored.arrival));
  const departureShort = mapDateToShort(isoToMapDate(stored.departure));
  const totals = computeTotals(
    stored.rooms,
    stored.services,
    stored.arrival,
    stored.nights,
    stored.payment,
    stored.flags
  );

  const mappedServices = stored.services.map((s) => ({
    id: s.id,
    name: s.name,
    date: mapDateToShort(isoToMapDate(s.startDate)),
    qty: s.quantity,
    amount: serviceLineTotal(s, stored.arrival, stored.nights),
    consumed: room.status === 'In House' || room.status === 'Due Out'
  }));

  const allRoomServices: RoomService[] = [...mappedServices, ...(stored.postedServices ?? [])];

  const resolveGuestProfile = (name: string): GuestProfile => {
    const base = guestProfileFor(name, 'VN');
    const patch = stored.guestProfiles?.[base.id];
    if (!patch) return base;
    return {
      ...base,
      ...patch,
      photos: patch.photos ?? base.photos
    };
  };

  const stayRooms: StayRoom[] = stored.rooms.map((r, idx) => {
    const state = stored.roomStates[r.id] ?? stored.roomStates[r.roomNumber] ?? 'Booked';
    const stayStatus: StayRoom['status'] =
      state === 'In House'
        ? 'In House'
        : state === 'Due Out'
        ? 'Due Out'
        : state === 'Cancelled'
        ? 'Cancelled'
        : 'Booked';
    const roomObj = roomsList.find((x) => x.number === r.roomNumber);
    const typeMeta = roomTypes.find((t) => t.code === r.typeCode);
    const guests = r.guests
      .filter((g) => g.name.trim())
      .map((g) => resolveGuestProfile(g.name.trim()));

    if (guests.length === 0 && stored.booker.name.trim()) {
      guests.push(resolveGuestProfile(stored.booker.name.trim()));
    }

    const roomCharge = stored.flags.complimentary || stored.flags.houseUse ? 0 : r.rate * stored.nights;

    return {
      id: r.id,
      roomNo: r.roomNumber || 'Unassigned',
      typeCode: r.typeCode,
      typeName: typeMeta?.name ?? r.typeCode,
      status: stayStatus,
      arrival: `${arrivalShort} 14:00`,
      departure: `${departureShort} 12:00`,
      nights: stored.nights,
      adults: r.adults,
      children: r.children,
      roomCharge,
      rateCode: r.rateCode,
      services: idx === 0 ? allRoomServices : [],
      guests,
      tags: roomObj?.tags ?? []
    };
  });

  const identification = stayRooms
    .flatMap((sr) => sr.guests)
    .filter((g, index, arr) => arr.findIndex((x) => x.id === g.id) === index)
    .map((g) => ({ ...g, photoSlots: Math.max(1, 2 - g.photos.length) }));

  if (identification.length === 0) {
    const fallbackGuest = resolveGuestProfile(stored.booker.name || 'Guest');
    identification.push({ ...fallbackGuest, photoSlots: Math.max(1, 2 - fallbackGuest.photos.length) });
  }

  const postedTotal = (stored.postedServices ?? []).reduce((sum, s) => sum + s.amount, 0);
  const serviceTotal = totals.services + postedTotal;
  const grandTotal = totals.grand + postedTotal;
  const consumedCount = allRoomServices.filter((s) => s.consumed).length;
  const consumedTotal = allRoomServices.filter((s) => s.consumed).reduce((sum, s) => sum + s.amount, 0);

  return {
    confirm: stored.confirmNo,
    reference: `#${stored.folio}`,
    status: stored.cancelReason ? 'Cancelled' : stored.booker.status,
    roomNo: room.number,
    isGroup: stored.rooms.length > 1,
    groupCode: stored.groupCode ?? '-',
    checkinOnline: false,
    confidential: stored.flags.confidential,
    booker: {
      name: stored.booker.name || 'Walk-In Guest',
      phone: stored.booker.phone || 'No phone number',
      company: stored.booker.company || 'Individual',
      note: stored.booker.notes || 'No special note from the booker.'
    },
    registrationCard:
      stored.registrationCard?.signed && stored.registrationCard.signatureUrl
        ? {
            signed: true,
            label: 'Signed by guest',
            signatureUrl: stored.registrationCard.signatureUrl,
            signedBy: stored.registrationCard.signedBy ?? identification[0]?.displayName ?? stored.booker.name,
            signedAt: stored.registrationCard.signedAt ?? `${arrivalShort} 14:00`
          }
        : { signed: false, label: 'Not signed yet' },
    stay: { sameDates: true },
    rooms: stayRooms,
    identification,
    rate: {
      rateCodes: stayRooms.reduce<{ code: string; rooms: string[] }[]>((codes, sr) => {
        const existing = codes.find((entry) => entry.code === sr.rateCode);
        if (existing) existing.rooms.push(sr.roomNo);
        else codes.push({ code: sr.rateCode, rooms: [sr.roomNo] });
        return codes;
      }, []),
      breakdownAmount: formatVnd(totals.rooms)
    },
    totals: {
      rooms: stayRooms.length,
      guests: stayRooms.reduce((sum, sr) => sum + Math.max(1, sr.guests.length), 0),
      roomTotal: totals.rooms,
      serviceTotal,
      total: grandTotal,
      folioBalance: totals.rooms + consumedTotal - totals.discount,
      consumedServices: consumedCount
    },
    payment: [
      { label: 'No Post', value: stored.payment.noPost },
      { label: 'NETT Rate', value: stored.flags.nett },
      { label: "Don't Print Rate", value: stored.flags.dontPrintRate },
      { label: 'Rate Override', value: stored.rooms.some((r) => r.override) },
      { label: 'Update ExRate at C/I', value: stored.payment.updateExRate },
      { label: 'Meal/Code/#A/C', value: stored.payment.mealCode }
    ],
    paymentInfo: {
      method: stored.payment.method || 'Credit Card',
      externalId: stored.payment.externalId || undefined,
      currency: stored.payment.currency || 'VND',
      exchangeRate: stored.payment.exchangeRate || '1',
      discountType: stored.payment.discountType,
      discount: stored.payment.discount || '0',
      discountAmount: totals.discount
    },
    footerState: footerStateForRoomStatus(room.status, stored.arrival === ROOM_MAP_HOTEL_DATE_ISO),
    seller: {
      marketBusiness: stored.statistics.marketSegment || 'Corporate',
      marketChannel: stored.statistics.bookingSource || 'Direct - Phone',
      subSegment: stored.statistics.subSegment || 'FIT'
    }
  };
}

export function seedEditableBookingFromRoom(room: MapRoom, roomsList: MapRoom[]): StoredBooking {
  const arrivalIso = mapDateToIso(room.arrival);
  const departureIso = mapDateToIso(room.departure);
  const nights = Math.max(1, nightsBetween(arrivalIso, departureIso));
  const typeMeta = roomTypes.find((t) => t.code === room.roomType.code) ?? roomTypes[0];
  const groupRooms = room.groupCode
    ? [room, ...roomsList.filter((r) => r.groupCode === room.groupCode && r.number !== room.number)]
    : [room];

  const bookingRooms: BookingRoom[] = groupRooms.map((r) => {
    const rt = roomTypes.find((t) => t.code === r.roomType.code) ?? typeMeta;
    const guestName = r.guestName ?? r.guest ?? '';
    return {
      id: `rm-${r.number}`,
      typeCode: rt.code,
      roomNumber: r.number,
      adults: r.adults ?? Math.max(1, r.pax || 1),
      children: r.children ?? 0,
      guests: [{ id: `g-${r.number}-1`, type: 'adult', name: guestName }],
      rateCode: 'BAR',
      override: false,
      rate: rt.rate
    };
  });

  const roomStates: Record<string, StoredRoomState> = {};
  groupRooms.forEach((r) => {
    const state: StoredRoomState =
      r.status === 'In House'
        ? 'In House'
        : r.status === 'Due Out'
        ? 'Due Out'
        : 'Booked';
    roomStates[`rm-${r.number}`] = state;
  });

  return {
    folio: room.folio ?? room.confirmNo ?? '172366',
    confirmNo: room.confirmNo ?? '1089001',
    booker: {
      name: room.guestName ?? room.guest ?? '',
      status: 'Definite',
      phone: '',
      email: '',
      company: room.company ?? 'Individual',
      address: '',
      notes: room.foNote ?? ''
    },
    arrival: arrivalIso,
    departure: departureIso > arrivalIso ? departureIso : ROOM_MAP_HOTEL_DATE_ISO,
    nights,
    flags: { ...initialStayFlags, confidential: room.confidential },
    rooms: bookingRooms,
    services: [],
    postedServices: [],
    payment: { ...initialPayment },
    statistics: { ...initialStatistics },
    groupCode: room.groupCode,
    roomStates,
    updatedAt: new Date().toISOString()
  };
}
