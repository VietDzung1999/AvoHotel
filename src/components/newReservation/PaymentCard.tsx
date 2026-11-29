import React from 'react';
import { CreditCardIcon } from 'lucide-react';
import { Card, Field, PillToggle, Segmented, SelectInput, TextInput } from './formPrimitives';
import { currencies, paymentMethods } from '../../data/newReservation';
import type { DiscountType, PaymentSettings, ReservationErrors } from '../../types/newReservation';

type PaymentCardProps = {
  payment: PaymentSettings;
  onChange: (patch: Partial<PaymentSettings>) => void;
  quickBook: boolean;
  errors: ReservationErrors;
};

export function PaymentCard({ payment, onChange, quickBook, errors }: PaymentCardProps) {
  const isBaseCurrency = payment.currency === 'VND';

  return (
    <Card title="Payment & rate settings" icon={CreditCardIcon}>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Payment method" required error={errors.paymentMethod} htmlFor="payment-method">
          <SelectInput
            id="payment-method"
            value={payment.method}
            invalid={Boolean(errors.paymentMethod)}
            onChange={(event) => onChange({ method: event.target.value })}>
            
            <option value="">Select…</option>
            {paymentMethods.map((method) =>
            <option key={method}>{method}</option>
            )}
          </SelectInput>
        </Field>
        {!quickBook &&
        <Field label="External ID" htmlFor="payment-external">
            <TextInput
            id="payment-external"
            value={payment.externalId}
            onChange={(event) => onChange({ externalId: event.target.value })}
            placeholder="OTA / channel ref." />
          
          </Field>
        }
        <Field label="Currency" htmlFor="payment-currency">
          <SelectInput
            id="payment-currency"
            value={payment.currency}
            onChange={(event) => {
              const currency = currencies.find((item) => item.code === event.target.value);
              onChange({ currency: event.target.value, exchangeRate: String(currency?.rate ?? 1) });
            }}>
            
            {currencies.map((currency) =>
            <option key={currency.code}>{currency.code}</option>
            )}
          </SelectInput>
        </Field>
        {!quickBook &&
        <Field label="Exchange rate" htmlFor="payment-exrate">
            <TextInput
            id="payment-exrate"
            inputMode="decimal"
            value={payment.exchangeRate}
            readOnly={isBaseCurrency}
            onChange={(event) => onChange({ exchangeRate: event.target.value.replace(/[^\d.]/g, '') })}
            className="tabular-nums" />
          
          </Field>
        }
        <Field label="Discount" htmlFor="payment-discount" className="sm:col-span-2">
          <div className="flex gap-2">
            <Segmented<DiscountType>
              ariaLabel="Discount type"
              value={payment.discountType}
              onChange={(discountType) => onChange({ discountType, discount: '0' })}
              options={[
              { value: 'percent', label: '%' },
              { value: 'amount', label: 'Amount' }]
              } />
            
            <TextInput
              id="payment-discount"
              inputMode="numeric"
              value={payment.discount}
              onChange={(event) => onChange({ discount: event.target.value.replace(/\D/g, '') })}
              className="tabular-nums"
              placeholder="0" />
            
          </div>
        </Field>
      </div>

      {!quickBook &&
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
          <span className="mr-1 text-[11px] font-medium text-ink-muted">Posting</span>
          <PillToggle
          label="Update ExRate at C/I"
          checked={payment.updateExRate}
          onChange={() => onChange({ updateExRate: !payment.updateExRate })} />
        
          <PillToggle label="No Post" checked={payment.noPost} onChange={() => onChange({ noPost: !payment.noPost })} />
          <PillToggle
          label="Meal/Code/#A/C"
          checked={payment.mealCode}
          onChange={() => onChange({ mealCode: !payment.mealCode })} />
        
        </div>
      }
    </Card>);

}