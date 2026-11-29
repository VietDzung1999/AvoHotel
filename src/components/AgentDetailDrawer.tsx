import React from 'react';
import { motion } from 'framer-motion';
import { XIcon, MailIcon, PhoneIcon, MapPinIcon, ReceiptIcon, UserIcon, GlobeIcon, PercentIcon } from 'lucide-react';
import type { TravelAgent } from '../data/travelAgents';

type AgentDetailDrawerProps = {
  agent: TravelAgent;
  onClose: () => void;
};

function Field({
  icon: Icon,
  label,
  children




}: {icon: React.ComponentType<{className?: string;}>;label: string;children: React.ReactNode;}) {
  return (
    <div className="flex gap-3 border-b border-slate-100 py-3.5 last:border-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">{label}</p>
        <div className="mt-1 break-words text-sm text-ink">{children}</div>
      </div>
    </div>);

}

export function AgentDetailDrawer({ agent, onClose }: AgentDetailDrawerProps) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-ink/30"
        onClick={onClose}
        aria-hidden="true" />
      
      <motion.aside
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 40, opacity: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        role="dialog"
        aria-modal="true"
        aria-label={`${agent.name} details`}
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Code {agent.code}</p>
            <h2 className="mt-1 text-lg font-bold uppercase leading-tight text-ink">{agent.name}</h2>
            <span
              className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
              agent.status === 'active' ? 'bg-brand-50 text-brand' : 'bg-slate-100 text-ink-muted'}`
              }>
              
              {agent.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink">
            
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="scroll-thin flex-1 overflow-y-auto px-5 py-2">
          <Field icon={MapPinIcon} label="Address">
            {agent.address || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={ReceiptIcon} label="VAT code">
            {agent.vatCode || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={ReceiptIcon} label="Invoice name">
            {agent.invoiceName || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={MailIcon} label="Email">
            {agent.emails.length === 0 ?
            <span className="text-ink-faint">Not provided</span> :

            agent.emails.map((email) =>
            <a key={email} href={`mailto:${email}`} className="block text-brand hover:underline">
                  {email}
                </a>
            )
            }
          </Field>
          <Field icon={PhoneIcon} label="Tel / Fax">
            {agent.tel || <span className="text-ink-faint">Not provided</span>}
            {agent.fax && <span className="block text-ink-muted">Fax {agent.fax}</span>}
          </Field>
          <Field icon={UserIcon} label="Contact person">
            {agent.contact || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={GlobeIcon} label="Country">
            {agent.country || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={PercentIcon} label="Commission">
            {agent.commission || <span className="text-ink-faint">Not provided</span>}
          </Field>
          <Field icon={UserIcon} label="Sales person">
            {agent.salesPerson || <span className="text-ink-faint">Not assigned</span>}
          </Field>
          <Field icon={ReceiptIcon} label="TA class / Account type">
            {agent.taClass || 'Unclassified'}
            {agent.accountTypes && agent.accountTypes.length > 0 &&
            <span className="mt-1.5 flex flex-wrap gap-1.5">
                {agent.accountTypes.map((type) =>
              <span
                key={type}
                className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand">
                
                    {type}
                  </span>
              )}
              </span>
            }
          </Field>
        </div>

        <div className="border-t border-slate-200 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600">
            
            Close
          </button>
        </div>
      </motion.aside>
    </div>);

}