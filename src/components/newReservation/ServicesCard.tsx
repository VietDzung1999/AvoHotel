import React from 'react';
import { ConciergeBellIcon, PlusIcon } from 'lucide-react';
import { Card, CodeBadge } from './formPrimitives';
import type { BookingService } from '../../types/newReservation';
import { formatStayDate, formatVnd, serviceLineTotal, serviceNights } from '../../utils/booking';

type ServicesCardProps = {
  services: BookingService[];
  arrival: string;
  nights: number;
  onOpen: () => void;
};

export function ServicesCard({ services, arrival, nights, onOpen }: ServicesCardProps) {
  const subtotal = services.reduce((sum, service) => sum + serviceLineTotal(service, arrival, nights), 0);

  return (
    <Card
      title="Special services"
      icon={ConciergeBellIcon}
      actions={
      <button
        type="button"
        onClick={onOpen}
        className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 text-[12px] font-medium text-ink transition-colors duration-150 ease-out hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
        
          <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {services.length ? 'Edit Services' : 'Add Service'}
        </button>
      }
      bodyClassName="">
      
      {services.length === 0 ?
      <p className="px-4 py-3.5 text-[12px] text-ink-muted">
          No services attached. Breakfast, cots and transfers are added here.
        </p> :

      <>
          <ul className="divide-y divide-slate-100">
            {services.map((service) => {
            const serviceNightCount = serviceNights(service, arrival, nights);
            return (
              <li key={service.id}>
                  <button
                  type="button"
                  onClick={onOpen}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left transition-colors duration-150 ease-out hover:bg-slate-50 focus:outline-none focus-visible:bg-slate-50">
                  
                    <CodeBadge code={service.code} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-ink">{service.name}</span>
                      <span className="block text-[11px] text-ink-muted">
                        {service.frequency === 'nightly' ?
                      `Nightly from ${formatStayDate(service.startDate, 'd MMM')} · ${serviceNightCount}N` :
                      `Once on ${formatStayDate(service.startDate, 'd MMM')}`}
                      </span>
                    </span>
                    <span className="whitespace-nowrap text-[12px] tabular-nums text-ink-muted">
                      {service.quantity} × {service.price.toLocaleString('en-US')}
                    </span>
                    <span className="w-28 text-right text-[13px] font-semibold tabular-nums text-ink">
                      {formatVnd(serviceLineTotal(service, arrival, nights))}
                    </span>
                  </button>
                </li>);

          })}
          </ul>
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5">
            <span className="text-[12px] font-medium text-ink-muted">Subtotal</span>
            <span className="text-[13px] font-semibold tabular-nums text-ink">{formatVnd(subtotal)}</span>
          </div>
        </>
      }
    </Card>);

}