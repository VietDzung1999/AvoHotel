import React from 'react';
import { PlusIcon, Trash2Icon, TagIcon, CalendarRangeIcon, PercentIcon, BarChart3Icon } from 'lucide-react';
import { SALES_PERSONS, TA_CLASSES, RATE_CODES, type AccountType } from '../../data/travelAgents';
import { CheckboxField, FormSection, SelectField, TextField } from './FormControls';
import { Combobox } from './Combobox';
import { DataTableShell, cellInputClass, type TableColumn } from './DataTableShell';
import {
  BOOKING_SOURCES,
  MARKET_BUSINESSES,
  MARKET_CHANNELS,
  MARKET_SEGMENTS,
  SUB_SEGMENTS,
  type AgentFormState,
  type CommissionRow,
  type RateRow } from
'./types';

type CompanyTabProps = {
  form: AgentFormState;
  update: <K extends keyof AgentFormState>(key: K, value: AgentFormState[K]) => void;
};

const classificationTypes: AccountType[] = ['TA', 'Company'];

const rateColumns: TableColumn[] = [
{ key: 'from', label: 'From', width: '18%' },
{ key: 'to', label: 'To', width: '18%' },
{ key: 'rate', label: 'Rate Code', width: '30%' },
{ key: 'notes', label: 'Notes', width: '28%' },
{ key: 'action', label: '', width: '6%' }];


const commissionColumns: TableColumn[] = [
{ key: 'salesPerson', label: 'Sales Person', width: '34%' },
{ key: 'room', label: 'Room %', width: '20%' },
{ key: 'fb', label: 'F&B %', width: '20%' },
{ key: 'other', label: 'Other %', width: '20%' },
{ key: 'action', label: '', width: '6%' }];


const addButtonClass =
'inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-2 text-xs font-semibold text-brand transition-colors hover:bg-brand-100 sm:px-3';

export function CompanyTab({ form, update }: CompanyTabProps) {
  const toggleType = (type: AccountType, checked: boolean) => {
    update(
      'accountTypes',
      checked ? [...form.accountTypes, type] : form.accountTypes.filter((value) => value !== type)
    );
  };

  const updateRate = (id: string, key: keyof Omit<RateRow, 'id'>, value: string) => {
    update(
      'rates',
      form.rates.map((row) => row.id === id ? { ...row, [key]: value } : row)
    );
  };

  const updateCommission = (id: string, key: keyof Omit<CommissionRow, 'id'>, value: string) => {
    update(
      'commissions',
      form.commissions.map((row) => row.id === id ? { ...row, [key]: value } : row)
    );
  };

  return (
    <div className="space-y-3">
      <FormSection
        icon={TagIcon}
        title="Account classification"
        description="How this account is treated in the system.">
        
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-3">
          <div>
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Account type
            </span>
            <div className="grid grid-cols-2 gap-2">
              {classificationTypes.map((type) =>
              <CheckboxField
                key={type}
                label={type}
                checked={form.accountTypes.includes(type)}
                onChange={(checked) => toggleType(type, checked)} />

              )}
            </div>
          </div>
          <SelectField
            label="Class code"
            value={form.classCode}
            onChange={(value) => update('classCode', value)}
            options={TA_CLASSES}
            placeholder="Search class" />
          
          <div>
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Rate printing
            </span>
            <CheckboxField
              label="Don't print rate"
              checked={form.dontPrintRate}
              onChange={(checked) => update('dontPrintRate', checked)} />
            
          </div>
        </div>
      </FormSection>

      <FormSection
        icon={CalendarRangeIcon}
        title="Contract rates"
        description="Validity periods and negotiated rates."
        actions={
        <button
          type="button"
          onClick={() =>
          update('rates', [...form.rates, { id: `rate-${Date.now()}`, from: '', to: '', rate: '', notes: '' }])
          }
          className={addButtonClass}
          aria-label="Add rate period"
          title="Add rate period">
          
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Add rate period</span>
          </button>
        }>
        
        <DataTableShell columns={rateColumns} minWidth="620px" maxHeight="14rem">
          {form.rates.length === 0 ?
          <tr>
              <td colSpan={rateColumns.length} className="px-3 py-10 text-center text-sm text-ink-muted">
                No rate period added yet.
              </td>
            </tr> :

          form.rates.map((row, index) =>
          <tr key={row.id} className="border-t border-slate-100 odd:bg-slate-50/40 hover:bg-brand-50/40">
                <td className="px-1.5 py-1">
                  <input
                type="date"
                value={row.from}
                aria-label={`Rate period ${index + 1} from`}
                onChange={(event) => updateRate(row.id, 'from', event.target.value)}
                className={cellInputClass} />
              
                </td>
                <td className="px-1.5 py-1">
                  <input
                type="date"
                value={row.to}
                aria-label={`Rate period ${index + 1} to`}
                onChange={(event) => updateRate(row.id, 'to', event.target.value)}
                className={cellInputClass} />
              
                </td>
                <td className="px-1.5 py-1">
                  <Combobox
                value={row.rate}
                onChange={(value) => updateRate(row.id, 'rate', value)}
                options={RATE_CODES}
                placeholder="Search rate code"
                ariaLabel={`Rate code of period ${index + 1}`}
                inputClassName={cellInputClass} />
              
                </td>
                <td className="px-1.5 py-1">
                  <input
                type="text"
                value={row.notes}
                placeholder="Note"
                aria-label={`Rate period ${index + 1} notes`}
                onChange={(event) => updateRate(row.id, 'notes', event.target.value)}
                className={cellInputClass} />
              
                </td>
                <td className="px-1.5 py-1">
                  <button
                type="button"
                onClick={() => update('rates', form.rates.filter((item) => item.id !== row.id))}
                aria-label={`Remove rate period ${index + 1}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-rose-50 hover:text-rose-500">
                
                    <Trash2Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
          )
          }
        </DataTableShell>
      </FormSection>

      <FormSection
        icon={PercentIcon}
        title="Commission"
        description="Commission each sales person earns on this account."
        actions={
        <button
          type="button"
          onClick={() =>
          update('commissions', [
          ...form.commissions,
          { id: `commission-${Date.now()}`, salesPerson: '', room: '', fb: '', other: '' }]
          )
          }
          className={addButtonClass}
          aria-label="Add sales person"
          title="Add sales person">
          
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Add sales person</span>
          </button>
        }>
        
        <DataTableShell columns={commissionColumns} minWidth="560px" maxHeight="14rem">
          {form.commissions.length === 0 ?
          <tr>
              <td colSpan={commissionColumns.length} className="px-3 py-10 text-center text-sm text-ink-muted">
                No sales person assigned yet.
              </td>
            </tr> :

          form.commissions.map((row, index) =>
          <tr key={row.id} className="border-t border-slate-100 odd:bg-slate-50/40 hover:bg-brand-50/40">
                <td className="px-1.5 py-1">
                  <Combobox
                value={row.salesPerson}
                onChange={(value) => updateCommission(row.id, 'salesPerson', value)}
                options={SALES_PERSONS}
                placeholder="Search sales person"
                ariaLabel={`Sales person ${index + 1}`}
                inputClassName={cellInputClass} />
              
                </td>
                {(['room', 'fb', 'other'] as const).map((key) =>
            <td key={key} className="px-1.5 py-1">
                    <input
                type="text"
                value={row[key]}
                placeholder="0%"
                aria-label={`${key} commission of sales person ${index + 1}`}
                onChange={(event) => updateCommission(row.id, key, event.target.value)}
                className={cellInputClass} />
              
                  </td>
            )}
                <td className="px-1.5 py-1">
                  <button
                type="button"
                onClick={() => update('commissions', form.commissions.filter((item) => item.id !== row.id))}
                aria-label={`Remove sales person ${index + 1}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-rose-50 hover:text-rose-500">
                
                    <Trash2Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
          )
          }
        </DataTableShell>
      </FormSection>

      <FormSection icon={BarChart3Icon} title="Statistics" description="Used for reporting and market analysis.">
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-3">
          <SelectField
            label="Market segment"
            value={form.marketSegment}
            onChange={(value) => update('marketSegment', value)}
            options={MARKET_SEGMENTS} />
          
          <SelectField
            label="Sub segment"
            value={form.subSegment}
            onChange={(value) => update('subSegment', value)}
            options={SUB_SEGMENTS} />
          
          <SelectField
            label="Market business"
            value={form.marketBusiness}
            onChange={(value) => update('marketBusiness', value)}
            options={MARKET_BUSINESSES} />
          
          <SelectField
            label="Market channel"
            value={form.marketChannel}
            onChange={(value) => update('marketChannel', value)}
            options={MARKET_CHANNELS} />
          
          <SelectField
            label="Booking source"
            value={form.bookingSource}
            onChange={(value) => update('bookingSource', value)}
            options={BOOKING_SOURCES} />
          
          <TextField
            label="Promotion code"
            value={form.promotionCode}
            onChange={(value) => update('promotionCode', value)} />
          
          <TextField
            label="Promotion gift"
            value={form.promotionGift}
            onChange={(value) => update('promotionGift', value)}
            className="sm:col-span-3" />
          
        </div>
      </FormSection>
    </div>);

}