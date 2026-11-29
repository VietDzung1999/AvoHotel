import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  worksheetRooms,
  type AmenityLogEntry,
  type HkLogEntry,
  type PostedBill,
  type WorksheetRoom } from
'../data/worksheet';
import { LocationScreen } from '../components/worksheet/LocationScreen';
import { RoomListScreen } from '../components/worksheet/RoomListScreen';
import { RoomDetailPanel, type RoomDraft } from '../components/worksheet/RoomDetailPanel';
import { PostItemModal, type PostDraft } from '../components/worksheet/PostItemModal';
import { AmenityPostingModal, type AmenityPostingDraft } from '../components/worksheet/AmenityPostingModal';
import { notify } from '../components/notify';

const hotelDate = '08/03/2026';
const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

/**
 * Worksheet Online: choose a location, work the room list, then open one room to
 * change its status, post House Keeping bills and manage amenities.
 */
export function WorksheetOnlinePage() {
  const [rooms, setRooms] = useState<WorksheetRoom[]>(worksheetRooms);
  const [location, setLocation] = useState<{building: string;floor: string | null;} | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [postCategory, setPostCategory] = useState<string | null>(null);
  const [amenityOpen, setAmenityOpen] = useState(false);

  const selectedRoom = rooms.find((room) => room.number === selected) ?? null;

  const updateRoom = (updater: (room: WorksheetRoom) => WorksheetRoom) => {
    if (!selected) return;
    setRooms((prev) => prev.map((room) => room.number === selected ? updater(room) : room));
  };

  const saveRoom = (draft: RoomDraft) => {
    updateRoom((room) => ({
      ...room,
      hkState: draft.hkState,
      occupancy: draft.occupancy,
      tags: draft.tags,
      cleaning: draft.hkState === 'Dirty' ? room.cleaning : false
    }));
    notify.success({
      title: `Room ${selected} updated`,
      description: `${draft.hkState} · ${draft.occupancy}`
    });
  };

  const postBill = (draft: PostDraft) => {
    const time = clock();
    updateRoom((room) => {
      const bill: PostedBill = {
        id: `${room.number}-bill-${Date.now()}`,
        billNo: draft.billNo,
        date: hotelDate,
        time,
        category: draft.category,
        payment: draft.payment,
        note: draft.note || undefined,
        by: 'AIV',
        lines: draft.lines,
        subtotal: draft.subtotal,
        service: draft.service,
        tax: draft.tax,
        total: draft.total,
        status: 'Posted'
      };
      const log: HkLogEntry[] = draft.lines.map((line, index) => ({
        id: `${room.number}-log-${Date.now()}-${index}`,
        date: hotelDate,
        time,
        category: draft.category,
        item: line.item,
        quantity: line.quantity,
        amount: line.amount,
        billNo: draft.billNo,
        by: 'AIV',
        status: 'Posted'
      }));
      return { ...room, bills: [...room.bills, bill], hkLog: [...room.hkLog, ...log] };
    });
    setPostCategory(null);
    notify.success({
      title: `Bill ${draft.billNo} posted`,
      description: `${draft.lines.length} item${draft.lines.length > 1 ? 's' : ''} · room ${selected}`
    });
  };

  const saveAmenityPosting = (draft: AmenityPostingDraft) => {
    const time = clock();
    updateRoom((room) => {
      const log: AmenityLogEntry[] = [];
      const stamp = Date.now();

      const amenitySetup = room.amenitySetup.map((line) => {
        const posted = draft.setup[line.code] ?? line.posted;
        if (posted !== line.posted) {
          log.push({
            id: `${room.number}-al-${stamp}-${line.code}`,
            date: hotelDate,
            time,
            kind: 'Setup',
            item: line.name,
            quantity: posted,
            by: 'AIV'
          });
        }
        return { ...line, posted };
      });

      const newExtras = draft.extras.map((entry, index) => ({
        id: `${room.number}-ex-${stamp}-${index}`,
        name: entry.name,
        unit: entry.unit,
        quantity: entry.quantity,
        borrowedAt: `${hotelDate} ${time}`,
        staff: 'AIV',
        note: entry.reason,
        returnable: entry.returnable
      }));
      draft.extras.forEach((entry, index) =>
      log.push({
        id: `${room.number}-al-${stamp}-ex-${index}`,
        date: hotelDate,
        time,
        kind: 'Extra',
        item: entry.name,
        quantity: entry.quantity,
        by: 'AIV'
      })
      );

      const newReturnLines = newExtras.
      filter((entry) => entry.returnable).
      map((entry) => ({
        id: `${entry.id}-rt`,
        name: entry.name,
        unit: entry.unit,
        quantity: entry.quantity,
        dueBy: `${room.departure} 12:00`
      }));

      const returnedIds = draft.returns.map((entry) => entry.id);
      draft.returns.forEach((entry, index) =>
      log.push({
        id: `${room.number}-al-${stamp}-rt-${index}`,
        date: hotelDate,
        time,
        kind: 'Return',
        item: entry.name,
        quantity: entry.quantity,
        by: 'AIV'
      })
      );

      return {
        ...room,
        amenitySetup,
        amenityExtras: [
        ...room.amenityExtras.filter((entry) => !returnedIds.includes(`${entry.id}-rt`)),
        ...newExtras],

        amenityReturns: [
        ...room.amenityReturns.filter((entry) => !returnedIds.includes(entry.id)),
        ...newReturnLines],

        amenityLog: [...room.amenityLog, ...log]
      };
    });
    setAmenityOpen(false);
    notify.success({
      title: `Amenity posting saved`,
      description: `Room ${selected} · ${draft.extras.length} extra, ${draft.returns.length} returned`
    });
  };

  return (
    <main className="relative h-full w-full overflow-hidden bg-slate-100">
      {location === null ?
      <LocationScreen rooms={rooms} onSelect={(building, floor) => setLocation({ building, floor })} /> :

      <RoomListScreen
        rooms={rooms}
        building={location.building}
        floor={location.floor}
        selected={selected}
        onBack={() => {
          setLocation(null);
          setSelected(null);
        }}
        onSelectRoom={setSelected} />

      }

      <AnimatePresence>
        {selectedRoom &&
        <RoomDetailPanel
          key={selectedRoom.number}
          room={selectedRoom}
          onClose={() => setSelected(null)}
          onSave={saveRoom}
          onOpenPostItem={setPostCategory}
          onOpenAmenityPosting={() => setAmenityOpen(true)} />

        }
      </AnimatePresence>

      <AnimatePresence>
        {selectedRoom && postCategory &&
        <PostItemModal
          key={`post-${selectedRoom.number}-${postCategory}`}
          room={selectedRoom}
          categoryCode={postCategory}
          onClose={() => setPostCategory(null)}
          onPost={postBill} />

        }
      </AnimatePresence>

      <AnimatePresence>
        {selectedRoom && amenityOpen &&
        <AmenityPostingModal
          key={`amenity-${selectedRoom.number}`}
          room={selectedRoom}
          onClose={() => setAmenityOpen(false)}
          onSave={saveAmenityPosting} />

        }
      </AnimatePresence>
    </main>);

}