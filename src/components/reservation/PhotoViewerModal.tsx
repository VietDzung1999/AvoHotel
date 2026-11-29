import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import type { DetailGuest } from '../../data/reservations';

type PhotoViewerModalProps = {
  guest: DetailGuest;
  startIndex?: number;
  onClose: () => void;
};

/** Full-size viewer for the ID photos captured against a guest. */
export function PhotoViewerModal({ guest, startIndex = 0, onClose }: PhotoViewerModalProps) {
  const photos = guest.idCardUrl ? [...guest.photos, guest.idCardUrl] : guest.photos;
  const [index, setIndex] = useState(Math.min(startIndex, Math.max(0, photos.length - 1)));
  const current = photos[index];

  return (
    <ModalShell
      label="Identification photo"
      title={guest.displayName}
      subtitle={`${guest.guestType} · ${guest.profileNo} · ${photos.length} photo${photos.length === 1 ? '' : 's'} on file`}
      width="max-w-2xl"
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            <DownloadIcon className="h-4 w-4 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
            Download
          </button>
          <button
          type="button"
          onClick={onClose}
          className="flex h-9 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600">
          
            Done
          </button>
        </>
      }>
      
      <div className="p-5">
        <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {current ?
          <img
            src={current}
            alt={`Identification photo ${index + 1} of ${guest.displayName}`}
            className="max-h-[26rem] w-full object-contain" /> :


          <p className="px-6 py-20 text-sm text-ink-muted">No photo captured for this guest yet.</p>
          }

          {photos.length > 1 &&
          <>
              <button
              type="button"
              onClick={() => setIndex((value) => (value - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors duration-150 ease-out hover:bg-white">
              
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
              type="button"
              onClick={() => setIndex((value) => (value + 1) % photos.length)}
              aria-label="Next photo"
              className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition-colors duration-150 ease-out hover:bg-white">
              
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          }
        </div>

        {photos.length > 1 &&
        <ul className="mt-3 flex flex-wrap gap-2">
            {photos.map((photo, photoIndex) =>
          <li key={photo}>
                <button
              type="button"
              onClick={() => setIndex(photoIndex)}
              aria-label={`Show photo ${photoIndex + 1}`}
              aria-current={photoIndex === index}
              className={`h-14 w-14 overflow-hidden rounded-lg border transition-colors duration-150 ease-out ${
              photoIndex === index ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200 hover:border-brand-300'}`
              }>
              
                  <img src={photo} alt="" className="h-full w-full object-cover" />
                </button>
              </li>
          )}
          </ul>
        }
      </div>
    </ModalShell>);

}