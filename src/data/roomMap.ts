import { roomTagCatalog, type HkState } from './worksheet';
import {
  buildBookingDetail,
  reservationRows,
  type BookingDetail,
  type ReservationRow,
  type StayRoom } from
'./reservations';
import { guestProfileFor } from './guests';

/** Each room carries exactly one Front Office status for the hotel date. */
export type RoomMapStatus =
'Reservation' |
'Expected Arrival' |
'In House' |
'Due Out' |
'Vacant' |
'Out of Order' |
'Out of Inventory';

export type MapRoomType = {code: string;name: string;};

export type MapRoom = {
  number: string;
  floor: string;
  roomType: MapRoomType;
  hkState: HkState;
  status: RoomMapStatus;
  confirmNo?: string;
  /** Lead guest, title + upper-case name like the Worksheet ("Mr TRAN MINH TRI"). */
  guest?: string;
  /** Lead guest name without title — used to build the booking detail. */
  guestName?: string;
  /** A guest in the room has a birthday on the hotel date. */
  birthday: boolean;
  /** Guest asked for their stay to be kept confidential. */
  confidential: boolean;
  pax: number;
  arrival?: string;
  departure?: string;
  tagCount: number;
  /** Room tags (No Noise, DND, Baby Cot…) — shown in the booking panel. */
  tags: string[];
  /** Group booking code when the room belongs to a group. */
  groupCode?: string;
  specialRequest: boolean;
  vip: boolean;
  messages: number;
  /** Reason shown on out-of-order / out-of-inventory rooms. */
  blockReason?: string;
  folio?: string;
  company?: string;
  adults?: number;
  children?: number;
  nights?: number;
  blockFrom?: string;
  blockTo?: string;
  foNote?: string;
};

export const ROOM_MAP_HOTEL_DATE_ISO = '2026-03-07';
export const ROOM_MAP_HOTEL_DATE_DISPLAY = '07/03/2026';

export const roomMapFloors = ['Floor 3', 'Floor 5', 'Floor 6', 'Floor 7', 'Floor 8', 'Floor 9', 'Floor 10', 'Floor 11', 'Floor 12'];

export const mapRoomTypes: MapRoomType[] = [
{ code: 'PRD', name: 'Premier Riverview Double' },
{ code: 'DLD', name: 'Deluxe Double' },
{ code: 'PRT', name: 'Premier Riverview Twin' },
{ code: 'DLT', name: 'Deluxe Twin' },
{ code: 'EXS', name: 'Executive Suite' }];


const guestNames: {title: string;name: string;}[] = [
{ title: 'Mr', name: 'TRAN MINH TRI' },
{ title: 'Ms', name: 'NGUYEN THU HUYEN' },
{ title: 'Ms', name: 'LILAS NGUYEN' },
{ title: 'Mr', name: 'DAVID MILLER' },
{ title: 'Mrs', name: 'HOANG LAN' },
{ title: 'Mr', name: 'KENJI TANAKA' },
{ title: 'Mr', name: 'LE VAN NGUYEN' },
{ title: 'Ms', name: 'ANNA SCHMIDT' },
{ title: 'Mr', name: 'PHAM TIEN' },
{ title: 'Mrs', name: 'SOPHIE MARTIN' },
{ title: 'Mr', name: 'JAMES CARTER' },
{ title: 'Ms', name: 'TRAN MAI' }];

const blockReasons = ['A/C repair', 'Renovation', 'Plumbing', 'Deep cleaning', 'Owner use'];
const hkCycle: HkState[] = ['Dirty', 'Clean', 'Inspected', 'Dirty', 'TouchUp', 'Clean', 'Dirty', 'Inspected'];

const hotelDate = new Date(2026, 2, 7);

/** Same dd/mm/yyyy format as the Worksheet. */
export function formatMapDate(offset: number) {
  const date = new Date(hotelDate);
  date.setDate(date.getDate() + offset);
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
}

const statusCycle: RoomMapStatus[] = [
'In House',
'Expected Arrival',
'Vacant',
'In House',
'Due Out',
'Reservation',
'In House',
'Out of Order',
'Expected Arrival',
'Vacant',
'In House',
'Due Out',
'Reservation',
'Out of Inventory',
'In House',
'Vacant',
'Expected Arrival'];


function buildRooms(): MapRoom[] {
  const rooms: MapRoom[] = [];
  let seed = 0;
  roomMapFloors.forEach((floor) => {
    const level = floor.replace('Floor ', '');
    const count = level === '3' ? 6 : 8;
    for (let slot = 1; slot <= count; slot += 1) {
      seed += 1;
      const status = statusCycle[seed * 5 % statusCycle.length];
      const blocked = status === 'Out of Order' || status === 'Out of Inventory';
      const staying = status === 'In House' || status === 'Due Out';
      const booked = staying || status === 'Expected Arrival' || status === 'Reservation';

      const arrivalOffset =
      status === 'In House' ? -(1 + seed % 3) : status === 'Due Out' ? -(1 + seed % 2) : status === 'Reservation' ? 1 + seed % 3 : 0;
      const departureOffset =
      status === 'Due Out' ? 0 : arrivalOffset + 1 + seed % 3;

      const tagCount = booked && seed % 3 !== 1 ? 1 + seed % 3 : 0;
      const tags = Array.from(
        { length: tagCount },
        (_, index) => roomTagCatalog[(seed * 2 + index * 3) % roomTagCatalog.length]
      ).filter((tag, index, list) => list.indexOf(tag) === index);

      rooms.push({
        number: `${level}${String(slot).padStart(2, '0')}`,
        floor,
        roomType: mapRoomTypes[seed % mapRoomTypes.length],
        hkState: blocked ? 'Dirty' : status === 'Vacant' && seed % 3 === 0 ? 'Inspected' : hkCycle[seed % hkCycle.length],
        status,
        confirmNo: booked ? String(173800 + seed * 37 % 900) : undefined,
        guest: booked ?
        `${guestNames[seed % guestNames.length].title} ${guestNames[seed % guestNames.length].name}` :
        undefined,
        guestName: booked ? guestNames[seed % guestNames.length].name : undefined,
        birthday: booked && seed % 8 === 3,
        confidential: booked && seed % 10 === 6,
        pax: booked ? 1 + (seed % 3 === 0 ? 2 : 1) : 0,
        arrival: booked ? formatMapDate(arrivalOffset) : undefined,
        departure: booked ? formatMapDate(departureOffset) : undefined,
        tagCount: tags.length,
        tags,
        specialRequest: booked && seed % 6 === 2,
        vip: booked && seed % 9 === 4,
        messages: staying && seed % 7 === 3 ? 1 + seed % 2 : 0,
        blockReason: blocked ? blockReasons[seed % blockReasons.length] : undefined
      });
    }
  });
  return rooms;
}

/** Sample group bookings: the first few booked rooms on a floor share one group. */
const groupPlans = [
{ code: 'GRP-TOUR-218', floor: 'Floor 5', size: 4 },
{ code: 'GRP-MICE-305', floor: 'Floor 8', size: 3 },
{ code: 'GRP-WED-112', floor: 'Floor 10', size: 3 }];


function assignGroups(rooms: MapRoom[]): MapRoom[] {
  groupPlans.forEach((plan) => {
    rooms.
    filter((room) => room.floor === plan.floor && hasBooking(room)).
    slice(0, plan.size).
    forEach((room) => {
      room.groupCode = plan.code;
    });
  });
  return rooms;
}

export const mapRooms: MapRoom[] = assignGroups(buildRooms());

export const roomMapStatuses: RoomMapStatus[] = [
'Reservation',
'Expected Arrival',
'In House',
'Due Out',
'Vacant',
'Out of Order',
'Out of Inventory'];


/** One tone per status: text colour, left accent line and the soft panel used by the card view. */
export const statusStyles: Record<RoomMapStatus, {text: string;accent: string;panel: string;short: string;}> = {
  Reservation: { text: 'text-[#8c6635]', accent: 'bg-[#8c6635]', panel: 'bg-[#8c6635]/10', short: 'RSV' },
  'Expected Arrival': { text: 'text-teal-700', accent: 'bg-teal-500', panel: 'bg-teal-50', short: 'ARR' },
  'In House': { text: 'text-brand-700', accent: 'bg-brand', panel: 'bg-brand-50', short: 'IH' },
  'Due Out': { text: 'text-[#d6407e]', accent: 'bg-[#f472a2]', panel: 'bg-[#f472a2]/10', short: 'DUE' },
  Vacant: { text: 'text-slate-500', accent: 'bg-slate-300', panel: 'bg-slate-50', short: 'VAC' },
  'Out of Order': { text: 'text-rose-600', accent: 'bg-rose-400', panel: 'bg-slate-100', short: 'OOO' },
  'Out of Inventory': { text: 'text-slate-600', accent: 'bg-slate-500', panel: 'bg-slate-100', short: 'OOI' }
};

export function isBlocked(room: MapRoom) {
  return room.status === 'Out of Order' || room.status === 'Out of Inventory';
}

export function hasBooking(room: MapRoom) {
  return Boolean(room.confirmNo && (room.guestName || room.guest));
}

const toShortDate = (value: string) => {
  if (!value) return '';
  if (value.length === 8 && value[2] === '/' && value[5] === '/') return value;
  return value.slice(0, 6) + value.slice(8);
};

const rowStatus: Partial<Record<RoomMapStatus, {sts: ReservationRow['sts'];counter: string;}>> = {
  Reservation: { sts: 'ARR', counter: 'arriving-today' },
  'Expected Arrival': { sts: 'ARR', counter: 'check-in' },
  'In House': { sts: 'IH', counter: 'in-house' },
  'Due Out': { sts: 'DO', counter: 'due-out' }
};

/** Booking detail for a Room Map card — reuses the Reservation detail builder so the panel is identical. */
export function buildRoomMapDetail(room: MapRoom, allRooms: MapRoom[] = mapRooms): BookingDetail {
  const base = reservationRows[Number(room.number) % reservationRows.length];
  const status = rowStatus[room.status] ?? { sts: 'ARR' as const, counter: 'arriving-today' };
  const arrival = toShortDate(room.arrival ?? formatMapDate(0));
  const departure = toShortDate(room.departure ?? formatMapDate(1));
  const mates = groupMates(room, allRooms);
  const row: ReservationRow = {
    ...base,
    sts: status.sts,
    conf: room.confirmNo ?? base.conf,
    folio: room.folio ?? base.folio,
    name: room.guestName ?? room.guest ?? base.name,
    room: room.number,
    type: room.roomType.code,
    typeName: room.roomType.name,
    arrival,
    departure,
    company: room.company ?? base.company,
    group: room.groupCode ?? '-',
    groupRooms: mates.map(toStayRoom),
    counters: [status.counter],
    guests: [
    {
      name: room.guestName ?? room.guest ?? base.name,
      arrival,
      departure,
      company: room.company ?? base.company,
      bkSts: base.bkSts,
      bookTime: base.bookTime
    }]

  };
  const detail = buildBookingDetail(row);
  const leadGuestId = detail.rooms[0]?.guests[0]?.id;
  const tagsByRoom = new Map([room, ...mates].map((entry) => [entry.number, entry.tags]));
  return {
    ...detail,
    // Tags live on each room card, so a group shows the right tags per room.
    rooms: detail.rooms.map((stayRoom) => ({ ...stayRoom, tags: tagsByRoom.get(stayRoom.roomNo) ?? [] })),
    payment: [
      { label: 'No Post', value: false },
      { label: 'NETT Rate', value: false },
      { label: "Don't Print Rate", value: false },
      { label: 'Rate Override', value: false },
      { label: 'Update ExRate at C/I', value: false },
      { label: 'Meal/Code/#A/C', value: false }
    ],
    paymentInfo: {
      method: 'Credit Card',
      currency: 'VND',
      exchangeRate: '1',
      discountType: 'percent',
      discount: '0',
      discountAmount: 0
    },
    confidential: room.confidential,
    birthdayGuestIds: room.birthday && leadGuestId ? [leadGuestId] : []
  };
}

/** Other rooms of the same group booking, in room-number order. */
export function groupMates(room: MapRoom, allRooms: MapRoom[] = mapRooms): MapRoom[] {
  if (!room.groupCode) return [];
  return allRooms.filter((entry) => entry.groupCode === room.groupCode && entry.number !== room.number);
}

const parseMapDate = (value: string) => {
  const parts = value.split('/').map(Number);
  const [day, month, rawYear] = parts;
  const year = rawYear < 100 ? 2000 + rawYear : rawYear;
  return new Date(year, month - 1, day);
};

const stayStatus: Partial<Record<RoomMapStatus, StayRoom['status']>> = {
  'In House': 'In House',
  'Due Out': 'Due Out'
};

function toStayRoom(room: MapRoom): StayRoom {
  const arrival = room.arrival ?? formatMapDate(0);
  const departure = room.departure ?? formatMapDate(1);
  const nights = Math.max(
    1,
    Math.round((parseMapDate(departure).getTime() - parseMapDate(arrival).getTime()) / 86_400_000)
  );
  return {
    id: `map-${room.number}`,
    roomNo: room.number,
    typeCode: room.roomType.code,
    typeName: room.roomType.name,
    status: stayStatus[room.status] ?? 'Booked',
    arrival: `${toShortDate(arrival)} 14:00`,
    departure: `${toShortDate(departure)} 12:00`,
    nights,
    adults: Math.max(1, room.pax),
    children: 0,
    roomCharge: 2_400_000 * nights,
    rateCode: `${room.roomType.code}-GRP`,
    services: [],
    guests: room.guestName ? [guestProfileFor(room.guestName)] : [],
    tags: room.tags
  };
}

export const roomMapActions = [
'Check in',
'Assign room',
'Room move',
'Change HK status',
'Post charge',
'View folio',
'Guest messages'];