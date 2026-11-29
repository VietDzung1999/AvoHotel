import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ZapIcon, EyeIcon } from 'lucide-react';
import { toast } from 'sonner';
import { StayCard } from './StayCard';
import { BookerCard } from './BookerCard';
import { RoomsSection } from './RoomsSection';
import { ServicesCard } from './ServicesCard';
import { PaymentCard } from './PaymentCard';
import { StatisticsCard } from './StatisticsCard';
import { SelectRoomTypesModal } from './SelectRoomTypesModal';
import { SpecialServicesModal } from './SpecialServicesModal';
import { ReviewConfirmModal } from './ReviewConfirmModal';
import { Switch } from './formPrimitives';
import {
  hotelDate,
  newFolioNumber,
  roomTypes,
  initialBooker,
  initialPayment,
  initialStatistics,
  initialStayFlags
} from '../../data/newReservation';
import type {
  BookerInfo,
  BookingRoom,
  BookingService,
  GuestType,
  PaymentSettings,
  ReservationErrors,
  RoomActions,
  RoomDraft,
  StatisticsInfo,
  StayFlags
} from '../../types/newReservation';
import {
  addNights,
  computeTotals,
  formatVnd,
  nightsBetween,
  pluralize,
  rateFor
} from '../../utils/booking';

type NewReservationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

const uid = () => Math.random().toString(36).slice(2, 10);

export function NewReservationModal({ isOpen, onClose, onCreated }: NewReservationModalProps) {
  // Stay
  const [arrival, setArrival] = useState(hotelDate);
  const [nights, setNights] = useState(1);
  const [departure, setDeparture] = useState(() => addNights(hotelDate, 1));
  const [flags, setFlags] = useState<StayFlags>(initialStayFlags);

  // Form sections
  const [booker, setBooker] = useState<BookerInfo>(initialBooker);
  const [payment, setPayment] = useState<PaymentSettings>(initialPayment);
  const [statistics, setStatistics] = useState<StatisticsInfo>(initialStatistics);
  const [services, setServices] = useState<BookingService[]>([]);
  const [quickBook, setQuickBook] = useState(false);
  const [errors, setErrors] = useState<ReservationErrors>({});

  // Sub-dialogs
  const [roomPickerOpen, setRoomPickerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  // Rooms
  const [rooms, setRooms] = useState<BookingRoom[]>(() => {
    const defaultType = roomTypes[0]; // DLXD Deluxe Double
    return [
      {
        id: uid(),
        typeCode: defaultType.code,
        roomNumber: defaultType.roomNumbers[0] ?? '301',
        adults: 1,
        children: 0,
        rateCode: 'BAR',
        override: false,
        rate: defaultType.rate,
        guests: [
          { id: uid(), type: 'adult', name: 'Nguyen Minh Anh' }
        ]
      }
    ];
  });

  const totals = useMemo(
    () => computeTotals(rooms, services, arrival, nights, payment, flags),
    [rooms, services, arrival, nights, payment, flags]
  );

  const totalGuests = useMemo(
    () => rooms.reduce((sum, r) => sum + r.adults + r.children, 0),
    [rooms]
  );

  const handleArrivalChange = (newArrival: string) => {
    setArrival(newArrival);
    setDeparture(addNights(newArrival, nights));
  };

  const handleNightsChange = (newNights: number) => {
    const count = Math.max(1, newNights);
    setNights(count);
    setDeparture(addNights(arrival, count));
  };

  const handleDepartureChange = (newDeparture: string) => {
    setDeparture(newDeparture);
    setNights(nightsBetween(arrival, newDeparture));
  };

  const handleToggleFlag = (key: keyof StayFlags) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const roomActions: RoomActions = {
    setRoomNumber: (roomId, roomNumber) => {
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, roomNumber } : r))
      );
    },
    setCount: (roomId, type, count) => {
      setRooms((prev) =>
        prev.map((r) => {
          if (r.id !== roomId) return r;
          const currentOfType = r.guests.filter((g) => g.type === type);
          const otherType = r.guests.filter((g) => g.type !== type);
          const diff = count - currentOfType.length;
          let updatedType = [...currentOfType];
          if (diff > 0) {
            const additions = Array.from({ length: diff }, () => ({
              id: uid(),
              type,
              name: ''
            }));
            updatedType = [...updatedType, ...additions];
          } else if (diff < 0) {
            updatedType = updatedType.slice(0, count);
          }
          return {
            ...r,
            [type === 'adult' ? 'adults' : 'children']: count,
            guests: [...updatedType, ...otherType]
          };
        })
      );
    },
    setRateCode: (roomId, rateCode) => {
      setRooms((prev) =>
        prev.map((r) => {
          if (r.id !== roomId) return r;
          const newRate = r.override ? r.rate : rateFor(r.typeCode, rateCode);
          return { ...r, rateCode, rate: newRate };
        })
      );
    },
    toggleOverride: (roomId) => {
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, override: !r.override } : r))
      );
    },
    setRate: (roomId, rate) => {
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, rate } : r))
      );
    },
    renameGuest: (roomId, guestId, name) => {
      setRooms((prev) =>
        prev.map((r) => {
          if (r.id !== roomId) return r;
          return {
            ...r,
            guests: r.guests.map((g) => (g.id === guestId ? { ...g, name } : g))
          };
        })
      );
    },
    removeGuest: (roomId, guestId) => {
      setRooms((prev) =>
        prev.map((r) => {
          if (r.id !== roomId) return r;
          const target = r.guests.find((g) => g.id === guestId);
          if (!target) return r;
          const filtered = r.guests.filter((g) => g.id !== guestId);
          return {
            ...r,
            adults: filtered.filter((g) => g.type === 'adult').length,
            children: filtered.filter((g) => g.type === 'child').length,
            guests: filtered
          };
        })
      );
    },
    removeRoom: (roomId) => {
      setRooms((prev) => prev.filter((r) => r.id !== roomId));
    }
  };

  const handleAddDraftRooms = (drafts: RoomDraft[], newArrival: string, newNights: number) => {
    if (newArrival !== arrival) handleArrivalChange(newArrival);
    if (newNights !== nights) handleNightsChange(newNights);

    const createdRooms: BookingRoom[] = drafts.map((draft) => {
      const type = roomTypes.find((t) => t.code === draft.typeCode);
      const usedNumbers = new Set(rooms.map((r) => r.roomNumber));
      const availableRoomNo = type?.roomNumbers.find((no) => !usedNumbers.has(no)) ?? '';

      return {
        id: uid(),
        typeCode: draft.typeCode,
        roomNumber: availableRoomNo,
        adults: draft.adults,
        children: draft.children,
        rateCode: draft.rateCode,
        override: draft.override,
        rate: draft.rate,
        guests: [
          ...Array.from({ length: draft.adults }, (_, i) => ({
            id: uid(),
            type: 'adult' as GuestType,
            name: i === 0 && rooms.length === 0 ? booker.name : ''
          })),
          ...Array.from({ length: draft.children }, () => ({
            id: uid(),
            type: 'child' as GuestType,
            name: ''
          }))
        ]
      };
    });

    setRooms((prev) => [...prev, ...createdRooms]);
    setRoomPickerOpen(false);
  };

  const validate = (): boolean => {
    const errs: ReservationErrors = {};
    if (!booker.name.trim()) errs.bookerName = 'Booker name is required';
    if (!payment.method) errs.paymentMethod = 'Payment method is required';
    if (!rooms.length) errs.rooms = 'At least one room is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleOpenReview = () => {
    if (validate()) {
      setReviewOpen(true);
    } else {
      toast.error('Please fix the highlighted errors before review.');
    }
  };

  const handleConfirmReservation = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success(`Reservation #${newFolioNumber} created successfully!`);
    setReviewOpen(false);
    onClose();
    if (onCreated) onCreated();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-stretch justify-end">
        {/* Backdrop: clicking outside DOES NOT close the modal per requirement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        {/* Modal Container: expanded width (w-full lg:w-[72rem] xl:w-[80rem] max-w-[95vw]), 2-column layout matching design */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          role="dialog"
          aria-modal="true"
          aria-label="New Reservation"
          className="relative z-10 flex h-full w-full lg:w-[72rem] xl:w-[82rem] max-w-[96vw] flex-col bg-slate-100 shadow-2xl border-l border-slate-200 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                aria-label="Back / Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-200"
              >
                <ArrowLeftIcon className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-ink tracking-tight sm:text-lg">
                  New Reservation
                </h1>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                  Folio: {newFolioNumber}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Quick Book Toggle */}
              <div className="flex items-center gap-2.5">
                <div className="flex flex-col items-end">
                  <span className="flex items-center gap-1 text-[12px] font-semibold text-ink">
                    <ZapIcon className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                    Quick Book
                  </span>
                  <span className="text-[10px] text-ink-muted hidden sm:inline">
                    Required fields only
                  </span>
                </div>
                <Switch
                  checked={quickBook}
                  onChange={() => setQuickBook(!quickBook)}
                  label="Quick Book toggle"
                />
              </div>
            </div>
          </header>

          {/* Form Content: 2-Column Split matching mockup */}
          <div className="scroll-thin flex-1 overflow-y-auto p-4 sm:p-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
              {/* LEFT COLUMN: Booker Information, Payment & Rate Settings, Statistics & Source */}
              <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
                <BookerCard
                  booker={booker}
                  onChange={(patch) => {
                    setBooker((prev) => ({ ...prev, ...patch }));
                    if (patch.name && errors.bookerName) {
                      setErrors((prev) => ({ ...prev, bookerName: undefined }));
                    }
                  }}
                  quickBook={quickBook}
                  errors={errors}
                />

                <PaymentCard
                  payment={payment}
                  onChange={(patch) => {
                    setPayment((prev) => ({ ...prev, ...patch }));
                    if (patch.method && errors.paymentMethod) {
                      setErrors((prev) => ({ ...prev, paymentMethod: undefined }));
                    }
                  }}
                  quickBook={quickBook}
                  errors={errors}
                />

                <StatisticsCard
                  statistics={statistics}
                  onChange={(patch) => setStatistics((prev) => ({ ...prev, ...patch }))}
                  errors={errors}
                />
              </div>

              {/* RIGHT COLUMN: Stay Dates, Rooms Section, Special Services */}
              <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
                <StayCard
                  arrival={arrival}
                  nights={nights}
                  departure={departure}
                  flags={flags}
                  onArrival={handleArrivalChange}
                  onNights={handleNightsChange}
                  onDeparture={handleDepartureChange}
                  onToggleFlag={handleToggleFlag}
                />

                <RoomsSection
                  rooms={rooms}
                  nights={nights}
                  actions={roomActions}
                  error={errors.rooms}
                  onOpenPicker={() => setRoomPickerOpen(true)}
                  onAddAnother={() => setRoomPickerOpen(true)}
                />

                <ServicesCard
                  services={services}
                  arrival={arrival}
                  nights={nights}
                  onOpen={() => setServicesOpen(true)}
                />
              </div>
            </div>
          </div>

          {/* Sticky Bottom Bar */}
          <footer className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-white px-5 py-3 shadow-sm sm:px-6">
            <div className="flex items-center gap-1.5 text-xs text-ink-muted">
              <span>{pluralize(rooms.length, 'room')}</span>
              <span>&bull;</span>
              <span>{pluralize(totalGuests, 'guest')}</span>
              <span>&bull;</span>
              <span>{pluralize(nights, 'night')}</span>
              <span className="ml-1 font-bold text-ink">
                Total {formatVnd(totals.grand)}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-slate-50 hover:border-slate-300"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleOpenReview}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-ink/90 shadow-sm"
              >
                <EyeIcon className="h-3.5 w-3.5" />
                <span>Review & Confirm</span>
                <kbd className="hidden sm:inline-flex items-center rounded bg-slate-700 px-1.5 py-0.5 text-[10px] font-mono text-slate-200">
                  Ctrl ↵
                </kbd>
              </button>
            </div>
          </footer>
        </motion.div>
      </div>

      {/* Sub Modals */}
      {roomPickerOpen && (
        <SelectRoomTypesModal
          arrival={arrival}
          nights={nights}
          onClose={() => setRoomPickerOpen(false)}
          onAdd={handleAddDraftRooms}
        />
      )}

      {servicesOpen && (
        <SpecialServicesModal
          initial={services}
          arrival={arrival}
          nights={nights}
          onClose={() => setServicesOpen(false)}
          onSave={(items) => {
            setServices(items);
            setServicesOpen(false);
          }}
        />
      )}

      {reviewOpen && (
        <ReviewConfirmModal
          folio={newFolioNumber}
          booker={booker}
          payment={payment}
          arrival={arrival}
          departure={departure}
          nights={nights}
          flags={flags}
          rooms={rooms}
          services={services}
          totals={totals}
          onBack={() => setReviewOpen(false)}
          onConfirm={handleConfirmReservation}
        />
      )}
    </>
  );
}
