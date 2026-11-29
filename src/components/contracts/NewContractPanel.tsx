import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  XIcon,
  AlertCircleIcon,
  BuildingIcon,
  FileTextIcon,
  BedDoubleIcon,
  CalendarRangeIcon,
  Trash2Icon,
  HistoryIcon,
  InfoIcon,
  CheckIcon } from
'lucide-react';
import { travelAgents, RATE_CODES, type TravelAgent } from '../../data/travelAgents';
import {
  ROOM_TYPES,
  WEEKDAYS,
  allotmentContracts,
  formatContractDate,
  type AllotmentContract } from
'../../data/contracts';
import { FieldLabel, FormSection, SelectField, TextAreaField, TextField } from '../newAgent/FormControls';
import { Combobox } from '../newAgent/Combobox';
import { DataTableShell, type TableColumn } from '../newAgent/DataTableShell';
import { DatePicker } from '../DatePicker';
import { useIsDesktop, useIsWide } from '../useIsDesktop';

type NewContractPanelProps = {
  contract?: AllotmentContract | null;
  onClose: () => void;
  /** Return false when the save was rejected, so the panel stays open. */
  onSave: (contract: AllotmentContract) => boolean;
  onDelete?: (contract: AllotmentContract) => void;
  /** Opens the Add Travel Agency panel when the agency is not in the list yet. */
  onCreateAgency?: () => void;
  /** Agencies available in the TA No searchbox. */
  agents?: TravelAgent[];
  /** Selects this TA code, e.g. right after a new agency was created. */
  presetAgentCode?: string | null;
};

const historyColumns: TableColumn[] = [
{ key: 'code', label: 'ID', width: '22%' },
{ key: 'description', label: 'Description', width: '42%' },
{ key: 'from', label: 'From', width: '18%' },
{ key: 'to', label: 'To', width: '18%' }];


const roomColumns: TableColumn[] = [
{ key: 'code', label: 'Code', width: '18%' },
{ key: 'take', label: 'Take', width: '20%' },
{ key: 'rooms', label: 'Rooms', width: '14%' },
{ key: 'description', label: 'Description', width: '48%' }];


const toOption = (agent: TravelAgent) => `${agent.code} — ${agent.name}`;

const brandHeader = 'border-brand-100 bg-brand-50';

function SubSection({
  title,
  description,
  icon: Icon,
  actions,
  children






}: {title: string;description?: string;icon: React.ComponentType<{className?: string;}>;actions?: React.ReactNode;children: React.ReactNode;}) {
  return (
    <section className="border-b border-slate-100 px-3 py-2.5 last:border-0">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="flex items-center gap-1.5">
            <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <h4 className="text-[12px] font-bold uppercase tracking-wide text-ink">{title}</h4>
          </span>
          {description && <span className="text-[11px] text-ink-muted">{description}</span>}
        </div>
        {actions}
      </div>
      {children}
    </section>);

}

function LabeledDate({
  label,
  value,
  onChange,
  required





}: {label: string;value: string;onChange: (value: string) => void;required?: boolean;}) {
  return (
    <div>
      <FieldLabel label={label} required={required} />
      <DatePicker value={value} onChange={onChange} ariaLabel={label} compact />
    </div>);

}

export function NewContractPanel({
  contract,
  onClose,
  onSave,
  onDelete,
  onCreateAgency,
  agents = travelAgents,
  presetAgentCode
}: NewContractPanelProps) {
  const isDesktop = useIsDesktop();
  const isWide = useIsWide();

  const [current, setCurrent] = useState<AllotmentContract | null>(contract ?? null);
  const [mobileTab, setMobileTab] = useState<'agency' | 'contract'>('agency');

  const [agentOption, setAgentOption] = useState(() => {
    if (!contract) return '';
    const match = travelAgents.find((agent) => agent.code === contract.partnerCode);
    return match ? `${match.code} — ${match.name}` : '';
  });
  const [code, setCode] = useState(contract?.code ?? '');
  const [signedDate, setSignedDate] = useState(contract?.from ?? '');
  const [description, setDescription] = useState(contract?.description ?? '');
  const [comment, setComment] = useState(contract?.comment ?? '');
  const [releaseDays, setReleaseDays] = useState(contract?.releaseDays ?? '');
  const [rate, setRate] = useState(contract?.rate ?? '');
  const [from, setFrom] = useState(contract?.from ?? '');
  const [to, setTo] = useState(contract?.to ?? '');
  const [weekdays, setWeekdays] = useState<string[]>(contract?.weekdays ?? [...WEEKDAYS]);
  const [allotments, setAllotments] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    ROOM_TYPES.forEach((room) => {
      const value = contract?.allotments[room.code];
      initial[room.code] = value ? String(value) : '';
    });
    return initial;
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(current);

  const agentOptions = useMemo(() => agents.map(toOption), [agents]);

  const agent = useMemo(
    () => agents.find((item) => agentOption.startsWith(`${item.code} —`)) ?? null,
    [agentOption, agents]
  );

  useEffect(() => {
    if (!presetAgentCode) return;
    const match = agents.find((item) => item.code === presetAgentCode);
    if (match) setAgentOption(toOption(match));
  }, [presetAgentCode, agents]);

  const history = useMemo(
    () => agent ? allotmentContracts.filter((item) => item.partnerCode === agent.code) : [],
    [agent]
  );

  const loadContract = (item: AllotmentContract) => {
    setCurrent(item);
    setCode(item.code);
    setSignedDate(item.from);
    setDescription(item.description);
    setComment(item.comment);
    setReleaseDays(item.releaseDays);
    setRate(item.rate);
    setFrom(item.from);
    setTo(item.to);
    setWeekdays([...item.weekdays]);
    const next: Record<string, string> = {};
    ROOM_TYPES.forEach((room) => {
      const value = item.allotments[room.code];
      next[room.code] = value ? String(value) : '';
    });
    setAllotments(next);
    setError(null);
    setMobileTab('contract');
  };

  const heldRooms = Object.values(allotments).reduce((sum, value) => sum + (Number(value) || 0), 0);
  const heldTypes = Object.values(allotments).filter((value) => Number(value) > 0).length;
  const overbooked = ROOM_TYPES.some((room) => Number(allotments[room.code] ?? 0) > room.rooms);
  const datesValid = from.length > 0 && to.length > 0 && from <= to;
  const canSave =
  Boolean(agent) && code.trim().length > 0 && datesValid && weekdays.length > 0 && heldRooms > 0 && !overbooked;

  const toggleWeekday = (day: string) => {
    setWeekdays((previous) => previous.includes(day) ? previous.filter((value) => value !== day) : [...previous, day]);
  };

  const missing = () => {
    if (!agent) return 'Select a travel agency by TA code.';
    if (code.trim().length === 0) return 'Contract ID is required.';
    if (from.length === 0 || to.length === 0) return 'From date and To date are required.';
    if (from > to) return 'From date must be before To date.';
    if (weekdays.length === 0) return 'Pick at least one applicable day.';
    if (heldRooms === 0) return 'Hold at least one room.';
    if (overbooked) return 'One room type exceeds the available rooms.';
    return null;
  };

  const save = () => {
    const problem = missing();
    if (problem || !agent) {
      setError(problem);
      return;
    }
    setError(null);
    setSaving(true);
    window.setTimeout(() => {
      const held: Record<string, number> = {};
      Object.entries(allotments).forEach(([roomCode, value]) => {
        const rooms = Number(value);
        if (rooms > 0) held[roomCode] = rooms;
      });
      const saved = onSave({
        id: current?.id ?? `c-${Date.now()}`,
        code: code.trim().toUpperCase(),
        description: description.trim() || 'ALLOTMENT CONTRACT',
        partner: agent.name,
        partnerCode: agent.code,
        from,
        to,
        status: current?.status ?? 'active',
        releaseDays: releaseDays.trim(),
        rate,
        comment: comment.trim(),
        weekdays,
        allotments: held
      });
      setSaving(false);
      if (!saved) {
        setError('Contract ID already exists for another contract. Use a different ID.');
      }
    }, 400);
  };

  const agencyColumn =
  <FormSection
    icon={BuildingIcon}
    title="Travel Agency"
    description={`Travel agency signing this contract${agent ? ` · Code ${agent.code}` : ''}`}
    headerClassName={brandHeader}
    bodyClassName="p-0"
    className="self-start">
    
      <SubSection icon={InfoIcon} title="Agency details">
        <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
          {isEditing ?
        <TextField label="TA No" value={agentOption || '—'} onChange={() => undefined} readOnly /> :

        <div>
              <FieldLabel label="TA No" required />
              <Combobox
            value={agentOption}
            onChange={setAgentOption}
            options={agentOptions}
            placeholder="Search TA code"
            ariaLabel="TA code"
            createOption={onCreateAgency ? { label: 'New TA', onSelect: onCreateAgency } : undefined}
            inputClassName="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
          
            </div>
        }
          <TextField label="Client name" value={agent?.name ?? ''} onChange={() => undefined} readOnly />
          <TextField label="Contact" value={agent?.contact ?? ''} onChange={() => undefined} readOnly />
          <TextField label="Tel" value={agent?.tel ?? ''} onChange={() => undefined} readOnly />
          <TextField label="Fax" value={agent?.fax ?? ''} onChange={() => undefined} readOnly />
          <TextField label="VAT code" value={agent?.vatCode ?? ''} onChange={() => undefined} readOnly />
          <TextField
          label="Address"
          value={agent?.address ?? ''}
          onChange={() => undefined}
          readOnly
          className="sm:col-span-2" />
        
          <TextField label="Postal code" value={agent?.postalCode ?? ''} onChange={() => undefined} readOnly />
          <TextField label="Country" value={agent?.country ?? ''} onChange={() => undefined} readOnly />
        </div>
      </SubSection>

      <SubSection
      icon={HistoryIcon}
      title="Previous contracts"
      description={
      agent ?
      `${history.length} contract(s) signed before · click a row to view and edit` :
      'Select a TA code to see previously signed contracts'
      }>
      
        <DataTableShell columns={historyColumns} minWidth="0px" maxHeight="15rem" dense>
          {history.length === 0 ?
        <tr>
              <td colSpan={historyColumns.length} className="px-2 py-8 text-center text-xs text-ink-muted">
                {agent ? 'No previous contract for this agency.' : 'Waiting for a travel agency…'}
              </td>
            </tr> :

        history.map((item) => {
          const active = current?.id === item.id;
          return (
            <tr
              key={item.id}
              tabIndex={0}
              onClick={() => loadContract(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  loadContract(item);
                }
              }}
              aria-label={`Load contract ${item.code}`}
              className={`cursor-pointer border-t border-slate-100 transition-colors odd:bg-slate-50/40 hover:bg-brand-50 focus:bg-brand-50 focus:outline-none ${
              active ? 'bg-brand-50 ring-1 ring-inset ring-brand-200' : ''}`
              }>
              
                  <td className="h-9 px-2 py-2 text-[11px] font-semibold text-brand">{item.code}</td>
                  <td className="h-9 max-w-0 px-2 py-2 text-[11px] uppercase text-ink">
                    <span className="block truncate" title={item.description}>
                      {item.description}
                    </span>
                  </td>
                  <td className="h-9 px-2 py-2 text-[11px] tabular-nums text-ink">{formatContractDate(item.from)}</td>
                  <td className="h-9 px-2 py-2 text-[11px] tabular-nums text-ink">{formatContractDate(item.to)}</td>
                </tr>);

        })
        }
        </DataTableShell>
      </SubSection>
    </FormSection>;


  const contractColumn =
  <FormSection
    icon={FileTextIcon}
    title="Contract"
    description={`Allotment contract details · ${heldRooms} room(s) · ${heldTypes} room type(s)`}
    headerClassName={brandHeader}
    bodyClassName="p-0"
    className="self-start"
    actions={
    current ?
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
      current.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink-muted'}`
      }>
      
            <span
        className={`h-1.5 w-1.5 rounded-full ${
        current.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`
        }
        aria-hidden="true" />
      
            {current.status}
          </span> :
    undefined
    }>
    
      <SubSection icon={FileTextIcon} title="Contract info">
        <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
          <TextField label="Contract ID" required value={code} onChange={setCode} placeholder="e.g. HD005" />
          <LabeledDate label="Signed date" value={signedDate} onChange={setSignedDate} />
          <LabeledDate label="From date" value={from} onChange={setFrom} required />
          <LabeledDate label="To date" value={to} onChange={setTo} required />
          <TextField label="Release days" value={releaseDays} onChange={setReleaseDays} placeholder="10" />
          <SelectField label="Rate" value={rate} onChange={setRate} options={RATE_CODES} placeholder="Search rate" />
          <TextField
          label="Description"
          value={description}
          onChange={setDescription}
          placeholder="Summer season OTA contract"
          className="sm:col-span-2" />
        
          <TextAreaField
          label="Comment"
          value={comment}
          onChange={setComment}
          rows={2}
          placeholder="Internal remark…"
          className="sm:col-span-2" />
        
        </div>
      </SubSection>

      <SubSection
      icon={CalendarRangeIcon}
      title="Applicable days"
      description={`Days of the week this contract applies to · ${weekdays.length}/7 selected`}>
      
        <div>
          <button
          type="button"
          onClick={() => setWeekdays(weekdays.length === WEEKDAYS.length ? [] : [...WEEKDAYS])}
          aria-pressed={weekdays.length === WEEKDAYS.length}
          className="flex items-center gap-2 rounded-lg px-1 py-1 text-xs font-semibold text-ink transition-colors hover:text-brand">
          
            <span
            className={`flex h-4 w-4 items-center justify-center rounded border text-white transition-colors ${
            weekdays.length === WEEKDAYS.length ? 'border-brand bg-brand' : 'border-slate-300 bg-white'}`
            }
            aria-hidden="true">
            
              {weekdays.length === WEEKDAYS.length && <CheckIcon className="h-3 w-3" />}
            </span>
            {weekdays.length === WEEKDAYS.length ? 'Clear all' : 'Select all'}
          </button>

          <div className="ml-3 mt-1.5 flex flex-wrap gap-1.5 border-l border-slate-100 pl-3">
            {WEEKDAYS.map((day) => {
            const active = weekdays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleWeekday(day)}
                aria-pressed={active}
                className={`h-8 min-w-[3rem] rounded-lg border px-2 text-xs font-semibold transition-colors ${
                active ?
                'border-brand-200 bg-brand-50 text-brand' :
                'border-slate-200 bg-white text-ink-faint hover:border-brand-200 hover:text-ink'}`
                }>
                
                  {day}
                </button>);

          })}
          </div>
        </div>
      </SubSection>

      <SubSection
      icon={BedDoubleIcon}
      title="Rooms to hold"
      description="Number of rooms reserved for this travel agent, per room type">
      
        <DataTableShell columns={roomColumns} minWidth="0px" maxHeight="21rem" dense>
          {ROOM_TYPES.map((room) => {
          const value = allotments[room.code] ?? '';
          const invalid = Number(value) > room.rooms;
          return (
            <tr
              key={room.code}
              className={`border-t border-slate-100 odd:bg-slate-50/40 ${invalid ? 'bg-rose-50/70' : ''}`}>
              
                <td className="px-2 py-1 text-[11px] font-semibold text-brand">{room.code}</td>
                <td className="px-1.5 py-1">
                  <input
                  type="number"
                  min={0}
                  max={room.rooms}
                  value={value}
                  aria-label={`Rooms to hold for ${room.description}`}
                  onChange={(event) =>
                  setAllotments((previous) => ({ ...previous, [room.code]: event.target.value }))
                  }
                  className={`h-7 w-16 rounded-md border bg-white px-1.5 text-xs text-ink focus:outline-none focus:ring-2 ${
                  invalid ?
                  'border-rose-300 focus:border-rose-400 focus:ring-rose-100' :
                  'border-slate-200 focus:border-brand focus:ring-brand-100'}`
                  } />
                
                </td>
                <td className="px-2 py-1 text-[11px] tabular-nums text-ink-muted">{room.rooms}</td>
                <td className="max-w-0 px-2 py-1 text-[11px] text-ink">
                  <span className="block truncate" title={room.description}>
                    {room.description}
                  </span>
                </td>
              </tr>);

        })}
        </DataTableShell>
      </SubSection>
    </FormSection>;


  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:items-stretch sm:justify-end sm:p-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
        aria-hidden="true" />
      
      <motion.div
        initial={isDesktop ? { x: '100%' } : { opacity: 0, y: 16, scale: 0.98 }}
        animate={isDesktop ? { x: 0 } : { opacity: 1, y: 0, scale: 1 }}
        exit={isDesktop ? { x: '100%' } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? `Edit contract ${code}` : 'New allotment contract'}
        className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-2xl sm:rounded-l-2xl sm:rounded-r-none">
        
        <div className="border-b border-slate-200 bg-white px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-ink">
              {isEditing ? 'Edit contract' : 'New Allotment Contract'}
            </h2>
            {isEditing &&
            <span className="rounded-lg bg-brand px-2.5 py-1 text-sm font-bold tracking-wide text-white">
                {code || current?.code}
              </span>
            }
          </div>
        </div>

        {!isWide &&
        <div className="flex gap-1 border-b border-slate-200 bg-white px-2">
            {(
          [
          { id: 'agency', label: 'Travel Agency', icon: BuildingIcon },
          { id: 'contract', label: 'Contract', icon: FileTextIcon }] as
          const).
          map(({ id, label, icon: Icon }) => {
            const active = mobileTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobileTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-1 items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                active ? 'text-brand' : 'text-ink-muted hover:text-ink'}`
                }>
                
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                  {active &&
                <motion.span
                  layoutId="contract-panel-tab"
                  className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand" />

                }
                </button>);

          })}
          </div>
        }

        <div className="scroll-hairline flex-1 overflow-y-auto p-2.5">
          {isWide ?
          <div className="grid gap-2.5 lg:grid-cols-2">
              {agencyColumn}
              {contractColumn}
            </div> :
          mobileTab === 'agency' ?
          agencyColumn :

          contractColumn
          }
        </div>

        {error &&
        <p
          role="alert"
          className="mx-2.5 mb-2 flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-600">
          
            <AlertCircleIcon className="h-4 w-4" aria-hidden="true" />
            {error}
          </p>
        }

        <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2 sm:py-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            title="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-ink-muted transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 sm:h-10 sm:w-10">
            
            <XIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>

          {isEditing && current && onDelete &&
          <button
            type="button"
            onClick={() => onDelete(current)}
            aria-label="Remove contract"
            title="Remove contract"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-100 bg-rose-50 text-rose-500 transition-colors hover:bg-rose-100 sm:h-10 sm:w-10">
            
              <Trash2Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          }

          {!canSave && <span className="ml-1 hidden text-xs text-ink-muted md:block">{missing()}</span>}

          <button
            type="button"
            onClick={save}
            disabled={saving || !canSave}
            className="ml-auto rounded-xl bg-brand px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-ink-faint sm:px-5 sm:py-2.5 sm:text-sm">
            
            {saving ? 'Saving…' : isEditing ? 'Update Contract' : 'Save Contract'}
          </button>
        </div>
      </motion.div>
    </div>);

}