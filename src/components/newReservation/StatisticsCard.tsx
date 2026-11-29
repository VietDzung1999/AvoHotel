import React from 'react';
import { PieChartIcon } from 'lucide-react';
import { Combobox } from '../newAgent/Combobox';
import { Card, Field, borderFor, controlClass } from './formPrimitives';
import { bookingSources, marketSegments, promotionCodes, subSegments } from '../../data/newReservation';
import type { ReservationErrors, StatisticsInfo } from '../../types/newReservation';

type StatisticsCardProps = {
  statistics: StatisticsInfo;
  onChange: (patch: Partial<StatisticsInfo>) => void;
  errors: ReservationErrors;
};

const fields: {key: keyof StatisticsInfo;label: string;options: string[];}[] = [
{ key: 'marketSegment', label: 'Market segment', options: marketSegments },
{ key: 'subSegment', label: 'Sub segment', options: subSegments },
{ key: 'bookingSource', label: 'Booking source', options: bookingSources },
{ key: 'promotionCode', label: 'Promotion code', options: promotionCodes }];


export function StatisticsCard({ statistics, onChange, errors }: StatisticsCardProps) {
  return (
    <Card title="Statistics & source" icon={PieChartIcon}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((field) =>
        <Field key={field.key} label={field.label} required error={errors[field.key]}>
            <Combobox
            value={statistics[field.key]}
            onChange={(value) => onChange({ [field.key]: value } as Partial<StatisticsInfo>)}
            options={field.options}
            ariaLabel={field.label}
            inputClassName={`h-9 ${controlClass} ${borderFor(Boolean(errors[field.key]))}`} />
          
          </Field>
        )}
      </div>
    </Card>);

}