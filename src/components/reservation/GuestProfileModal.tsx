import React, { useRef, useState } from 'react';
import { toast } from 'sonner';
import { IdCardIcon, UserRoundIcon, UploadIcon, ImageOffIcon, Trash2Icon, PlusIcon, CameraIcon, XIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import type { GuestProfile } from '../../data/guests';

type GuestProfileModalProps = {
  guest: GuestProfile;
  onSave?: (updated: GuestProfile) => void;
  onClose: () => void;
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

type FieldKey =
'displayName' |
'email' |
'gender' |
'dob' |
'idType' |
'idNumber' |
'idExpiry' |
'nationality' |
'phone' |
'address';

const fields: {key: FieldKey;label: string;wide?: boolean;}[] = [
{ key: 'displayName', label: 'Full name' },
{ key: 'email', label: 'Email' },
{ key: 'gender', label: 'Gender' },
{ key: 'dob', label: 'Date of birth' },
{ key: 'idType', label: 'ID type' },
{ key: 'idNumber', label: 'ID number' },
{ key: 'idExpiry', label: 'ID expired date' },
{ key: 'nationality', label: 'Nationality' },
{ key: 'phone', label: 'Phone' },
{ key: 'address', label: 'Address', wide: true }];


/** Guest profile editor: ID document upload on the left, guest information on the right. */
export function GuestProfileModal({ guest, onSave, onClose }: GuestProfileModalProps) {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    displayName: guest.displayName,
    email: guest.email,
    gender: guest.gender,
    dob: guest.dob,
    idType: guest.idType,
    idNumber: guest.idNumber,
    idExpiry: guest.idExpiry,
    nationality: guest.nationality,
    phone: guest.phone,
    address: guest.address
  });
  const [idImage, setIdImage] = useState<string | undefined>(guest.idCardUrl);
  const [photos, setPhotos] = useState<string[]>(guest.photos);
  const fileInput = useRef<HTMLInputElement>(null);
  const photosInput = useRef<HTMLInputElement>(null);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setIdImage(dataUrl);
      toast.success('ID card image updated');
    } catch {
      toast.error('Could not read selected image');
    } finally {
      event.target.value = '';
    }
  };

  const handleUploadPhotos = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    try {
      const urls = await Promise.all(files.map(readFileAsDataUrl));
      setPhotos((prev) => [...prev, ...urls]);
      toast.success(`${urls.length} guest photo${urls.length === 1 ? '' : 's'} added`);
    } catch {
      toast.error('Could not read selected photos');
    } finally {
      event.target.value = '';
    }
  };

  const handleSave = () => {
    const updated: GuestProfile = {
      ...guest,
      ...values,
      photos,
      idCardUrl: idImage
    };
    onSave?.(updated);
    toast.success(`Guest profile saved · ${values.displayName}`);
    onClose();
  };

  return (
    <ModalShell
      label="Guest profile"
      title={values.displayName}
      subtitle={`${guest.guestType} · ${guest.profileNo}`}
      badge={
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand text-sm font-bold text-white">
          {photos[0] ?
        <img src={photos[0]} alt="" className="h-full w-full object-cover" /> :

        guest.initials
        }
        </span>
      }
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          onClick={onClose}
          className="flex h-9 items-center rounded-xl border border-slate-200 px-3.5 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            Cancel
          </button>
          <button
          type="button"
          onClick={handleSave}
          className="flex h-9 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600">
          
            Save changes
          </button>
        </>
      }>
      
      <div className="grid gap-5 p-5 lg:grid-cols-2">
        <section>
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
            <IdCardIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
            ID document
          </h3>

          <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {idImage ?
            <img src={idImage} alt={`ID document of ${values.displayName}`} className="h-56 w-full object-contain" /> :

            <div className="flex h-56 flex-col items-center justify-center gap-2 text-ink-faint">
                <ImageOffIcon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-xs">No ID card image uploaded</p>
              </div>
            }
          </div>

          <div className="mt-2 flex items-center gap-2">
            <input ref={fileInput} type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex h-9 items-center gap-2 rounded-xl bg-brand-50 px-3 text-xs font-semibold text-brand transition-colors duration-150 ease-out hover:bg-brand-100">
              
              <UploadIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              {idImage ? 'Replace image' : 'Upload ID card'}
            </button>
            {idImage &&
            <button
              type="button"
              onClick={() => setIdImage(undefined)}
              className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-medium text-rose-600 transition-colors duration-150 ease-out hover:bg-rose-50">
              
                <Trash2Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                Remove
              </button>
            }
          </div>
          <p className="mt-1.5 text-[11px] text-ink-muted">JPG or PNG, max 5 MB. Both sides can be uploaded.</p>

          <div className="mt-4 border-t border-slate-200 pt-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
                <CameraIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                Guest photos ({photos.length})
              </h4>
              <input
                ref={photosInput}
                type="file"
                accept="image/*"
                multiple
                onChange={handleUploadPhotos}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => photosInput.current?.click()}
                className="flex h-8 items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 text-xs font-semibold text-brand transition-colors duration-150 ease-out hover:bg-brand-100"
              >
                <PlusIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Add photo
              </button>
            </div>
            {photos.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {photos.map((photo, index) => (
                  <div
                    key={`${photo.slice(0, 32)}-${index}`}
                    className="group relative h-16 w-16 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <img src={photo} alt={`Guest photo ${index + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== index))}
                      aria-label={`Remove photo ${index + 1}`}
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/75 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <XIcon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-ink-muted">No guest portrait photos added yet.</p>
            )}
          </div>
        </section>

        <section>
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
            <UserRoundIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
            Guest information
          </h3>

          <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
            {fields.map((field) =>
            <label
              key={field.key}
              className={`block rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-brand focus-within:bg-white ${
              field.wide ? 'sm:col-span-2' : ''}`
              }>
              
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  {field.label}
                </span>
                <input
                value={values[field.key]}
                onChange={(event) => setValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                className="mt-0.5 w-full border-0 bg-transparent p-0 text-sm font-semibold text-ink focus:outline-none focus:ring-0" />
              
              </label>
            )}
          </div>
        </section>
      </div>
    </ModalShell>);

}