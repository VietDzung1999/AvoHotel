import React, { useMemo, useRef, useState } from 'react';
import {
  CheckIcon,
  LockIcon,
  PlayIcon,
  Loader2Icon,
  CircleCheckBigIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  MoonStarIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  pendingCheckOuts,
  pendingCheckIns,
  roomCharges as initialCharges,
  cutOffSteps,
  mockFailingStep,
  mockDiscrepancyRows,
  HOTEL_DATE,
  type FolioTicket,
  type RoomCharge,
} from '../data/nightAudit';
import { useConfirm } from '../components/ConfirmDialog';
import { BookingDetailModal, type BookingAction } from '../components/nightAudit/BookingDetailModal';
import { ChangeFolioModal, type ChangeFolioPayload } from '../components/nightAudit/ChangeFolioModal';

const STEP_TITLES = ['Check Pending Check-Outs', 'Check Pending Check-Ins', 'Post Room Charge', 'Cut Off & Audit Summary'];

const vnd = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)} VND`;
const vnDate = (d: string) => new Date(d).toLocaleDateString('vi-VN');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type StepStatus = 'pending' | 'in-progress' | 'completed' | 'error';
type Log = { message: string; type: 'info' | 'success' | 'error'; timestamp: string; grid?: Record<string, string>[] };

export function NightAuditPage({ onFinish }: { onFinish?: () => void }) {
  const [step, setStep] = useState(1);
  const [checkOuts, setCheckOuts] = useState<FolioTicket[]>(pendingCheckOuts);
  const [checkIns, setCheckIns] = useState<FolioTicket[]>(pendingCheckIns);
  const [charges, setCharges] = useState<RoomCharge[]>(initialCharges);
  const [success, setSuccess] = useState(false);
  const confirm = useConfirm();
  const [detail, setDetail] = useState<{ ticket: FolioTicket; mode: 'checkout' | 'checkin' } | null>(null);
  const [changeFolioTicket, setChangeFolioTicket] = useState<FolioTicket | null>(null);

  const removeFrom = (mode: 'checkout' | 'checkin', folio: string) =>
    (mode === 'checkout' ? setCheckOuts : setCheckIns)((prev) => prev.filter((x) => x.folioNum !== folio));

  const handleAction = async (action: BookingAction, t: FolioTicket, payload?: { departureDate?: string }) => {
    const mode = detail?.mode ?? 'checkout';
    const room = t.roomCode ? `Room ${t.roomCode}` : t.folioNum;
    switch (action) {
      case 'settle': {
        const updated = { ...t, folioBalance: 0, deposit: (t.deposit ?? 0) + t.folioBalance };
        setCheckOuts((prev) => prev.map((x) => (x.folioNum === t.folioNum ? updated : x)));
        setDetail({ ticket: updated, mode });
        toast.success(`${room}: balance ${vnd(t.folioBalance)} settled`);
        return;
      }
      case 'change-folio':
        setChangeFolioTicket(t);
        return;
      case 'checkout':
        if (!(await confirm({ title: 'Ready to check out?', description: `${room} - Balance: 0`, tone: 'question', confirmText: 'Check Out Now' }))) return;
        removeFrom('checkout', t.folioNum);
        toast.success(`${room} checked out`);
        break;
      case 'extend':
        removeFrom('checkout', t.folioNum);
        toast.success(`${room}: departure extended to ${vnDate(payload?.departureDate ?? t.departureDate)}`);
        break;
      case 'checkin':
        removeFrom('checkin', t.folioNum);
        toast.success(`${room} checked in`);
        break;
      case 'noshow':
        if (!(await confirm({ title: 'Mark as No-Show?', description: `${t.guestName} (${t.folioNum}) will be marked as No-Show. No-show charge may apply.`, tone: 'warning', confirmText: 'Mark No-Show' }))) return;
        removeFrom('checkin', t.folioNum);
        toast.warning(`${t.folioNum} marked as No-Show`);
        break;
      case 'cancel':
        if (!(await confirm({ title: 'Cancel reservation?', description: `Reservation ${t.folioNum} of ${t.guestName} will be cancelled.`, tone: 'danger', confirmText: 'Cancel Booking', cancelText: 'Keep' }))) return;
        removeFrom('checkin', t.folioNum);
        toast.error(`${t.folioNum} cancelled`);
        break;
    }
    setDetail(null);
  };

  const coBookers = checkOuts.filter((t) => t.guestType === 'B');
  const ciBookers = checkIns.filter((t) => t.guestType === 'B');
  const step1Done = coBookers.length === 0;
  const step2Done = ciBookers.length === 0;
  const step3Done = charges.every((c) => c.posted);

  const isUnlocked = (n: number) => n <= 2 || (n === 3 && step1Done && step2Done) || (n === 4 && step3Done && step1Done && step2Done);
  const progress = { 1: 0, 2: 37, 3: 62, 4: 100 }[step as 1 | 2 | 3 | 4];

  const handleChangeFolioConfirm = (payload: ChangeFolioPayload) => {
    if (!changeFolioTicket) return;
    const source = changeFolioTicket;

    if (payload.type === 'transfer') {
      const updateList = (list: FolioTicket[]) =>
        list.map((item) => {
          if (item.folioNum === source.folioNum) {
            return { ...item, folioBalance: item.folioBalance - payload.amount };
          }
          if (item.folioNum === payload.targetFolioNum) {
            return { ...item, folioBalance: item.folioBalance + payload.amount };
          }
          return item;
        });

      setCheckOuts(updateList);
      setCheckIns(updateList);
      if (detail && detail.ticket.folioNum === source.folioNum) {
        setDetail({
          ...detail,
          ticket: { ...detail.ticket, folioBalance: detail.ticket.folioBalance - payload.amount },
        });
      }
      toast.success(
        `Đã chuyển ${vnd(payload.amount)} từ ${source.folioNum} sang ${payload.targetFolioNum}`
      );
    } else {
      const updatedTicket: FolioTicket = {
        ...source,
        folioNum: payload.newFolioNum,
        folioBalance: source.folioBalance + payload.adjustmentAmount,
      };
      const updateList = (list: FolioTicket[]) =>
        list.map((item) => (item.folioNum === source.folioNum ? updatedTicket : item));

      setCheckOuts(updateList);
      setCheckIns(updateList);
      if (detail && detail.ticket.folioNum === source.folioNum) {
        setDetail({ ...detail, ticket: updatedTicket });
      }
      toast.success(
        `Đã cập nhật Folio ${updatedTicket.folioNum}${
          payload.adjustmentAmount !== 0 ? ` (${vnd(payload.adjustmentAmount)})` : ''
        }`
      );
    }

    setChangeFolioTicket(null);
  };

  if (success) return <SuccessScreen onBack={onFinish} />;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-slate-50">
      {/* Stepper */}
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mb-3 flex items-center gap-2">
          <MoonStarIcon className="h-5 w-5 text-brand" />
          <h1 className="text-lg font-semibold text-ink">Night Audit</h1>
          <span className="ml-2 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
            Hotel date {vnDate(HOTEL_DATE)}
          </span>
        </div>
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 right-4 top-4 h-1 rounded bg-slate-200">
            <div className="h-1 rounded bg-brand transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="relative flex justify-between">
            {STEP_TITLES.map((title, i) => {
              const n = i + 1;
              const unlocked = isUnlocked(n);
              const active = n === step;
              const done = n < step;
              return (
                <button
                  key={n}
                  disabled={!unlocked}
                  onClick={() => setStep(n)}
                  className={`flex w-40 flex-col items-center gap-1.5 ${unlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'}`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${
                      active
                        ? 'border-brand bg-brand text-white shadow-md shadow-brand/30'
                        : done
                        ? 'border-green-500 bg-green-500 text-white'
                        : 'border-slate-300 bg-white text-slate-500'
                    }`}
                  >
                    {done ? <CheckIcon className="h-4 w-4" /> : !unlocked ? <LockIcon className="h-3.5 w-3.5" /> : n}
                  </span>
                  <span className={`text-center text-xs ${active ? 'font-semibold text-brand-700' : 'text-ink-muted'}`}>{title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-6">
        {step === 1 && (
          <TicketStep
            title="Pending Check-Outs"
            dateLabel="Departure"
            dateField="departureDate"
            items={coBookers}
            emptyText="All guests due out today have been checked out."
            onNext={() => setStep(2)}
            onCardClick={(t) => setDetail({ ticket: t, mode: 'checkout' })}
          />
        )}
        {step === 2 && (
          <TicketStep
            title="Pending Check-Ins"
            dateLabel="Arrival"
            dateField="arrivalDate"
            items={ciBookers}
            emptyText="No pending arrivals for today."
            onNext={() => setStep(3)}
            nextDisabled={!step1Done}
            onCardClick={(t) => setDetail({ ticket: t, mode: 'checkin' })}
          />
        )}
        {step === 3 && <RoomChargeStep charges={charges} setCharges={setCharges} onNext={() => setStep(4)} />}
        {step === 4 && <AuditSummaryStep onSuccess={() => setSuccess(true)} />}
      </div>
      {detail && (
        <BookingDetailModal ticket={detail.ticket} mode={detail.mode} onClose={() => setDetail(null)} onAction={handleAction} />
      )}
      {changeFolioTicket && (
        <ChangeFolioModal
          ticket={changeFolioTicket}
          availableFolios={[...checkOuts, ...checkIns]}
          onClose={() => setChangeFolioTicket(null)}
          onConfirm={handleChangeFolioConfirm}
        />
      )}
    </div>
  );
}

/* ---------------- Step 1 & 2 ---------------- */
function TicketStep({
  title,
  items,
  dateLabel,
  dateField,
  emptyText,
  onNext,
  onCardClick,
  nextDisabled,
}: {
  title: string;
  items: FolioTicket[];
  dateLabel: string;
  dateField: 'arrivalDate' | 'departureDate';
  emptyText: string;
  onNext: () => void;
  onCardClick: (t: FolioTicket) => void;
  nextDisabled?: boolean;
}) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">
          {title}
          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
            Total rooms: {items.length}
          </span>
        </h2>
        {items.length === 0 && <NextButton onClick={onNext} disabled={nextDisabled} />}
      </div>

      {items.length === 0 ? (
        <EmptyState text={emptyText} />
      ) : (
        <div className="space-y-3">
          {items.map((t) => (
            <button
              key={t.folioNum}
              onClick={() => onCardClick(t)}
              className="grid w-full grid-cols-2 items-start gap-x-4 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-brand-300 hover:shadow-md sm:grid-cols-4 lg:grid-cols-[2fr_1fr_0.7fr_0.7fr_1fr_0.7fr_0.9fr_1.4fr_1fr_1.6fr]"
            >
              <Field label="Guest" wrap className="col-span-2 lg:col-span-1" title={t.guestName}>
                <span className="break-words">{t.guestName}</span>
              </Field>
              <Field label="Company">{t.companyName || 'N/A'}</Field>
              <Field label="Room">{t.roomCode || 'N/A'}</Field>
              <Field label="Type">{t.roomTypeCode}</Field>
              <Field label="Rate">{new Intl.NumberFormat('vi-VN').format(t.roomRate)}</Field>
              <Field label="Guests">{t.numGuest}</Field>
              <Field label="Folio">{t.folioNum}</Field>
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wide text-ink-faint">Balance</div>
                <div
                  className={`whitespace-nowrap text-sm font-bold tabular-nums ${
                    t.folioBalance > 0 ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  {vnd(t.folioBalance)}
                </div>
              </div>
              <Field label={dateLabel}>{vnDate(t[dateField])}</Field>
              <Field label="Notice">{t.notice || ''}</Field>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  children,
  wrap,
  className = '',
  title,
}: {
  label: string;
  children: React.ReactNode;
  wrap?: boolean;
  className?: string;
  title?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`} title={title ?? (typeof children === 'string' ? children : undefined)}>
      <div className="text-[11px] uppercase tracking-wide text-ink-faint">{label}</div>
      <div className={`text-sm font-medium text-ink ${wrap ? 'break-words' : 'truncate'}`}>{children}</div>
    </div>
  );
}

/* ---------------- Step 3 ---------------- */
function RoomChargeStep({
  charges,
  setCharges,
  onNext,
}: {
  charges: RoomCharge[];
  setCharges: React.Dispatch<React.SetStateAction<RoomCharge[]>>;
  onNext: () => void;
}) {
  const confirm = useConfirm();
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [autoPost, setAutoPost] = useState(false);
  const [processing, setProcessing] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const pending = charges.filter((c) => !c.posted);
  const allPosted = pending.length === 0;
  const allChecked = pending.length > 0 && pending.every((c) => selected.has(c.id));
  const someChecked = pending.some((c) => selected.has(c.id));
  const totals = useMemo(
    () => ({
      amount: pending.reduce((s, c) => s + c.amount, 0),
      bf: pending.reduce((s, c) => s + c.breakfastAmount, 0),
    }),
    [pending]
  );

  const toggle = (id: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const post = async () => {
    const targets = autoPost ? pending : pending.filter((c) => selected.has(c.id));
    if (targets.length === 0) return toast.warning('Please select at least one room charge to post');
    if (!autoPost && !(await confirm({ title: 'Post room charges?', description: `Are you sure you want to post ${targets.length} room charge(s)?`, tone: 'question', confirmText: 'Post' }))) return;
    setBusy(true);
    for (const c of targets) {
      setProcessing(c.id);
      await sleep(350);
      setCharges((prev) => prev.map((x) => (x.id === c.id ? { ...x, posted: true } : x)));
    }
    setProcessing(null);
    setSelected(new Set());
    setBusy(false);
    toast.success(`${targets.length} room charge(s) posted successfully`);
  };

  if (allPosted)
    return (
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex justify-end">
          <NextButton onClick={onNext} />
        </div>
        <EmptyState text="All room charges for today have been posted." />
      </div>
    );

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-ink">
          Post Room Charge
          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
            Pending: {pending.length}
          </span>
        </h2>
        <div className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted">
            <span className={`relative h-5 w-9 rounded-full transition ${autoPost ? 'bg-brand' : 'bg-slate-300'}`}>
              <input type="checkbox" className="sr-only" checked={autoPost} onChange={(e) => setAutoPost(e.target.checked)} />
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${autoPost ? 'left-4' : 'left-0.5'}`} />
            </span>
            Auto post
          </label>
          <button
            onClick={post}
            disabled={busy || (!autoPost && !someChecked)}
            className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy && <Loader2Icon className="h-4 w-4 animate-spin" />}
            {busy ? 'Posting...' : autoPost ? 'Start Auto Post' : `Post Selected${someChecked ? ` (${selected.size})` : ''}`}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  disabled={autoPost}
                  checked={allChecked}
                  ref={(el) => el && (el.indeterminate = someChecked && !allChecked)}
                  onChange={() => setSelected(allChecked ? new Set() : new Set(pending.map((c) => c.id)))}
                  className="h-4 w-4 accent-brand"
                />
              </th>
              <th className="px-4 py-3">Folio</th>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Company / Booker</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Breakfast</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {charges.map((c) => (
              <tr
                key={c.id}
                className={`${c.posted ? 'bg-slate-50 text-ink-faint' : 'hover:bg-brand-50/40'} ${processing === c.id ? 'animate-pulse bg-amber-50' : ''}`}
              >
                <td className="px-4 py-2.5">
                  {!c.posted && (
                    <input
                      type="checkbox"
                      disabled={autoPost || busy}
                      checked={selected.has(c.id)}
                      onChange={() => toggle(c.id)}
                      className="h-4 w-4 accent-brand"
                    />
                  )}
                </td>
                <td className="px-4 py-2.5 font-medium">{c.folioNum}</td>
                <td className="px-4 py-2.5">{c.room}</td>
                <td className="px-4 py-2.5">{c.roomTypeCode}</td>
                <td className="px-4 py-2.5">{c.companyName || c.bookerName}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{vnd(c.amount)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{c.breakfastAmount ? vnd(c.breakfastAmount) : '-'}</td>
                <td className="px-4 py-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      c.posted ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {c.posted ? 'Posted' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-slate-50 text-sm font-semibold text-ink">
            <tr>
              <td colSpan={5} className="px-4 py-3 text-right">
                Total pending
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{vnd(totals.amount)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{vnd(totals.bf)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Step 4 ---------------- */
function AuditSummaryStep({ onSuccess }: { onSuccess: () => void }) {
  const [status, setStatus] = useState<Record<string, StepStatus>>(() =>
    Object.fromEntries(cutOffSteps.map((s) => [s.keyData, s.done ? 'completed' : s.error ? 'error' : 'pending']))
  );
  const [times, setTimes] = useState<Record<string, string>>({});
  const [logs, setLogs] = useState<Log[]>([]);
  const [running, setRunning] = useState(false);
  const [hasErrors, setHasErrors] = useState(false);
  const [errorsOnly, setErrorsOnly] = useState(false);
  const failedOnce = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string, type: Log['type'], grid?: Log['grid']) => {
    setLogs((prev) => [...prev, { message, type, grid, timestamp: new Date().toLocaleString('en-US') }]);
    setTimeout(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight }), 0);
  };

  const run = async () => {
    setRunning(true);
    setHasErrors(false);
    setLogs([]);
    addLog('Starting Night Audit...', 'info');
    let ok = true;
    for (const s of cutOffSteps) {
      if (status[s.keyData] === 'completed') continue;
      setStatus((p) => ({ ...p, [s.keyData]: 'in-progress' }));
      addLog(`Running ${s.keyData}...`, 'info');
      await sleep(600);
      const stamp = new Date().toLocaleTimeString('en-US');
      const fail = s.keyData === mockFailingStep && !failedOnce.current;
      setTimes((p) => ({ ...p, [s.keyData]: stamp }));
      if (fail) {
        failedOnce.current = true;
        setStatus((p) => ({ ...p, [s.keyData]: 'error' }));
        addLog(`${s.keyData}: Room status discrepancy found`, 'error', mockDiscrepancyRows);
        addLog(`Night Audit stopped due to error in ${s.keyData}`, 'error');
        ok = false;
        break;
      }
      setStatus((p) => ({ ...p, [s.keyData]: 'completed' }));
      addLog(`${s.keyData}: Success`, 'success');
    }
    setRunning(false);
    if (ok) {
      addLog('Night Audit completed successfully.', 'success');
      toast.success('Night Audit completed successfully');
      await sleep(800);
      onSuccess();
    } else {
      setHasErrors(true);
      addLog('Night Audit completed with errors.', 'error');
      toast.error('Night Audit completed with errors');
    }
  };

  const doneCount = Object.values(status).filter((s) => s === 'completed').length;
  const visible = cutOffSteps.filter((s) => !errorsOnly || status[s.keyData] === 'error');

  return (
    <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <section className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div>
            <h3 className="font-semibold text-ink">Cut Off Steps</h3>
            <p className="text-xs text-ink-muted">
              {doneCount}/{cutOffSteps.length} completed
            </p>
          </div>
          <div className="flex items-center gap-3">
            {hasErrors && (
              <label className="flex items-center gap-1.5 text-xs text-red-600">
                <input type="checkbox" className="accent-red-600" checked={errorsOnly} onChange={(e) => setErrorsOnly(e.target.checked)} />
                Show errors only
              </label>
            )}
            <button
              onClick={run}
              disabled={running}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm disabled:opacity-70 ${
                hasErrors ? 'bg-red-600 hover:bg-red-700' : 'bg-brand hover:bg-brand-600'
              }`}
            >
              {running ? <Loader2Icon className="h-4 w-4 animate-spin" /> : <PlayIcon className="h-4 w-4" />}
              {running ? 'Running...' : hasErrors ? 'Continue Run Night Audit' : 'Run Night Audit'}
            </button>
          </div>
        </header>
        <div className="h-1 bg-slate-100">
          <div className="h-1 bg-green-500 transition-all" style={{ width: `${(doneCount / cutOffSteps.length) * 100}%` }} />
        </div>
        <ol className="max-h-[60vh] divide-y divide-slate-50 overflow-auto">
          {visible.map((s) => (
            <li key={s.keyData} className="flex items-center gap-3 px-4 py-2.5">
              <StatusDot status={status[s.keyData]} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm text-ink">
                  {s.orderNo}. {s.steps} <span className="text-xs text-ink-faint">({s.keyData})</span>
                </div>
              </div>
              <span className="text-xs tabular-nums text-ink-faint">{times[s.keyData]}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <header className="border-b border-slate-100 px-4 py-3">
          <h3 className="font-semibold text-ink">Audit Logs</h3>
        </header>
        <div ref={logRef} className="max-h-[64vh] min-h-[200px] flex-1 space-y-2 overflow-auto p-4">
          {logs.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-faint">No logs yet. Press “Run Night Audit” to start.</p>
          ) : (
            logs.map((l, i) => (
              <div key={i} className="flex gap-2.5">
                <span className="mt-0.5">
                  {l.type === 'success' ? (
                    <CircleCheckBigIcon className="h-4 w-4 text-green-500" />
                  ) : l.type === 'error' ? (
                    <OctagonXIcon className="h-4 w-4 text-red-500" />
                  ) : (
                    <TriangleAlertIcon className="h-4 w-4 text-blue-500" />
                  )}
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <div className={l.type === 'error' ? 'text-red-700' : 'text-ink'}>{l.message}</div>
                  {l.grid && (
                    <div className="mt-1.5 overflow-auto rounded-md border border-red-200">
                      <table className="w-full text-xs">
                        <thead className="bg-red-50 text-red-700">
                          <tr>
                            {Object.keys(l.grid[0]).map((k) => (
                              <th key={k} className="px-2 py-1 text-left font-semibold">
                                {k}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {l.grid.map((r, j) => (
                            <tr key={j} className="border-t border-red-100">
                              {Object.values(r).map((v, k) => (
                                <td key={k} className="px-2 py-1">
                                  {v}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="text-[11px] text-ink-faint">{l.timestamp}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function StatusDot({ status }: { status: StepStatus }) {
  if (status === 'in-progress') return <Loader2Icon className="h-4 w-4 animate-spin text-brand" />;
  if (status === 'completed') return <CircleCheckBigIcon className="h-4 w-4 text-green-500" />;
  if (status === 'error') return <OctagonXIcon className="h-4 w-4 text-red-500" />;
  return <span className="mx-1 h-2.5 w-2.5 rounded-full bg-slate-300" />;
}

/* ---------------- Shared ---------------- */
function NextButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
    >
      Next Step <ArrowRightIcon className="h-4 w-4" />
    </button>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
      <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
        <CheckIcon className="h-7 w-7 text-green-600" />
      </span>
      <p className="font-semibold text-ink">All clear!</p>
      <p className="text-sm text-ink-muted">{text}</p>
    </div>
  );
}

function SuccessScreen({ onBack }: { onBack?: () => void }) {
  const next = new Date(HOTEL_DATE);
  next.setDate(next.getDate() + 1);
  return (
    <div className="flex h-full items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-lg">
        <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CircleCheckBigIcon className="h-9 w-9 text-green-600" />
        </span>
        <h2 className="text-xl font-semibold text-ink">Night Audit Completed</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Hotel date moved from <b>{vnDate(HOTEL_DATE)}</b> to <b>{next.toLocaleDateString('vi-VN')}</b>.
        </p>
        <button
          onClick={() => {
            toast.success(`Hotel date updated to ${next.toLocaleDateString('vi-VN')}`);
            onBack?.();
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Back to Room Map
        </button>
      </div>
    </div>
  );
}
