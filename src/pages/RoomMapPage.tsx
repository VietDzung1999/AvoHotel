import { useEffect, useMemo, useState } from 'react';
import {
  BanIcon,
  CakeIcon,
  CalendarCheckIcon,
  CheckIcon,
  CircleXIcon,
  MailIcon,
  UserSquareIcon,
  CrownIcon,
  DoorOpenIcon,
  LayersIcon,
  LayoutGridIcon,
  LogInIcon,
  LogOutIcon,
  PersonStandingIcon,
  PlusIcon,
  ListIcon,
  RotateCcwIcon,
  SearchIcon,
  XIcon
} from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { hkStateStyles, occupancyStyles, type HkState, type WorksheetRoom } from '../data/worksheet';
import {
  isBlocked,
  roomMapFloors,
  statusStyles,
  ROOM_MAP_HOTEL_DATE_DISPLAY,
  type MapRoom
} from '../data/roomMap';
import type { StayRoom } from '../data/reservations';
import type { AppView } from '../components/TopNav';
import type { GuestProfile } from '../data/guests';
import { useConfirm } from '../components/ConfirmDialog';
import { BookingDetailPanel } from '../components/reservation/BookingDetailPanel';
import type { BookingActionKey } from '../components/reservation/BookingFooterActions';
import { GuestInformationModal } from '../components/reservation/GuestInformationModal';
import { RegistrationCardModal } from '../components/reservation/RegistrationCardModal';
import { RoomMapTile } from '../components/roomMap/RoomMapTile';
import { RoomMapCard } from '../components/roomMap/RoomMapCard';
import { RoomSummaryRail, type RailGroup } from '../components/roomMap/RoomSummaryRail';
import { ConfidentialIcon } from '../components/roomMap/RoomMapTile';
import { SpecialServiceIcon } from '../components/roomMap/SpecialServiceIcon';
import type { RoomMenuAction } from '../components/roomMap/RoomCardMenu';
import { RoomBlockModal } from '../components/roomMap/RoomBlockModal';
import { CancelBookingModal } from '../components/roomMap/CancelBookingModal';
import { RoomMessagesModal } from '../components/roomMap/RoomMessagesModal';
import { PostItemModal, type PostDraft } from '../components/worksheet/PostItemModal';
import { useKeyboardShortcuts } from '../contexts/KeyboardShortcutsContext';
import {
  NewReservationModal,
  type ReservationModalMode
} from '../components/newReservation/NewReservationModal';
import {
  buildLiveBookingDetail,
  isoToMapDate,
  loadBookingsStore,
  loadMessagesStore,
  loadRoomsStore,
  mapDateToIso,
  resetRoomMapStore,
  resolveFoStatus,
  saveBookingsStore,
  saveMessagesStore,
  saveRoomsStore,
  seedEditableBookingFromRoom,
  type RoomMessage,
  type StoredBooking
} from '../services/roomMapStore';

type RoomMapPageProps = {
  onNewReservation?: () => void;
  onNavigate?: (view: AppView) => void;
};

type ViewMode = 'tile' | 'card';
type CardSize = 'sm' | 'md' | 'lg';

const hkStates: HkState[] = ['Inspected', 'Clean', 'Dirty', 'TouchUp'];

const filterFns: Record<string, (room: MapRoom) => boolean> = {
  all: () => true,
  Inspected: (room) => room.hkState === 'Inspected',
  Clean: (room) => room.hkState === 'Clean',
  Dirty: (room) => room.hkState === 'Dirty',
  TouchUp: (room) => room.hkState === 'TouchUp',
  ooo: (room) => room.status === 'Out of Order',
  ooi: (room) => room.status === 'Out of Inventory',
  reservation: (room) => room.status === 'Reservation',
  vacant: (room) => room.status === 'Vacant',
  occ: (room) => room.status === 'In House' || room.status === 'Due Out',
  messages: (room) => room.messages > 0,
  arrivals: (room) => room.status === 'Expected Arrival',
  inhouse: (room) => room.status === 'In House',
  dueout: (room) => room.status === 'Due Out',
  special: (room) => room.specialRequest,
  vip: (room) => room.vip,
  birthday: (room) => room.birthday,
  confidential: (room) => room.confidential
};

function normalizeSearchTerm(raw: string): string {
  const t = raw.toLowerCase().replace(/[_/\-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (['due out', 'dou out', 'dueout', 'departures', 'exp departure'].includes(t)) return 'due out';
  if (['arriving', 'arrival', 'arrivals', 'exp arrival', 'check in', 'checkin'].includes(t)) return 'expected arrival';
  if (['resv', 'reservations', 'reservation'].includes(t)) return 'reservation';
  if (['in house', 'inhouse', 'occ', 'occupancy'].includes(t)) return 'in house';
  if (['ooo', 'out of order'].includes(t)) return 'out of order';
  if (['ooi', 'out of inventory'].includes(t)) return 'out of inventory';
  return t;
}

function toWorksheetRoom(room: MapRoom): WorksheetRoom {
  return {
    number: room.number,
    building: 'Main',
    floor: room.floor,
    roomType: room.roomType.code,
    hkState: room.hkState,
    occupancy:
      room.status === 'In House'
        ? 'In House'
        : room.status === 'Due Out'
        ? 'Expected Departure'
        : room.status === 'Expected Arrival'
        ? 'Expected Arrival'
        : 'Vacant',
    cleaning: false,
    pax: room.pax,
    arrival: room.arrival ?? ROOM_MAP_HOTEL_DATE_DISPLAY,
    departure: room.departure ?? ROOM_MAP_HOTEL_DATE_DISPLAY,
    confirmNo: room.confirmNo ?? '',
    folioNo: room.folio ?? room.confirmNo ?? '',
    groupCode: room.groupCode,
    tags: room.tags,
    confidential: room.confidential,
    guestStatus: room.status === 'In House' ? 'Arrived' : 'No Guest',
    workUnit: 1,
    standardTime: 30,
    guests: [],
    bills: [],
    hkLog: [],
    amenitySetup: [],
    amenityExtras: [],
    amenityReturns: [],
    amenityLog: []
  };
}

/** Front Office room map: floor tabs, a filterable room grid and a summary rail. */
export function RoomMapPage({ onNavigate }: RoomMapPageProps) {
  const confirm = useConfirm();
  const [floor, setFloor] = useState('All');
  const [selectedFilters, setSelectedFilters] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem('avo-roommap-filters');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [view, setView] = useState<ViewMode>('tile');
  const [cardSize, setCardSize] = useState<CardSize>(() => {
    if (typeof window === 'undefined') return 'md';
    return (window.localStorage.getItem('avo-roommap-size') as CardSize) || 'md';
  });
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [railExpanded, setRailExpanded] = useState(false);

  // Persistent state
  const [roomsList, setRoomsList] = useState<MapRoom[]>(loadRoomsStore);
  const [bookings, setBookings] = useState<Record<string, StoredBooking>>(loadBookingsStore);
  const [messagesMap, setMessagesMap] = useState<Record<string, RoomMessage[]>>(loadMessagesStore);

  // Active modals/drawers
  const [selectedRoomNo, setSelectedRoomNo] = useState<string | null>(null);
  const [resModal, setResModal] = useState<{
    open: boolean;
    mode: ReservationModalMode;
    initialRoom?: { number: string; typeCode?: string } | null;
    initialBooking?: StoredBooking | null;
  }>({ open: false, mode: 'create' });
  const [blockModal, setBlockModal] = useState<{
    room: MapRoom;
    mode: 'create' | 'view';
    blockType?: 'Out of Order' | 'Out of Inventory';
  } | null>(null);
  const [cancelModal, setCancelModal] = useState<{
    actionType: 'cancel' | 'cancel-ci';
    room: MapRoom;
    confirmNo: string;
    rooms: StayRoom[];
  } | null>(null);
  const [messagesRoom, setMessagesRoom] = useState<MapRoom | null>(null);
  const [postItemRoom, setPostItemRoom] = useState<MapRoom | null>(null);
  const [regCardRoom, setRegCardRoom] = useState<MapRoom | null>(null);
  const [confirmSheetRoom, setConfirmSheetRoom] = useState<MapRoom | null>(null);

  const selected = useMemo(
    () => (selectedRoomNo ? roomsList.find((r) => r.number === selectedRoomNo) ?? null : null),
    [roomsList, selectedRoomNo]
  );

  const selectedDetail = useMemo(
    () => (selected ? buildLiveBookingDetail(selected, roomsList, bookings) : null),
    [selected, roomsList, bookings]
  );

  const updateRooms = (updater: (prev: MapRoom[]) => MapRoom[]) => {
    setRoomsList((prev) => {
      const next = updater(prev);
      saveRoomsStore(next);
      return next;
    });
  };

  const updateBookings = (updater: (prev: Record<string, StoredBooking>) => Record<string, StoredBooking>) => {
    setBookings((prev) => {
      const next = updater(prev);
      saveBookingsStore(next);
      return next;
    });
  };

  const ensureBookingRecord = (room: MapRoom, prev: Record<string, StoredBooking>): StoredBooking => {
    if (room.confirmNo && prev[room.confirmNo]) {
      return prev[room.confirmNo];
    }
    return seedEditableBookingFromRoom(room, roomsList);
  };

  const handleUpdateGuest = (room: MapRoom, updatedGuest: GuestProfile) => {
    updateBookings((prev) => {
      const base = ensureBookingRecord(room, prev);
      const nextBooking: StoredBooking = {
        ...base,
        guestProfiles: {
          ...(base.guestProfiles ?? {}),
          [updatedGuest.id]: {
            displayName: updatedGuest.displayName,
            email: updatedGuest.email,
            gender: updatedGuest.gender,
            dob: updatedGuest.dob,
            idType: updatedGuest.idType,
            idNumber: updatedGuest.idNumber,
            idExpiry: updatedGuest.idExpiry,
            nationality: updatedGuest.nationality,
            phone: updatedGuest.phone,
            address: updatedGuest.address,
            photos: updatedGuest.photos,
            idCardUrl: updatedGuest.idCardUrl
          }
        },
        updatedAt: new Date().toISOString()
      };
      return { ...prev, [base.confirmNo]: nextBooking };
    });
  };

  const handleSaveSignature = (
    room: MapRoom,
    payload: { signatureUrl: string; signedBy: string; signedAt: string } | null
  ) => {
    updateBookings((prev) => {
      const base = ensureBookingRecord(room, prev);
      const nextBooking: StoredBooking = {
        ...base,
        registrationCard: payload
          ? {
              signed: true,
              signatureUrl: payload.signatureUrl,
              signedBy: payload.signedBy,
              signedAt: payload.signedAt
            }
          : { signed: false },
        updatedAt: new Date().toISOString()
      };
      return { ...prev, [base.confirmNo]: nextBooking };
    });
  };

  const handleOpenNewReservation = () => {
    setResModal({ open: true, mode: 'create', initialRoom: null, initialBooking: null });
  };

  const { registerPageShortcuts } = useKeyboardShortcuts();

  useEffect(() => {
    return registerPageShortcuts('room-map', {
      onNewBooking: handleOpenNewReservation,
      onToggleRoomStatusPanel: () => setRailExpanded((prev) => !prev),
      onOpenAdvancedFilter: () => setSearchOpen((prev) => !prev)
    });
  }, [registerPageShortcuts]);

  const toggleFilter = (key: string) => {
    setSelectedFilters((prev) => {
      const next =
        key === 'all'
          ? []
          : prev.includes(key)
          ? prev.filter((k) => k !== key)
          : [...prev, key];
      try {
        window.localStorage.setItem('avo-roommap-filters', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSizeChange = (size: CardSize) => {
    setCardSize(size);
    try {
      window.localStorage.setItem('avo-roommap-size', size);
    } catch {
      // ignore
    }
  };

  const handleSelectRoom = (room: MapRoom) => {
    if (isBlocked(room)) {
      setBlockModal({ room, mode: 'view' });
      return;
    }
    if (room.status === 'Vacant' || (!room.confirmNo && !room.guest && !room.guestName)) {
      setResModal({
        open: true,
        mode: 'create',
        initialRoom: { number: room.number, typeCode: room.roomType.code },
        initialBooking: null
      });
      return;
    }
    setSelectedRoomNo(room.number);
  };

  const handleBookingSaved = async (booking: StoredBooking, mode: ReservationModalMode) => {
    updateBookings((prev) => ({ ...prev, [booking.confirmNo]: booking }));

    const assignedByNumber = new Map(
      booking.rooms.filter((r) => r.roomNumber).map((r) => [r.roomNumber, r])
    );

    const arrivalDisplay = isoToMapDate(booking.arrival);
    const departureDisplay = isoToMapDate(booking.departure);

    updateRooms((prev) =>
      prev.map((room) => {
        const assigned = assignedByNumber.get(room.number);
        const wasOnThisConfirm = room.confirmNo === booking.confirmNo;

        // Room Move: if this room previously belonged to this booking in edit mode, but is no longer assigned -> free it
        if (mode === 'edit' && wasOnThisConfirm && !assigned) {
          return {
            ...room,
            status: 'Vacant',
            confirmNo: undefined,
            folio: undefined,
            guest: undefined,
            guestName: undefined,
            pax: 0,
            arrival: undefined,
            departure: undefined,
            groupCode: undefined,
            confidential: false,
            company: undefined,
            foNote: undefined
          };
        }

        if (!assigned) return room;

        const roomState = booking.roomStates[assigned.id] ?? 'Booked';
        const isCheckedIn = roomState === 'In House' || roomState === 'Due Out' || mode === 'walkin';
        const guestName =
          assigned.guests.find((g) => g.name.trim())?.name.trim() || booking.booker.name;

        return {
          ...room,
          status: resolveFoStatus(booking.arrival, booking.departure, isCheckedIn),
          confirmNo: booking.confirmNo,
          folio: booking.folio,
          guest: guestName,
          guestName: guestName,
          pax: assigned.adults + assigned.children,
          adults: assigned.adults,
          children: assigned.children,
          nights: booking.nights,
          arrival: arrivalDisplay,
          departure: departureDisplay,
          company: booking.booker.company || undefined,
          groupCode: booking.groupCode,
          confidential: booking.flags.confidential,
          specialRequest: booking.services.length > 0,
          foNote: booking.booker.notes || room.foNote
        };
      })
    );

    // Update selectedRoomNo if currently open room moved
    if (mode === 'edit' && selectedRoomNo && !assignedByNumber.has(selectedRoomNo)) {
      const firstNew = booking.rooms.find((r) => r.roomNumber)?.roomNumber ?? null;
      setSelectedRoomNo(firstNew);
    }

    if (mode === 'create' || mode === 'copy') {
      const firstRoomNo = booking.rooms.find((r) => r.roomNumber)?.roomNumber;
      if (firstRoomNo) {
        const wantPrint = await confirm({
          title: 'Print Guest Confirmation?',
          description: `Reservation #${booking.folio} has been created. Would you like to view or print the guest confirmation?`,
          tone: 'success',
          confirmText: 'View Confirmation',
          cancelText: 'Close'
        });
        if (wantPrint) {
          setRoomsList((latest) => {
            const target = latest.find((r) => r.number === firstRoomNo);
            if (target) setConfirmSheetRoom(target);
            return latest;
          });
        }
      }
    }
  };

  const handleCheckInRooms = (roomNos: string[], targetRoom?: MapRoom) => {
    const confirmNo = targetRoom?.confirmNo;
    updateRooms((prev) =>
      prev.map((r) => {
        if (!roomNos.includes(r.number)) return r;
        const arrIso = mapDateToIso(r.arrival);
        const deptIso = mapDateToIso(r.departure);
        return {
          ...r,
          status: resolveFoStatus(arrIso, deptIso, true)
        };
      })
    );
    if (confirmNo) {
      updateBookings((prev) => {
        const existing = prev[confirmNo];
        if (!existing) return prev;
        const nextStates = { ...existing.roomStates };
        existing.rooms.forEach((br) => {
          if (roomNos.includes(br.roomNumber)) {
            nextStates[br.id] = resolveFoStatus(existing.arrival, existing.departure, true) === 'Due Out' ? 'Due Out' : 'In House';
          }
        });
        return { ...prev, [confirmNo]: { ...existing, roomStates: nextStates, updatedAt: new Date().toISOString() } };
      });
    }
    toast.success(`Checked in: Room ${roomNos.join(', ')}`);
  };

  const handleCheckOutRooms = async (roomNos: string[], targetRoom?: MapRoom) => {
    const ok = await confirm({
      title: 'Check Out?',
      description: `Confirm check-out for Room ${roomNos.join(', ')}? Room HK status will be set to Dirty.`,
      tone: 'question',
      confirmText: 'Check Out Now'
    });
    if (!ok) return;

    const confirmNo = targetRoom?.confirmNo;
    updateRooms((prev) =>
      prev.map((r) => {
        if (!roomNos.includes(r.number)) return r;
        return {
          ...r,
          status: 'Vacant',
          hkState: 'Dirty',
          confirmNo: undefined,
          folio: undefined,
          guest: undefined,
          guestName: undefined,
          pax: 0,
          arrival: undefined,
          departure: undefined,
          groupCode: undefined,
          confidential: false,
          vip: false,
          birthday: false,
          specialRequest: false,
          messages: 0,
          company: undefined,
          foNote: undefined
        };
      })
    );

    if (confirmNo) {
      updateBookings((prev) => {
        const existing = prev[confirmNo];
        if (!existing) return prev;
        const nextStates = { ...existing.roomStates };
        existing.rooms.forEach((br) => {
          if (roomNos.includes(br.roomNumber)) nextStates[br.id] = 'Checked Out';
        });
        return { ...prev, [confirmNo]: { ...existing, roomStates: nextStates, updatedAt: new Date().toISOString() } };
      });
    }

    if (selectedRoomNo && roomNos.includes(selectedRoomNo)) {
      setSelectedRoomNo(null);
    }
    toast.success(`Checked out Room ${roomNos.join(', ')}`);
  };

  const handleConfirmCancel = (reason: string, selectedRoomNos: string[]) => {
    if (!cancelModal) return;
    const { actionType, confirmNo } = cancelModal;

    if (actionType === 'cancel') {
      updateRooms((prev) =>
        prev.map((r) => {
          if (!selectedRoomNos.includes(r.number)) return r;
          return {
            ...r,
            status: 'Vacant',
            confirmNo: undefined,
            folio: undefined,
            guest: undefined,
            guestName: undefined,
            pax: 0,
            arrival: undefined,
            departure: undefined,
            groupCode: undefined,
            confidential: false,
            vip: false,
            birthday: false,
            specialRequest: false,
            messages: 0,
            company: undefined,
            foNote: undefined
          };
        })
      );
      updateBookings((prev) => {
        const existing = prev[confirmNo];
        if (!existing) return prev;
        const nextStates = { ...existing.roomStates };
        existing.rooms.forEach((br) => {
          if (selectedRoomNos.includes(br.roomNumber)) nextStates[br.id] = 'Cancelled';
        });
        return {
          ...prev,
          [confirmNo]: { ...existing, roomStates: nextStates, cancelReason: reason, updatedAt: new Date().toISOString() }
        };
      });
      if (selectedRoomNo && selectedRoomNos.includes(selectedRoomNo)) setSelectedRoomNo(null);
      toast.success(`Reservation cancelled (${reason})`);
    } else {
      // Cancel Check-In -> revert to Expected Arrival / Reservation
      updateRooms((prev) =>
        prev.map((r) => {
          if (!selectedRoomNos.includes(r.number)) return r;
          const arrIso = mapDateToIso(r.arrival);
          const deptIso = mapDateToIso(r.departure);
          return {
            ...r,
            status: resolveFoStatus(arrIso, deptIso, false)
          };
        })
      );
      updateBookings((prev) => {
        const existing = prev[confirmNo];
        if (!existing) return prev;
        const nextStates = { ...existing.roomStates };
        existing.rooms.forEach((br) => {
          if (selectedRoomNos.includes(br.roomNumber)) nextStates[br.id] = 'Booked';
        });
        return { ...prev, [confirmNo]: { ...existing, roomStates: nextStates, updatedAt: new Date().toISOString() } };
      });
      toast.success(`Check-in reversed for Room ${selectedRoomNos.join(', ')}`);
    }

    setCancelModal(null);
  };

  const openEditOrCopy = (room: MapRoom, mode: 'edit' | 'copy') => {
    const existing = room.confirmNo ? bookings[room.confirmNo] : undefined;
    const editable = existing ?? seedEditableBookingFromRoom(room, roomsList);
    setResModal({ open: true, mode, initialRoom: null, initialBooking: editable });
  };

  const handleMenuAction = (action: RoomMenuAction, room: MapRoom) => {
    switch (action) {
      case 'hk-inspected':
      case 'hk-clean':
      case 'hk-dirty':
      case 'hk-touchup': {
        const nextHk: HkState =
          action === 'hk-inspected'
            ? 'Inspected'
            : action === 'hk-clean'
            ? 'Clean'
            : action === 'hk-dirty'
            ? 'Dirty'
            : 'TouchUp';
        updateRooms((prev) => prev.map((r) => (r.number === room.number ? { ...r, hkState: nextHk } : r)));
        toast.success(`Room ${room.number} marked ${nextHk}`);
        break;
      }
      case 'new-booking':
        setResModal({ open: true, mode: 'create', initialRoom: { number: room.number, typeCode: room.roomType.code } });
        break;
      case 'walk-in':
        setResModal({ open: true, mode: 'walkin', initialRoom: { number: room.number, typeCode: room.roomType.code } });
        break;
      case 'make-ooo':
        setBlockModal({ room, mode: 'create', blockType: 'Out of Order' });
        break;
      case 'make-ooi':
        setBlockModal({ room, mode: 'create', blockType: 'Out of Inventory' });
        break;
      case 'maintenance-detail':
        setBlockModal({ room, mode: 'view' });
        break;
      case 'cancel-block':
        handleUnblockRoom(room.number);
        break;
      case 'check-in':
        handleCheckInRooms([room.number], room);
        break;
      case 'check-out':
        handleCheckOutRooms([room.number], room);
        break;
      case 'change-folio':
        openEditOrCopy(room, 'edit');
        break;
      case 'posting':
        setPostItemRoom(room);
        break;
      case 'messages':
        setMessagesRoom(room);
        break;
      case 'reg-card':
        setRegCardRoom(room);
        break;
    }
  };

  const handleDetailFooterAction = (key: BookingActionKey, selectedRooms: StayRoom[]) => {
    if (!selected) return;
    const roomNos = selectedRooms.map((r) => r.roomNo).filter((no) => no && no !== 'Unassigned');

    switch (key) {
      case 'check-in':
        if (roomNos.length === 0) {
          toast.error('Please assign a room number before check-in.');
          return;
        }
        handleCheckInRooms(roomNos, selected);
        break;
      case 'check-out':
        handleCheckOutRooms(roomNos.length ? roomNos : [selected.number], selected);
        break;
      case 'cancel':
      case 'cancel-ci':
        setCancelModal({
          actionType: key,
          room: selected,
          confirmNo: selected.confirmNo ?? 'N/A',
          rooms: selectedRooms
        });
        break;
      case 'edit':
        openEditOrCopy(selected, 'edit');
        break;
      case 'copy':
        openEditOrCopy(selected, 'copy');
        break;
      case 'hk-post':
        setPostItemRoom(selected);
        break;
      case 'cashier':
        onNavigate?.('cashier-center');
        break;
      case 'cancel-co':
        toast.info('Check-out reversal requires Cashier Center authorization.');
        break;
    }
  };

  const handleBlockRoom = (
    roomNumber: string,
    status: 'Out of Order' | 'Out of Inventory',
    fromDate: string,
    toDate: string,
    reason: string
  ) => {
    updateRooms((prev) =>
      prev.map((r) =>
        r.number === roomNumber
          ? { ...r, status, hkState: 'Dirty', blockReason: reason, blockFrom: fromDate, blockTo: toDate }
          : r
      )
    );
    setBlockModal(null);
    toast.success(`Room ${roomNumber} set to ${status}`);
  };

  const handleUnblockRoom = (roomNumber: string) => {
    updateRooms((prev) =>
      prev.map((r) =>
        r.number === roomNumber
          ? { ...r, status: 'Vacant', blockReason: undefined, blockFrom: undefined, blockTo: undefined }
          : r
      )
    );
    setBlockModal(null);
    toast.success(`Room ${roomNumber} unblocked (Vacant)`);
  };

  const handlePostItem = (draft: PostDraft) => {
    if (!postItemRoom) return;
    const targetRoom = postItemRoom;
    const confirmNo = targetRoom.confirmNo;
    const existing = confirmNo ? bookings[confirmNo] ?? seedEditableBookingFromRoom(targetRoom, roomsList) : null;

    if (existing) {
      const newService = {
        id: `post-${Date.now()}`,
        name: `${draft.category}: ${draft.lines.map((l) => `${l.item} x${l.quantity}`).join(', ')}`,
        date: ROOM_MAP_HOTEL_DATE_DISPLAY.slice(0, 6) + ROOM_MAP_HOTEL_DATE_DISPLAY.slice(8),
        qty: draft.lines.reduce((sum, l) => sum + l.quantity, 0),
        amount: draft.total,
        consumed: true
      };
      updateBookings((prev) => ({
        ...prev,
        [existing.confirmNo]: {
          ...existing,
          postedServices: [...(existing.postedServices ?? []), newService],
          updatedAt: new Date().toISOString()
        }
      }));
    }

    setPostItemRoom(null);
    toast.success(`Posted ${draft.total.toLocaleString('en-US')} VND to Room ${targetRoom.number}`);
  };

  const handleAddMessage = (roomNumber: string, caller: string, message: string) => {
    const entry: RoomMessage = {
      id: `msg-${Date.now()}`,
      roomNumber,
      caller,
      clerk: 'FO',
      timeEntered: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      message
    };
    setMessagesMap((prev) => {
      const list = [...(prev[roomNumber] ?? []), entry];
      const next = { ...prev, [roomNumber]: list };
      saveMessagesStore(next);
      updateRooms((rPrev) =>
        rPrev.map((r) => (r.number === roomNumber ? { ...r, messages: list.length, foNote: message } : r))
      );
      return next;
    });
  };

  const handleDeleteMessage = (roomNumber: string, messageId: string) => {
    setMessagesMap((prev) => {
      const list = (prev[roomNumber] ?? []).filter((m) => m.id !== messageId);
      const next = { ...prev, [roomNumber]: list };
      saveMessagesStore(next);
      updateRooms((rPrev) =>
        rPrev.map((r) => (r.number === roomNumber ? { ...r, messages: list.length } : r))
      );
      return next;
    });
  };

  const handleResetDemoData = async () => {
    const ok = await confirm({
      title: 'Reset Room Map Data?',
      description: 'All temporary bookings, check-ins, and status changes saved in this browser will be restored to defaults.',
      tone: 'warning',
      confirmText: 'Reset Data'
    });
    if (!ok) return;
    const fresh = resetRoomMapStore();
    setRoomsList(fresh);
    setBookings({});
    setMessagesMap({});
    setSelectedRoomNo(null);
    toast.success('Room Map demo data reset');
  };

  const floorRooms = useMemo(
    () => (floor === 'All' ? roomsList : roomsList.filter((room) => room.floor === floor)),
    [floor, roomsList]
  );

  const count = (key: string) => floorRooms.filter(filterFns[key]).length;

  const railGroups: RailGroup[] = [
    {
      title: 'Room status',
      items: [
        { key: 'all', label: 'All status', count: floorRooms.length, icon: <LayersIcon className="h-4 w-4 text-brand" /> },
        ...hkStates.map((state) => ({
          key: state,
          label: state,
          count: count(state),
          icon: (
            <span className={`flex h-4 w-4 items-center justify-center rounded-full ${hkStateStyles[state].dot}`}>
              <CheckIcon className="h-2.5 w-2.5 text-white" strokeWidth={3.5} />
            </span>
          )
        })),
        { key: 'ooo', label: 'OOO', count: count('ooo'), icon: <BanIcon className={`h-4 w-4 ${statusStyles['Out of Order'].text}`} /> },
        { key: 'ooi', label: 'OOI', count: count('ooi'), icon: <CircleXIcon className={`h-4 w-4 ${statusStyles['Out of Inventory'].text}`} /> },
        { key: 'occ', label: 'OCC', count: count('occ'), icon: <PersonStandingIcon className={`h-4 w-4 ${occupancyStyles.Occupied.text}`} /> },
        { key: 'vacant', label: 'Vacant', count: count('vacant'), icon: <DoorOpenIcon className={`h-4 w-4 ${statusStyles.Vacant.text}`} /> }
      ]
    },
    {
      title: 'Guest status',
      items: [
        { key: 'reservation', label: 'Reservation', count: count('reservation'), icon: <CalendarCheckIcon className={`h-4 w-4 ${statusStyles.Reservation.text}`} /> },
        { key: 'arrivals', label: 'Arriving', count: count('arrivals'), icon: <LogInIcon className={`h-4 w-4 ${statusStyles['Expected Arrival'].text}`} /> },
        { key: 'inhouse', label: 'In House', count: count('inhouse'), icon: <UserSquareIcon className={`h-4 w-4 ${statusStyles['In House'].text}`} /> },
        { key: 'dueout', label: 'Due Out', count: count('dueout'), icon: <LogOutIcon className={`h-4 w-4 ${statusStyles['Due Out'].text}`} /> }
      ]
    },
    {
      title: 'Front Office status',
      items: [
        { key: 'messages', label: 'Message', count: count('messages'), icon: <MailIcon className="h-4 w-4 text-brand" /> },
        { key: 'special', label: 'Special Services', count: count('special'), icon: <SpecialServiceIcon /> },
        { key: 'vip', label: 'VIP', count: count('vip'), icon: <CrownIcon className="h-4 w-4 text-amber-500" /> },
        { key: 'birthday', label: 'Birthday today', count: count('birthday'), icon: <CakeIcon className="h-4 w-4 text-pink-500" /> },
        { key: 'confidential', label: 'Confidential', count: count('confidential'), icon: <ConfidentialIcon className="h-4 w-4" /> }
      ]
    }
  ];

  const railItems = railGroups.flatMap((group) => group.items);

  const visibleRooms = useMemo(() => {
    const rawTerm = query.trim().toLowerCase();
    const normTerm = normalizeSearchTerm(rawTerm);
    return floorRooms.filter((room) => {
      const matchesFilter =
        selectedFilters.length === 0 || selectedFilters.some((key) => filterFns[key]?.(room));
      if (!matchesFilter) return false;
      if (!rawTerm) return true;
      return (
        room.number.toLowerCase().includes(rawTerm) ||
        room.guest?.toLowerCase().includes(rawTerm) ||
        room.guestName?.toLowerCase().includes(rawTerm) ||
        room.confirmNo?.toLowerCase().includes(rawTerm) ||
        room.folio?.toLowerCase().includes(rawTerm) ||
        room.company?.toLowerCase().includes(rawTerm) ||
        room.roomType.code.toLowerCase().includes(rawTerm) ||
        room.roomType.name.toLowerCase().includes(rawTerm) ||
        room.status.toLowerCase().includes(rawTerm) ||
        room.status.toLowerCase().includes(normTerm)
      );
    });
  }, [floorRooms, selectedFilters, query]);

  const tileGridCols =
    cardSize === 'sm'
      ? railExpanded
        ? 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8'
        : 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-10'
      : cardSize === 'lg'
      ? railExpanded
        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'
      : railExpanded
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7'
      : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8';

  return (
    <main className="flex h-full w-full min-h-0 bg-slate-100">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="shrink-0 border-b border-slate-200 bg-white px-3 pt-2.5 sm:px-4">
          <div className="flex items-center gap-2">
            <div className="mr-auto min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-ink sm:text-xl">Room Map</h1>
              <p className="hidden truncate text-[12px] text-ink-muted sm:block">Room locations and live statuses</p>
            </div>

            {searchOpen ? (
              <div className="relative w-40 sm:w-64">
                <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onBlur={() => !query && setSearchOpen(false)}
                  placeholder="Room, guest, folio, status..."
                  aria-label="Search rooms"
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-faint hover:bg-slate-100 hover:text-ink"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search rooms"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:text-brand"
              >
                <SearchIcon className="h-4 w-4" />
              </button>
            )}

            {/* Card Size S/M/L */}
            <div className="hidden h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white p-0.5 md:flex" title="Card density">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => handleSizeChange(sz)}
                  aria-pressed={cardSize === sz}
                  className={`flex h-8 w-7 items-center justify-center rounded-md text-[11px] font-bold uppercase transition-colors ${
                    cardSize === sz ? 'bg-brand-50 text-brand' : 'text-ink-faint hover:text-ink'
                  }`}
                >
                  {sz === 'sm' ? 'S' : sz === 'md' ? 'M' : 'L'}
                </button>
              ))}
            </div>

            <div className="flex h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white p-0.5">
              {(
                [
                  { key: 'tile', Icon: LayoutGridIcon, label: 'Tile view' },
                  { key: 'card', Icon: ListIcon, label: 'Card view' }
                ] as const
              ).map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setView(option.key)}
                  aria-pressed={view === option.key}
                  aria-label={option.label}
                  title={option.label}
                  className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                    view === option.key ? 'bg-brand-50 text-brand' : 'text-ink-faint hover:text-ink'
                  }`}
                >
                  <option.Icon className="h-4 w-4" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetDemoData}
              title="Reset temporary demo data"
              aria-label="Reset demo data"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:flex"
            >
              <RotateCcwIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleOpenNewReservation}
              aria-label="New reservation"
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand px-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600 sm:px-3.5"
            >
              <PlusIcon className="h-4 w-4" />
              <span className="hidden sm:inline">New Reservation</span>
            </button>
          </div>

          <nav aria-label="Floors" className="scroll-thin -mb-px mt-2 flex gap-1 overflow-x-auto">
            {['All', ...roomMapFloors].map((entry) => {
              const active = floor === entry;
              return (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setFloor(entry)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap border-b-2 px-3 pb-2 pt-1 text-[13px] font-semibold transition-colors ${
                    active ? 'border-brand text-brand' : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  {entry}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Summary chips replace the rail below laptop width */}
        <div className="scroll-thin flex shrink-0 gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-3 py-1.5 lg:hidden">
          {railItems.map((item) => {
            const active =
              item.key === 'all' ? selectedFilters.length === 0 : selectedFilters.includes(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggleFilter(item.key)}
                aria-pressed={active}
                title={item.label}
                className={`flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2 transition-colors ${
                  active ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white'
                }`}
              >
                {item.icon}
                <span className="text-[12.5px] font-bold tabular-nums text-ink">{item.count}</span>
              </button>
            );
          })}
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11.5px] text-ink-muted">
            <span className="tabular-nums">
              <span className="font-semibold text-ink">{visibleRooms.length}</span> rooms
            </span>
            {selectedFilters.map((key) => {
              const label = railItems.find((item) => item.key === key)?.label ?? key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleFilter(key)}
                  className="flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand hover:bg-brand-100"
                >
                  <XIcon className="h-3 w-3" />
                  {label}
                </button>
              );
            })}
            {selectedFilters.length > 1 && (
              <button
                type="button"
                onClick={() => toggleFilter('all')}
                className="font-semibold text-ink-muted hover:text-ink hover:underline"
              >
                Clear all
              </button>
            )}
            <span className="ml-auto hidden items-center gap-3 sm:flex">
              {hkStates.map((state) => (
                <span key={state} className="flex items-center gap-1">
                  <span className={`h-2.5 w-2.5 rounded-full ${hkStateStyles[state].dot}`} />
                  {state}
                </span>
              ))}
            </span>
          </div>

          {visibleRooms.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white px-4 py-10 text-center text-[13px] text-ink-muted">
              No room matches this floor, filter or search.
            </p>
          ) : view === 'tile' ? (
            <ul className={`grid gap-1.5 ${tileGridCols}`}>
              {visibleRooms.map((room) => (
                <RoomMapTile
                  key={room.number}
                  room={room}
                  selected={selected?.number === room.number}
                  onSelect={handleSelectRoom}
                  onMenuAction={handleMenuAction}
                />
              ))}
            </ul>
          ) : (
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {visibleRooms.map((room) => (
                <RoomMapCard
                  key={room.number}
                  room={room}
                  selected={selected?.number === room.number}
                  onSelect={handleSelectRoom}
                  onMenuAction={handleMenuAction}
                />
              ))}
            </ul>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedDetail && selected && (
          <BookingDetailPanel
            key={selected.number}
            detail={selectedDetail}
            onClose={() => setSelectedRoomNo(null)}
            onAction={handleDetailFooterAction}
            onUpdateGuest={(guest) => handleUpdateGuest(selected, guest)}
            onSaveSignature={(payload) => handleSaveSignature(selected, payload)}
          />
        )}
      </AnimatePresence>

      <RoomSummaryRail
        groups={railGroups}
        activeFilters={selectedFilters}
        expanded={railExpanded}
        onToggleExpanded={() => setRailExpanded((value) => !value)}
        onSelect={toggleFilter}
      />

      <AnimatePresence>
        {resModal.open && (
          <NewReservationModal
            key={`${resModal.mode}-${resModal.initialRoom?.number ?? resModal.initialBooking?.confirmNo ?? 'new'}`}
            isOpen={resModal.open}
            mode={resModal.mode}
            initialRoom={resModal.initialRoom}
            initialBooking={resModal.initialBooking}
            roomsList={roomsList}
            onClose={() => setResModal({ open: false, mode: 'create' })}
            onSaved={handleBookingSaved}
          />
        )}
      </AnimatePresence>

      {blockModal && (
        <RoomBlockModal
          room={blockModal.room}
          mode={blockModal.mode}
          initialBlockType={blockModal.blockType}
          roomsList={roomsList}
          onClose={() => setBlockModal(null)}
          onBlock={handleBlockRoom}
          onUnblock={handleUnblockRoom}
        />
      )}

      {cancelModal && (
        <CancelBookingModal
          actionType={cancelModal.actionType}
          confirmNo={cancelModal.confirmNo}
          rooms={cancelModal.rooms}
          onClose={() => setCancelModal(null)}
          onConfirm={handleConfirmCancel}
        />
      )}

      {messagesRoom && (
        <RoomMessagesModal
          room={messagesRoom}
          messages={messagesMap[messagesRoom.number] ?? []}
          onClose={() => setMessagesRoom(null)}
          onAddMessage={handleAddMessage}
          onDeleteMessage={handleDeleteMessage}
        />
      )}

      <AnimatePresence>
        {postItemRoom && (
          <PostItemModal
            room={toWorksheetRoom(postItemRoom)}
            categoryCode="MINIBAR"
            onClose={() => setPostItemRoom(null)}
            onPost={handlePostItem}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {regCardRoom && (
          <RegistrationCardModal
            detail={buildLiveBookingDetail(regCardRoom, roomsList, bookings)}
            onSaveSignature={(payload) => handleSaveSignature(regCardRoom, payload)}
            onClose={() => setRegCardRoom(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmSheetRoom && (
          <GuestInformationModal
            detail={buildLiveBookingDetail(confirmSheetRoom, roomsList, bookings)}
            onClose={() => setConfirmSheetRoom(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
