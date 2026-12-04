import React, { useRef, useState } from 'react';
import { toast } from 'sonner';
import { CheckIcon, EraserIcon, PenLineIcon, PrinterIcon, SendIcon, SignatureIcon, Trash2Icon, UploadIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import { formatVnd, type BookingDetail } from '../../data/reservations';

type RegistrationCardModalProps = {
  detail: BookingDetail;
  onSaveSignature?: (payload: { signatureUrl: string; signedBy: string; signedAt: string } | null) => void;
  onClose: () => void;
};

function formatSignedTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const dd = pad(date.getDate());
  const mm = pad(date.getMonth() + 1);
  const yy = String(date.getFullYear()).slice(-2);
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${dd}/${mm}/${yy} ${hh}:${min}`;
}

function Row({ label, value }: {label: string;value: React.ReactNode;}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-1.5 last:border-0">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">{label}</span>
      <span className="text-right text-xs font-medium text-ink">{value}</span>
    </div>);

}

/** Printable registration card handed to the guest at the desk. */
export function RegistrationCardModal({ detail, onSaveSignature, onClose }: RegistrationCardModalProps) {
  const firstRoom = detail.rooms[0];
  const primaryGuest = detail.identification[0];
  const [signing, setSigning] = useState(false);
  const [hasStroke, setHasStroke] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const isDrawingRef = useRef(false);

  const getCanvasPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(event.pointerId);
    const { x, y } = getCanvasPoint(event);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    setHasStroke(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCanvasPoint(event);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    canvasRef.current?.releasePointerCapture(event.pointerId);
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
  };

  const handleSaveCanvasSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasStroke) {
      toast.error('Please draw a signature first');
      return;
    }
    const signatureUrl = canvas.toDataURL('image/png');
    onSaveSignature?.({
      signatureUrl,
      signedBy: primaryGuest?.displayName ?? detail.booker.name,
      signedAt: formatSignedTimestamp()
    });
    setSigning(false);
    setHasStroke(false);
    toast.success('Guest signature saved');
  };

  const handleUploadSignature = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onSaveSignature?.({
        signatureUrl: String(reader.result),
        signedBy: primaryGuest?.displayName ?? detail.booker.name,
        signedAt: formatSignedTimestamp()
      });
      setSigning(false);
      setHasStroke(false);
      toast.success('Guest signature uploaded');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemoveSignature = () => {
    onSaveSignature?.(null);
    setSigning(false);
    setHasStroke(false);
    toast.success('Signature removed');
  };

  return (
    <ModalShell
      label="Registration card"
      title={`Room ${detail.roomNo} · Confirm ${detail.confirm}`}
      subtitle={detail.registrationCard.signed ? 'Signed by guest' : 'Awaiting guest signature'}
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          onClick={() => toast.success('Registration card sent to the guest')}
          className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            <SendIcon className="h-4 w-4 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
            Send
          </button>
          <button
          type="button"
          onClick={() => toast.success('Registration card sent to printer')}
          className="flex h-9 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600">
          
            <PrinterIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            Print
          </button>
        </>
      }>
      
      <div className="p-5">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand ring-1 ring-brand-100">
                AV
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight text-ink">AVO Hotel &amp; Residences</p>
                <p className="text-[11px] text-ink-muted">128 Nguyen Hue, District 1, Ho Chi Minh City</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Guest Registration Card
              </p>
              <p className="text-xs font-semibold tabular-nums text-ink">
                Folio {detail.reference} · {firstRoom.rateCode}
              </p>
            </div>
          </header>

          <div className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            <div>
              <Row label="Guest" value={primaryGuest.displayName} />
              <Row label="Nationality" value={primaryGuest.nationality} />
              <Row label={`${primaryGuest.idType} number`} value={primaryGuest.idNumber} />
              <Row label="Date of birth" value={primaryGuest.dob} />
              <Row label="Email" value={primaryGuest.email} />
              <Row label="Phone" value={primaryGuest.phone} />
            </div>
            <div>
              <Row label="Room" value={`${firstRoom.roomNo} · ${firstRoom.typeName}`} />
              <Row label="Arrival" value={firstRoom.arrival} />
              <Row label="Departure" value={firstRoom.departure} />
              <Row label="Nights / Pax" value={`${firstRoom.nights} / ${firstRoom.adults + firstRoom.children}`} />
              <Row label="Company" value={detail.booker.company} />
              <Row label="Balance" value={formatVnd(detail.totals.folioBalance)} />
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
            I agree to settle my account upon presentation of the statement and accept the hotel&rsquo;s terms
            regarding valuables, room damage and the posted rates. Check-out time is 12:00 noon.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Guest signature</p>
                {onSaveSignature && !signing && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSigning(true);
                        setHasStroke(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand transition-colors hover:bg-brand-100"
                    >
                      <PenLineIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                      {detail.registrationCard.signed ? 'Re-sign' : 'Sign'}
                    </button>
                    <button
                      type="button"
                      onClick={() => uploadInputRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-ink transition-colors hover:bg-slate-50"
                    >
                      <UploadIcon className="h-3 w-3 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
                      Upload
                    </button>
                    {detail.registrationCard.signed && (
                      <button
                        type="button"
                        onClick={handleRemoveSignature}
                        aria-label="Remove signature"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-rose-600 transition-colors hover:bg-rose-50"
                      >
                        <Trash2Icon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <input
                ref={uploadInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadSignature}
                className="sr-only"
              />

              {signing ? (
                <div className="mt-1.5 space-y-2">
                  <div className="relative overflow-hidden rounded-lg border border-brand-300 bg-white">
                    <canvas
                      ref={canvasRef}
                      width={520}
                      height={160}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      className="h-24 w-full touch-none cursor-crosshair"
                    />
                    {!hasStroke && (
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] text-ink-faint">
                        Draw guest signature here
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSigning(false);
                        setHasStroke(false);
                      }}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleClearCanvas}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-slate-50"
                    >
                      <EraserIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveCanvasSignature}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-brand-600"
                    >
                      <CheckIcon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                      Save signature
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-1.5 flex h-24 items-center justify-center rounded-lg border border-slate-300 bg-white">
                  {detail.registrationCard.signed && detail.registrationCard.signatureUrl ? (
                    <img
                      src={detail.registrationCard.signatureUrl}
                      alt={`Signature of ${detail.registrationCard.signedBy}`}
                      className="h-20 w-full object-contain"
                    />
                  ) : (
                    <span className="flex items-center gap-1.5 text-[11px] text-ink-faint">
                      <SignatureIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      Not signed yet
                    </span>
                  )}
                </div>
              )}
              <p className="mt-1 text-[11px] tabular-nums text-ink-muted">
                {detail.registrationCard.signedAt ?? '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Received by</p>
              <div className="mt-1.5 flex h-24 items-end rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2">
                <span className="text-xs font-medium text-ink">SML · Front Office</span>
              </div>
              <p className="mt-1 text-[11px] text-ink-muted">Main lobby reception</p>
            </div>
          </div>
        </article>
      </div>
    </ModalShell>);

}