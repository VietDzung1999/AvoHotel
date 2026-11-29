export type InspectionStatus = 'Requested' | 'In Processing' | 'Completed' | 'Confirmed' | 'Cancelled';

export type ChecklistResult = 'ok' | 'fail' | null;

export type ChecklistItem = {
  id: string;
  label: string;
  hint: string;
  okLabel: string;
  result: ChecklistResult;
  note: string | null;
};

export type TimelineEntry = {
  time: string;
  title: string;
  actor: string | null;
  done: boolean;
};

export type InspectionRequest = {
  id: string;
  room: string;
  rooms: string[];
  groupName: string | null;
  guest: string;
  roomType: string;
  folio: string;
  confirmation: string;
  guests: number;
  floor: string;
  status: InspectionStatus;
  requestedAt: string;
  requestTime: string;
  requestedBy: string;
  hkStaff: string | null;
  startTime: string | null;
  completedTime: string | null;
  confirmedTime: string | null;
  cancelledTime?: string | null;
  hkRemark: string | null;
  checklist: ChecklistItem[];
  timeline: TimelineEntry[];
  /** Housekeeping has seen this incoming request / cancellation. */
  hkAcknowledged: boolean;
};

export const inspectionStatusStyles: Record<InspectionStatus, {chip: string;dot: string;short: string;}> = {
  Requested: { chip: 'bg-amber-50 text-amber-600', dot: 'bg-amber-500', short: 'REQ' },
  'In Processing': { chip: 'bg-brand-50 text-brand', dot: 'bg-brand', short: 'PROG' },
  Completed: { chip: 'bg-emerald-50 text-emerald-600', dot: 'bg-emerald-500', short: 'DONE' },
  Confirmed: { chip: 'bg-slate-100 text-ink', dot: 'bg-slate-400', short: 'CONF' },
  Cancelled: { chip: 'bg-slate-100 text-ink-muted', dot: 'bg-slate-300', short: 'CANC' }
};

export const checklistTemplate: ChecklistItem[] = [
{
  id: 'amenities',
  label: 'Amenities',
  hint: 'Check room amenities are complete',
  okLabel: 'OK',
  result: null,
  note: null
},
{ id: 'minibar', label: 'Mini Bar', hint: 'Verify minibar consumption', okLabel: 'OK', result: null, note: null },
{
  id: 'lost-found',
  label: 'Lost & Found',
  hint: 'Search for guest belongings',
  okLabel: 'OK',
  result: null,
  note: null
},
{
  id: 'damage',
  label: 'Room Damage',
  hint: 'Inspect the room for damage',
  okLabel: 'No Damage',
  result: null,
  note: null
},
{
  id: 'cleanliness',
  label: 'Room Cleanliness',
  hint: 'Rate the overall cleanliness',
  okLabel: 'Clean',
  result: null,
  note: null
}];


export const hkStaffList = ['Rose', 'Linda', 'Tuan', 'Hanh'];
export const inspectionFloors = ['All Floors', 'Floor 3', 'Floor 5', 'Floor 6', 'Floor 7', 'Floor 9', 'Floor 10'];
export const inspectionTimes = ['Today', 'Yesterday', 'This week'];
export const requestors = ['All Requestors', 'SML (FO)', 'AIV (FO)', 'THU (FO)', 'LAN (FO)'];

const passedChecklist = checklistTemplate.map((item) => ({ ...item, result: 'ok' as const }));

export function findingsOf(request: InspectionRequest) {
  return request.checklist.filter((item) => item.result === 'fail').length;
}

/** Status wording differs per audience: housekeeping tracks its own hand-off state. */
export function statusLabel(request: InspectionRequest, _variant: 'fo' | 'hk' = 'fo') {
  if (request.status === 'In Processing') return 'In Progress';
  return request.status;
}

export function statusShort(request: InspectionRequest) {
  /** Completed keeps its full wording so no screen size shows a cryptic "Done". */
  if (request.status === 'Completed') return 'Completed';
  return inspectionStatusStyles[request.status].short;
}

/** Timeline stamps are stored as "10:15 AM 07/03"; details use "07/03/2026 10:15 AM". */
export function formatStamp(time: string) {
  const match = time.match(/^(\d{1,2}:\d{2}\s?(?:AM|PM))\s+(\d{2}\/\d{2})$/);
  return match ? `${match[2]}/2026 ${match[1]}` : time;
}

export const initialRequests: InspectionRequest[] = [
{
  id: 'req-1002',
  room: '1002',
  rooms: ['1002'],
  groupName: null,
  guest: 'AGODA B2C',
  roomType: 'Deluxe King',
  folio: '173723',
  confirmation: '1099427',
  guests: 2,
  floor: 'Floor 10',
  status: 'Completed',
  requestedAt: '07/03/2026 10:15 AM',
  requestTime: '10:15 AM',
  requestedBy: 'SML (FO)',
  hkStaff: 'Rose',
  startTime: '07/03/2026 10:18 AM',
  completedTime: '07/03/2026 10:22 AM',
  confirmedTime: null,
  hkRemark: 'Room is ready for checkout.',
  checklist: passedChecklist,
  timeline: [
  { time: '10:15 AM 07/03', title: 'FO sent inspection request', actor: 'SML', done: true },
  { time: '10:18 AM 07/03', title: 'Inspection started', actor: 'Rose', done: true },
  { time: '10:22 AM 07/03', title: 'Inspection completed · no findings', actor: 'Rose', done: true }],

  hkAcknowledged: true
},
{
  id: 'req-1102',
  room: '1102',
  rooms: ['1102'],
  groupName: null,
  guest: '6009574017',
  roomType: 'Deluxe Double',
  folio: '173755',
  confirmation: '1099497',
  guests: 3,
  floor: 'Floor 9',
  status: 'Completed',
  requestedAt: '07/03/2026 09:55 AM',
  requestTime: '09:55 AM',
  requestedBy: 'AIV (FO)',
  hkStaff: 'Tuan',
  startTime: '07/03/2026 10:03 AM',
  completedTime: '07/03/2026 10:17 AM',
  confirmedTime: null,
  hkRemark: 'Minibar items missing, please post charges before checkout.',
  checklist: checklistTemplate.map((item) =>
  item.id === 'minibar' ?
  { ...item, result: 'fail' as const, note: '2 bottles of water and 1 beer consumed, not posted.' } :
  { ...item, result: 'ok' as const }
  ),
  timeline: [
  { time: '09:55 AM 07/03', title: 'FO sent inspection request', actor: 'AIV', done: true },
  { time: '10:03 AM 07/03', title: 'Inspection started', actor: 'Tuan', done: true },
  { time: '10:17 AM 07/03', title: 'Inspection completed · 1 finding', actor: 'Tuan', done: true }],

  hkAcknowledged: true
},
{
  id: 'req-1005',
  room: '1005',
  rooms: ['1005'],
  groupName: null,
  guest: 'Tri Minh',
  roomType: 'Deluxe Twin',
  folio: '173732',
  confirmation: '1099448',
  guests: 1,
  floor: 'Floor 10',
  status: 'In Processing',
  requestedAt: '07/03/2026 10:18 AM',
  requestTime: '10:18 AM',
  requestedBy: 'SML (FO)',
  hkStaff: 'Linda',
  startTime: '07/03/2026 10:24 AM',
  completedTime: null,
  confirmedTime: null,
  hkRemark: null,
  checklist: checklistTemplate.map((item) =>
  item.id === 'amenities' || item.id === 'minibar' ? { ...item, result: 'ok' as const } : { ...item }
  ),
  timeline: [
  { time: '10:18 AM 07/03', title: 'FO sent inspection request', actor: 'SML', done: true },
  { time: '10:24 AM 07/03', title: 'Inspection started', actor: 'Linda', done: true },
  { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

  hkAcknowledged: true
},
{
  id: 'req-1205',
  room: '1205',
  rooms: ['1205'],
  groupName: null,
  guest: 'Pham Quoc',
  roomType: 'Superior King',
  folio: '173785',
  confirmation: '1099567',
  guests: 2,
  floor: 'Floor 7',
  status: 'In Processing',
  requestedAt: '07/03/2026 10:21 AM',
  requestTime: '10:21 AM',
  requestedBy: 'LAN (FO)',
  hkStaff: 'Hanh',
  startTime: '07/03/2026 10:29 AM',
  completedTime: null,
  confirmedTime: null,
  hkRemark: null,
  checklist: checklistTemplate.map((item) =>
  item.id === 'amenities' ? { ...item, result: 'ok' as const } : { ...item }
  ),
  timeline: [
  { time: '10:21 AM 07/03', title: 'FO sent inspection request', actor: 'LAN', done: true },
  { time: '10:29 AM 07/03', title: 'Inspection started', actor: 'Hanh', done: true },
  { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

  hkAcknowledged: true
},
{
  id: 'req-group-exo',
  room: '1006',
  rooms: ['1006', '1007', '1008'],
  groupName: 'EXOTISSIMO · Group B',
  guest: 'EXOTISSIMO TRAVEL VIETNAM',
  roomType: 'Group booking · 3 rooms',
  folio: '173735',
  confirmation: '1099455',
  guests: 5,
  floor: 'Floor 10',
  status: 'In Processing',
  requestedAt: '07/03/2026 10:05 AM',
  requestTime: '10:05 AM',
  requestedBy: 'THU (FO)',
  hkStaff: 'Rose',
  startTime: '07/03/2026 10:12 AM',
  completedTime: null,
  confirmedTime: null,
  hkRemark: null,
  checklist: checklistTemplate.map((item) =>
  item.id === 'amenities' || item.id === 'lost-found' ? { ...item, result: 'ok' as const } : { ...item }
  ),
  timeline: [
  { time: '10:05 AM 07/03', title: 'FO sent group inspection request', actor: 'THU', done: true },
  { time: '10:12 AM 07/03', title: 'Inspection started', actor: 'Rose', done: true },
  { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

  hkAcknowledged: true
},
{
  id: 'req-1101',
  room: '1101',
  rooms: ['1101'],
  groupName: null,
  guest: 'Tri Minh',
  roomType: 'Premier Riverview T',
  folio: '173750',
  confirmation: '1099490',
  guests: 1,
  floor: 'Floor 9',
  status: 'Requested',
  requestedAt: '07/03/2026 09:58 AM',
  requestTime: '09:58 AM',
  requestedBy: 'THU (FO)',
  hkStaff: null,
  startTime: null,
  completedTime: null,
  confirmedTime: null,
  hkRemark: null,
  checklist: checklistTemplate,
  timeline: [
  { time: '09:58 AM 07/03', title: 'FO sent inspection request', actor: 'THU', done: true },
  { time: 'Pending', title: 'Inspection started', actor: null, done: false },
  { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

  hkAcknowledged: false
},
{
  id: 'req-1105',
  room: '1105',
  rooms: ['1105'],
  groupName: null,
  guest: 'TMR 175',
  roomType: 'Deluxe Twin',
  folio: '173762',
  confirmation: '1099518',
  guests: 2,
  floor: 'Floor 9',
  status: 'Requested',
  requestedAt: '07/03/2026 10:31 AM',
  requestTime: '10:31 AM',
  requestedBy: 'AIV (FO)',
  hkStaff: null,
  startTime: null,
  completedTime: null,
  confirmedTime: null,
  hkRemark: null,
  checklist: checklistTemplate,
  timeline: [
  { time: '10:31 AM 07/03', title: 'FO sent inspection request', actor: 'AIV', done: true },
  { time: 'Pending', title: 'Inspection started', actor: null, done: false },
  { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

  hkAcknowledged: false
},
{
  id: 'req-1009',
  room: '1009',
  rooms: ['1009'],
  groupName: null,
  guest: 'Le Nguyen',
  roomType: 'Deluxe King',
  folio: '173744',
  confirmation: '1099476',
  guests: 2,
  floor: 'Floor 10',
  status: 'Confirmed',
  requestedAt: '07/03/2026 09:30 AM',
  requestTime: '09:30 AM',
  requestedBy: 'SML (FO)',
  hkStaff: 'Linda',
  startTime: '07/03/2026 09:34 AM',
  completedTime: '07/03/2026 09:41 AM',
  confirmedTime: '07/03/2026 09:45 AM',
  hkRemark: 'Room clean, no findings.',
  checklist: passedChecklist,
  timeline: [
  { time: '09:30 AM 07/03', title: 'FO sent inspection request', actor: 'SML', done: true },
  { time: '09:34 AM 07/03', title: 'Inspection started', actor: 'Linda', done: true },
  { time: '09:41 AM 07/03', title: 'Inspection completed · no findings', actor: 'Linda', done: true },
  { time: '09:45 AM 07/03', title: 'Result confirmed by FO', actor: 'SML', done: true }],

  hkAcknowledged: true
},
{
  id: 'req-1202',
  room: '1202',
  rooms: ['1202'],
  groupName: null,
  guest: 'Tran Bao',
  roomType: 'Premier Riverview D',
  folio: '173779',
  confirmation: '1099553',
  guests: 1,
  floor: 'Floor 8',
  status: 'Confirmed',
  requestedAt: '07/03/2026 09:12 AM',
  requestTime: '09:12 AM',
  requestedBy: 'LAN (FO)',
  hkStaff: 'Tuan',
  startTime: '07/03/2026 09:15 AM',
  completedTime: '07/03/2026 09:26 AM',
  confirmedTime: '07/03/2026 09:33 AM',
  hkRemark: 'Minibar charges posted by cashier.',
  checklist: checklistTemplate.map((item) =>
  item.id === 'minibar' ?
  { ...item, result: 'fail' as const, note: '1 can of soda consumed.' } :
  { ...item, result: 'ok' as const }
  ),
  timeline: [
  { time: '09:12 AM 07/03', title: 'FO sent inspection request', actor: 'LAN', done: true },
  { time: '09:15 AM 07/03', title: 'Inspection started', actor: 'Tuan', done: true },
  { time: '09:26 AM 07/03', title: 'Inspection completed · 1 finding', actor: 'Tuan', done: true },
  { time: '09:33 AM 07/03', title: 'Result confirmed by FO', actor: 'LAN', done: true }],

  hkAcknowledged: true
},
{
  id: 'req-1103',
  room: '1103',
  rooms: ['1103'],
  groupName: null,
  guest: 'Walkin',
  roomType: 'Deluxe Twin',
  folio: '173756',
  confirmation: '1099504',
  guests: 1,
  floor: 'Floor 9',
  status: 'Cancelled',
  requestedAt: '07/03/2026 09:47 AM',
  requestTime: '09:47 AM',
  requestedBy: 'AIV (FO)',
  hkStaff: null,
  startTime: null,
  completedTime: null,
  confirmedTime: null,
  cancelledTime: '07/03/2026 09:52 AM',
  hkRemark: null,
  checklist: checklistTemplate,
  timeline: [
  { time: '09:47 AM 07/03', title: 'FO sent inspection request', actor: 'AIV', done: true },
  { time: '09:52 AM 07/03', title: 'Request cancelled by FO · guest extended stay', actor: 'AIV', done: true }],

  hkAcknowledged: true
},
{
  id: 'req-1204',
  room: '1204',
  rooms: ['1204'],
  groupName: null,
  guest: 'Expedia B2C',
  roomType: 'Superior King',
  folio: '173782',
  confirmation: '1099560',
  guests: 2,
  floor: 'Floor 7',
  status: 'Cancelled',
  requestedAt: '07/03/2026 08:58 AM',
  requestTime: '08:58 AM',
  requestedBy: 'THU (FO)',
  hkStaff: null,
  startTime: null,
  completedTime: null,
  confirmedTime: null,
  cancelledTime: '07/03/2026 09:04 AM',
  hkRemark: null,
  checklist: checklistTemplate,
  timeline: [
  { time: '08:58 AM 07/03', title: 'FO sent inspection request', actor: 'THU', done: true },
  { time: '09:04 AM 07/03', title: 'Request cancelled by FO · late checkout approved', actor: 'THU', done: true }],

  hkAcknowledged: false
}];


const statusOrder: Record<InspectionStatus, number> = {
  Completed: 0,
  'In Processing': 1,
  Requested: 2,
  Confirmed: 3,
  Cancelled: 4
};

/** New housekeeping results float to the top; confirmed and cancelled work sinks to the bottom. */
export function sortForQueue(requests: InspectionRequest[]) {
  return [...requests].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
}

/** Housekeeping works live tasks first, then unseen updates, then everything closed. */
export function sortForTasks(requests: InspectionRequest[]) {
  const rank = (request: InspectionRequest) => {
    if (request.status === 'Requested' || request.status === 'In Processing') return 0;
    if (!request.hkAcknowledged) return 1;
    return 2 + statusOrder[request.status];
  };
  return [...requests].sort((a, b) => rank(a) - rank(b));
}

/** One table row per room, so group bookings show each of their rooms explicitly. */
export function expandRooms(requests: InspectionRequest[]) {
  return requests.flatMap((request) =>
  request.rooms.map((room, index) => ({
    key: `${request.id}-${room}`,
    room,
    request,
    isGroup: request.rooms.length > 1,
    isFirstOfGroup: index === 0
  }))
  );
}

/** Front office leads with completed work to review; housekeeping leads with incoming requests. */
export function summarise(requests: InspectionRequest[], variant: 'fo' | 'hk' = 'fo') {
  const count = (status: InspectionStatus) => requests.filter((request) => request.status === status).length;
  const cards = {
    completed: { label: 'Completed', status: 'Completed', count: count('Completed'), tone: 'text-emerald-600' },
    requested: { label: 'Requested', status: 'Requested', count: count('Requested'), tone: 'text-amber-600' },
    progress: { label: 'In Progress', status: 'In Processing', count: count('In Processing'), tone: 'text-brand' },
    findings: {
      label: 'Findings',
      status: 'Findings',
      count: requests.
      filter((request) => request.status === 'Completed' || request.status === 'Confirmed').
      reduce((sum, request) => sum + findingsOf(request), 0),
      tone: 'text-rose-500'
    },
    cancelled: { label: 'Cancelled', status: 'Cancelled', count: count('Cancelled'), tone: 'text-ink-muted' },
    all: { label: 'All', status: 'All', count: requests.length, tone: 'text-ink' }
  };
  return variant === 'hk' ?
  [cards.requested, cards.progress, cards.completed, cards.findings, cards.cancelled, cards.all] :
  [cards.completed, cards.requested, cards.progress, cards.findings, cards.cancelled, cards.all];
}

export function nowLabel() {
  const date = new Date();
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  return { full: `07/03/2026 ${time}`, short: time, stamp: `${time} 07/03` };
}