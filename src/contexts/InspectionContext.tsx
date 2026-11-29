import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  initialRequests,
  checklistTemplate,
  findingsOf,
  nowLabel,
  type ChecklistResult,
  type InspectionRequest } from
'../data/inspections';

type RequestPayload = {
  room: string;
  rooms?: string[];
  groupName?: string | null;
  guest: string;
  roomType: string;
  folio: string;
  confirmation: string;
  guests: number;
  floor: string;
  requestedBy?: string;
};

export type InspectionNotice = {
  id: string;
  tone: 'completed' | 'findings' | 'requested' | 'cancelled';
  room: string;
  roomNumber: string;
  status: string;
  rooms: string[];
  subtitle: string;
  detail: string;
  time: string;
};

type InspectionContextValue = {
  requests: InspectionRequest[];
  requestFor: (room: string) => InspectionRequest | undefined;
  groupRequestFor: (groupName: string | null) => InspectionRequest | undefined;
  createRequest: (payload: RequestPayload) => void;
  cancelRequest: (id: string) => void;
  startInspection: (id: string, staff: string) => void;
  setChecklistResult: (id: string, itemId: string, result: ChecklistResult, note?: string | null) => void;
  passAll: (id: string) => void;
  completeInspection: (id: string, hkRemark: string) => void;
  confirmResult: (id: string) => void;
  acknowledgeRequest: (id: string) => void;
  updateRemark: (id: string, hkRemark: string) => void;
  foNotices: InspectionNotice[];
  hkNotices: InspectionNotice[];
  /** Notices already opened by the user are removed from the feeds. */
  markNoticeRead: (id: string) => void;
  /** Room the cashier screen should focus and open, set from a notification. */
  focusRoom: string | null;
  focusOnRoom: (room: string) => void;
  clearFocusRoom: () => void;
};

const InspectionContext = createContext<InspectionContextValue | null>(null);

export function InspectionProvider({ children }: {children: React.ReactNode;}) {
  const [requests, setRequests] = useState<InspectionRequest[]>(initialRequests);
  const [focusRoom, setFocusRoom] = useState<string | null>(null);
  const [readNotices, setReadNotices] = useState<string[]>([]);

  const markNoticeRead = useCallback(
    (id: string) => setReadNotices((prev) => prev.includes(id) ? prev : [...prev, id]),
    []
  );

  const focusOnRoom = useCallback((room: string) => setFocusRoom(room), []);
  const clearFocusRoom = useCallback(() => setFocusRoom(null), []);

  const isLive = (request: InspectionRequest) =>
  request.status !== 'Cancelled' && request.status !== 'Confirmed';

  const requestFor = useCallback(
    (room: string) =>
    requests.find((request) => request.rooms.includes(room) && isLive(request)) ??
    requests.find((request) => request.rooms.includes(room)),
    [requests]
  );

  const groupRequestFor = useCallback(
    (groupName: string | null) =>
    groupName ?
    requests.find((request) => request.groupName === groupName && request.rooms.length > 1 && isLive(request)) :
    undefined,
    [requests]
  );

  const createRequest = useCallback((payload: RequestPayload) => {
    const stamp = nowLabel();
    const rooms = payload.rooms?.length ? payload.rooms : [payload.room];
    const requestedBy = payload.requestedBy ?? 'AIV (FO)';
    setRequests((prev) => [
    {
      id: `req-${payload.room}-${Date.now()}`,
      room: payload.room,
      rooms,
      groupName: payload.groupName ?? null,
      guest: payload.guest,
      roomType: payload.roomType,
      folio: payload.folio,
      confirmation: payload.confirmation,
      guests: payload.guests,
      floor: payload.floor,
      status: 'Requested',
      requestedAt: stamp.full,
      requestTime: stamp.short,
      requestedBy,
      hkStaff: null,
      startTime: null,
      completedTime: null,
      confirmedTime: null,
      hkRemark: null,
      checklist: checklistTemplate.map((item) => ({ ...item })),
      timeline: [
      {
        time: stamp.stamp,
        title: rooms.length > 1 ? 'FO sent group inspection request' : 'FO sent inspection request',
        actor: requestedBy.split(' ')[0],
        done: true
      },
      { time: 'Pending', title: 'Inspection started', actor: null, done: false },
      { time: 'Pending', title: 'Inspection completed', actor: null, done: false }],

      hkAcknowledged: false
    },
    ...prev]
    );
  }, []);

  const cancelRequest = useCallback((id: string) => {
    const stamp = nowLabel();
    setRequests((prev) =>
    prev.map((request) =>
    request.id === id && request.status === 'Requested' ?
    {
      ...request,
      status: 'Cancelled',
      cancelledTime: stamp.full,
      hkAcknowledged: false,
      timeline: [
      ...request.timeline.filter((entry) => entry.done),
      { time: stamp.stamp, title: 'Request cancelled by FO', actor: null, done: true }]

    } :
    request
    )
    );
  }, []);

  const startInspection = useCallback((id: string, staff: string) => {
    const stamp = nowLabel();
    setRequests((prev) =>
    prev.map((request) =>
    request.id === id ?
    {
      ...request,
      status: 'In Processing',
      hkStaff: staff,
      hkAcknowledged: true,
      startTime: stamp.full,
      /** Everything starts as passed; housekeeping only flags exceptions. */
      checklist: request.checklist.map((item) => ({ ...item, result: 'ok' as const, note: null })),
      timeline: [
      ...request.timeline.filter((entry) => entry.done),
      { time: stamp.stamp, title: 'Inspection started', actor: staff, done: true },
      { time: 'Pending', title: 'Inspection completed', actor: null, done: false }]

    } :
    request
    )
    );
  }, []);

  const setChecklistResult = useCallback(
    (id: string, itemId: string, result: ChecklistResult, note: string | null = null) => {
      setRequests((prev) =>
      prev.map((request) =>
      request.id === id ?
      {
        ...request,
        checklist: request.checklist.map((item) =>
        item.id === itemId ? { ...item, result, note: result === 'fail' ? note : null } : item
        )
      } :
      request
      )
      );
    },
    []
  );

  const passAll = useCallback((id: string) => {
    setRequests((prev) =>
    prev.map((request) =>
    request.id === id ?
    { ...request, checklist: request.checklist.map((item) => ({ ...item, result: 'ok', note: null })) } :
    request
    )
    );
  }, []);

  const completeInspection = useCallback((id: string, hkRemark: string) => {
    const stamp = nowLabel();
    setRequests((prev) =>
    prev.map((request) => {
      if (request.id !== id) return request;
      const findings = request.checklist.filter((item) => item.result === 'fail').length;
      return {
        ...request,
        status: 'Completed',
        completedTime: stamp.full,
        hkRemark: hkRemark.trim() ?
        hkRemark.trim() :
        findings ?
        'Issues found during inspection.' :
        'Room is ready for checkout.',
        timeline: [
        ...request.timeline.filter((entry) => entry.done),
        {
          time: stamp.stamp,
          title: `Inspection completed · ${findings ? `${findings} finding(s)` : 'no findings'}`,
          actor: request.hkStaff,
          done: true
        },
        { time: 'Pending', title: 'Waiting for FO confirmation', actor: null, done: false }]

      };
    })
    );
  }, []);

  const confirmResult = useCallback((id: string) => {
    const stamp = nowLabel();
    setRequests((prev) =>
    prev.map((request) =>
    request.id === id ?
    {
      ...request,
      status: 'Confirmed',
      confirmedTime: stamp.full,
      timeline: [
      ...request.timeline.filter((entry) => entry.done),
      { time: stamp.stamp, title: 'Result confirmed by FO', actor: 'AIV', done: true }]

    } :
    request
    )
    );
  }, []);

  const updateRemark = useCallback((id: string, hkRemark: string) => {
    setRequests((prev) => prev.map((request) => request.id === id ? { ...request, hkRemark } : request));
  }, []);

  const acknowledgeRequest = useCallback((id: string) => {
    setRequests((prev) =>
    prev.map((request) => request.id === id ? { ...request, hkAcknowledged: true } : request)
    );
  }, []);

  const foNotices: InspectionNotice[] = useMemo(
    () =>
    requests.
    filter((request) => request.status === 'Completed' && !readNotices.includes(request.id)).
    map((request) => {
      const findings = findingsOf(request);
      return {
        id: request.id,
        tone: findings ? 'findings' as const : 'completed' as const,
        room: `Room ${request.room}`,
        roomNumber: request.room,
        rooms: request.rooms,
        status: findings ? `Completed · ⚠ ${findings} Findings` : 'Completed',
        subtitle: request.guest,
        detail: findings ? `${findings} item(s) need cashier review` : 'Inspection completed',
        time: request.completedTime?.slice(-8) ?? ''
      };
    }),
    [requests, readNotices]
  );

  const hkNotices: InspectionNotice[] = useMemo(
    () =>
    requests.
    filter(
      (request) =>
      !request.hkAcknowledged &&
      !readNotices.includes(request.id) && (
      request.status === 'Requested' || request.status === 'Cancelled')
    ).
    map((request) => ({
      id: request.id,
      tone: request.status === 'Cancelled' ? 'cancelled' as const : 'requested' as const,
      room: `Room ${request.room}`,
      roomNumber: request.room,
      rooms: request.rooms,
      status: request.status === 'Cancelled' ? 'Cancelled' : 'New Request',
      subtitle: request.guest,
      detail:
      request.status === 'Cancelled' ? 'Withdrawn by front office' : `Sent by ${request.requestedBy}`,
      time: request.requestTime
    })),
    [requests, readNotices]
  );

  const value = useMemo(
    () => ({
      requests,
      requestFor,
      groupRequestFor,
      createRequest,
      cancelRequest,
      startInspection,
      setChecklistResult,
      passAll,
      completeInspection,
      confirmResult,
      acknowledgeRequest,
      updateRemark,
      foNotices,
      hkNotices,
      markNoticeRead,
      focusRoom,
      focusOnRoom,
      clearFocusRoom
    }),
    [
    requests,
    requestFor,
    groupRequestFor,
    createRequest,
    cancelRequest,
    startInspection,
    setChecklistResult,
    passAll,
    completeInspection,
    confirmResult,
    acknowledgeRequest,
    updateRemark,
    foNotices,
    hkNotices,
    markNoticeRead,
    focusRoom,
    focusOnRoom,
    clearFocusRoom]

  );

  return <InspectionContext.Provider value={value}>{children}</InspectionContext.Provider>;
}

export function useInspections() {
  const context = useContext(InspectionContext);
  if (!context) throw new Error('useInspections must be used within an InspectionProvider');
  return context;
}