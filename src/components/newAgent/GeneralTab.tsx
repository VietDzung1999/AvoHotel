import React from 'react';
import { BuildingIcon, MapPinIcon, PhoneIcon, LandmarkIcon, StickyNoteIcon } from 'lucide-react';
import { FormSection, SelectField, TextAreaField, TextField } from './FormControls';
import { COUNTRIES, type AgentFormState } from './types';
import { travelAgents } from '../../data/travelAgents';

type GeneralTabProps = {
  form: AgentFormState;
  update: <K extends keyof AgentFormState>(key: K, value: AgentFormState[K]) => void;
};

const masterAccountOptions = travelAgents.map((agent) => `${agent.code} — ${agent.name}`);

export function GeneralTab({ form, update }: GeneralTabProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
      <div className="space-y-3">
        <FormSection
          icon={BuildingIcon}
          title="Account identity"
          description="Who this account is and how it appears on invoices."
          bodyClassName="p-3">
          
          <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
            <TextField label="Client folio" value={form.clientFolio} onChange={() => undefined} readOnly />
            <SelectField
              label="Master account"
              value={form.masterAcc}
              onChange={(value) => update('masterAcc', value)}
              options={masterAccountOptions}
              placeholder="Search parent agency"
              hint="Optional" />
            
            <TextField
              label="Client name"
              required
              value={form.clientName}
              onChange={(value) => update('clientName', value)}
              placeholder="e.g. VIET TOURS"
              className="sm:col-span-2" />
            
            <TextField
              label="Invoice name"
              value={form.invoiceName}
              onChange={(value) => update('invoiceName', value)}
              hint="Defaults to client name"
              className="sm:col-span-2" />
            
            <TextField label="VAT code" value={form.vatCode} onChange={(value) => update('vatCode', value)} />
            <TextField
              label="External"
              value={form.external}
              onChange={(value) => update('external', value)}
              hint="External reference" />
            
            <TextField
              label="Main contact"
              value={form.contact}
              onChange={(value) => update('contact', value)}
              placeholder="Ms. / Mr." />
            
            <TextField label="Attention" value={form.attention} onChange={(value) => update('attention', value)} />
          </div>
        </FormSection>

        <FormSection
          icon={PhoneIcon}
          title="Communication"
          description="How the hotel reaches this agency."
          bodyClassName="p-3">
          
          <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
            <TextField label="Tel 1" value={form.tel1} onChange={(value) => update('tel1', value)} />
            <TextField label="Tel 2" value={form.tel2} onChange={(value) => update('tel2', value)} />
            <TextField label="Fax" value={form.fax} onChange={(value) => update('fax', value)} />
            <TextField
              label="E-mail"
              type="email"
              value={form.email}
              onChange={(value) => update('email', value)}
              hint="Comma separated" />
            
            <TextField
              label="Website"
              value={form.web}
              onChange={(value) => update('web', value)}
              placeholder="https://"
              className="sm:col-span-2" />
            
          </div>
        </FormSection>
      </div>

      <div className="space-y-3">
        <FormSection
          icon={MapPinIcon}
          title="Address"
          description="Billing and correspondence address."
          bodyClassName="p-3">
          
          <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
            <TextField
              label="Address line 1"
              value={form.addressLine1}
              onChange={(value) => update('addressLine1', value)}
              className="sm:col-span-2" />
            
            <TextField
              label="Address line 2"
              value={form.addressLine2}
              onChange={(value) => update('addressLine2', value)}
              className="sm:col-span-2" />
            
            <TextField label="Postal code" value={form.postalCode} onChange={(value) => update('postalCode', value)} />
            <SelectField
              label="Country"
              value={form.country}
              onChange={(value) => update('country', value)}
              options={COUNTRIES}
              placeholder="Search country" />
            
          </div>
        </FormSection>

        <FormSection
          icon={LandmarkIcon}
          title="Banking"
          description="Used for settlement and remittance."
          bodyClassName="p-3">
          
          <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
            <TextField
              label="Bank name"
              value={form.bankName}
              onChange={(value) => update('bankName', value)}
              className="sm:col-span-2" />
            
            <TextField label="Bank number" value={form.bankNumber} onChange={(value) => update('bankNumber', value)} />
            <TextField label="Swift code" value={form.swiftCode} onChange={(value) => update('swiftCode', value)} />
          </div>
        </FormSection>

        <FormSection
          icon={StickyNoteIcon}
          title="Notes"
          description="Visible to the reservations team."
          bodyClassName="p-3">
          
          <TextAreaField
            label="Internal notes"
            value={form.notes}
            onChange={(value) => update('notes', value)}
            rows={4}
            placeholder="Anything the reservations team should know…" />
          
        </FormSection>
      </div>
    </div>);

}