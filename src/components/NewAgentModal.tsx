import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  XIcon,
  BuildingIcon,
  UsersIcon,
  BriefcaseIcon,
  AlertCircleIcon,
  BookUserIcon } from
'lucide-react';
import type { TravelAgent } from '../data/travelAgents';
import { GeneralTab } from './newAgent/GeneralTab';
import { ContactsTab } from './newAgent/ContactsTab';
import { CompanyTab } from './newAgent/CompanyTab';
import { BookersTab } from './newAgent/BookersTab';
import { agentToForm, emptyForm, type AgentFormState } from './newAgent/types';
import { useIsDesktop } from './useIsDesktop';

type NewAgentModalProps = {
  nextCode: string;
  agent?: TravelAgent | null;
  onClose: () => void;
  /** Return false when the save was rejected, so the panel stays open. */
  onCreate: (agent: TravelAgent, addMore: boolean) => boolean;
};

type TabId = 'general' | 'contacts' | 'company' | 'bookers';

export function NewAgentModal({ nextCode, agent, onClose, onCreate }: NewAgentModalProps) {
  const isEditing = Boolean(agent);
  const isDesktop = useIsDesktop();
  const [form, setForm] = useState<AgentFormState>(() => agent ? agentToForm(agent) : emptyForm(nextCode));
  const [tab, setTab] = useState<TabId>('general');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const update = <K extends keyof AgentFormState,>(key: K, value: AgentFormState[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const tabs: {id: TabId;label: string;icon: React.ComponentType<{className?: string;}>;count?: number;}[] = [
  { id: 'general', label: 'General', icon: BuildingIcon },
  { id: 'contacts', label: 'Contacts', icon: UsersIcon, count: form.contacts.length },
  { id: 'company', label: 'Company & Statistics', icon: BriefcaseIcon },
  ...(isEditing ?
  [{ id: 'bookers' as TabId, label: 'Bookers', icon: BookUserIcon, count: form.bookers.length }] :
  [])];


  const toAgent = useMemo(
    () => (): TravelAgent => ({
      code: form.clientFolio,
      name: form.clientName.trim().toUpperCase(),
      address: [form.addressLine1.trim(), form.addressLine2.trim()].filter(Boolean).join(', '),
      postalCode: form.postalCode.trim(),
      vatCode: form.vatCode.trim(),
      invoiceName: form.invoiceName.trim() || form.clientName.trim().toUpperCase(),
      emails: form.email.
      split(',').
      map((value) => value.trim()).
      filter(Boolean),
      tel: [form.tel1.trim(), form.tel2.trim()].filter(Boolean).join(' / '),
      fax: form.fax.trim() || undefined,
      contact: form.contact.trim() || form.contacts[0]?.name || undefined,
      country: form.country || undefined,
      commission: form.commissions[0]?.room.trim() || undefined,
      status: agent?.status ?? 'active',
      salesPerson: form.commissions[0]?.salesPerson || undefined,
      taClass: form.classCode || undefined,
      accountTypes: form.accountTypes.length > 0 ? form.accountTypes : ['TA'],
      bookers: form.bookers
    }),
    [form, agent]
  );

  const submit = (addMore: boolean) => {
    if (form.clientName.trim().length === 0) {
      setTab('general');
      setError('Client name is required.');
      return;
    }
    setError(null);
    setSaving(true);
    window.setTimeout(() => {
      const saved = onCreate(toAgent(), addMore);
      setSaving(false);
      if (!saved) {
        setError('Could not save this agency. Check the highlighted details and try again.');
        return;
      }
      if (addMore) {
        setForm(emptyForm(String(Number(form.clientFolio) + 1)));
        setTab('general');
      }
    }, 450);
  };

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
        aria-label={isEditing ? 'Edit travel agency' : 'New travel agency'}
        className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-2xl sm:rounded-l-2xl sm:rounded-r-none">
        
        <div className="border-b border-slate-200 bg-white px-4 py-3">
          <h2 className="text-base font-bold text-ink">
            {isEditing ? `Edit ${agent?.name}` : 'New Travel Agency'}
          </h2>
          <p className="text-xs text-ink-muted">
            Client folio <strong className="font-semibold text-brand">{form.clientFolio}</strong>{' '}
            {isEditing ? 'cannot be changed.' : 'is reserved automatically.'}
          </p>
        </div>

        <div className="scroll-hairline flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3">
          {tabs.map(({ id, label, icon: Icon, count }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                active ? 'text-brand' : 'text-ink-muted hover:text-ink'}`
                }>
                
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
                {typeof count === 'number' && count > 0 &&
                <span className="rounded-full bg-brand-50 px-1.5 text-[11px] font-bold text-brand">{count}</span>
                }
                {active &&
                <motion.span
                  layoutId="new-agent-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" />

                }
              </button>);

          })}
        </div>

        <div className="scroll-thin flex-1 overflow-y-auto p-3">
          {tab === 'general' && <GeneralTab form={form} update={update} />}
          {tab === 'contacts' &&
          <ContactsTab contacts={form.contacts} onChange={(contacts) => update('contacts', contacts)} />
          }
          {tab === 'company' && <CompanyTab form={form} update={update} />}
          {tab === 'bookers' && <BookersTab bookers={form.bookers} />}
        </div>

        {error &&
        <p
          role="alert"
          className="mx-3 mb-2 flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-600">
          
            <AlertCircleIcon className="h-4 w-4" aria-hidden="true" />
            {error}
          </p>
        }

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-white px-3 py-2 sm:px-4 sm:py-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            title="Close"
            className="mr-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-ink-muted transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 sm:h-10 sm:w-10">
            
            <XIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>
          {!isEditing &&
          <button
            type="button"
            disabled={saving}
            onClick={() => submit(true)}
            className="flex-1 rounded-xl border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand-100 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-4 sm:py-2.5 sm:text-sm">
            
              Save &amp; add more
            </button>
          }
          <button
            type="button"
            disabled={saving}
            onClick={() => submit(false)}
            className="flex-1 rounded-xl bg-brand px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-5 sm:py-2.5 sm:text-sm">
            
            {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Save agency'}
          </button>
        </div>
      </motion.div>
    </div>);

}