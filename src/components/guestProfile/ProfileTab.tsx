import React from 'react';
import {
  BriefcaseIcon,
  Building2Icon,
  CalendarIcon,
  CreditCardIcon,
  GlobeIcon,
  IdCardIcon,
  LanguagesIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PlaneIcon,
  ShieldIcon,
  UserIcon } from
'lucide-react';
import { isBirthdayToday, isEmptyValue, type GuestRecord } from '../../data/guestProfiles';
import { GuestNotesCallout } from './GuestNotesCallout';
import { Field, FieldGrid, ProfileSection } from './ProfileFields';

type ProfileTabProps = {guest: GuestRecord;editing: boolean;wide: boolean;};

const telHref = (value: string) => isEmptyValue(value) ? undefined : `tel:${value.replace(/[^\d+]/g, '')}`;

/**
 * Profile tab — every legacy field. Identity and contact stay open; documents, business and payment
 * collapse with a filled counter so the tab no longer needs a long scroll. Notes live above the tabs.
 */
export function ProfileTab({ guest, editing, wide }: ProfileTabProps) {
  const birthday = isBirthdayToday(guest);
  return (
    <div className={`grid gap-2.5 ${wide ? 'lg:grid-cols-2 lg:items-start' : ''}`}>
      <div className="space-y-2.5">
        <ProfileSection
          title="Personal Information"
          icon={UserIcon}>
          
          <FieldGrid>
            <Field label="First Name" value={guest.firstName} editing={editing} />
            <Field label="Last Name" value={guest.lastName} editing={editing} />
            <Field label="Title" value={guest.title} editing={editing} />
            <Field label="Salutation" value={guest.salutation} editing={editing} />
            <Field label="Gender" value={guest.gender} editing={editing} />
            <Field
              label="D.O.Birth"
              value={guest.dob}
              editing={editing}
              icon={CalendarIcon}
              tone={birthday ? 'font-semibold text-pink-600' : undefined} />
            
          </FieldGrid>
        </ProfileSection>

        <GuestNotesCallout notes={guest.notes} editing={editing} />

        <ProfileSection
          title="Contact Information"
          icon={PhoneIcon}>
          
          <FieldGrid>
            <Field label="Phone" value={guest.phone} editing={editing} icon={PhoneIcon} href={telHref(guest.phone)} />
            <Field label="Tel/Fax" value={guest.telFax} editing={editing} icon={PhoneIcon} href={telHref(guest.telFax)} />
            <Field
              label="Email"
              value={guest.email}
              editing={editing}
              icon={MailIcon}
              span={2}
              href={isEmptyValue(guest.email) ? undefined : `mailto:${guest.email}`} />
            
            <Field label="Address 2" value={guest.address2} editing={editing} span={2} />
            <Field label="Address 4" value={guest.address4} editing={editing} span={2} />
            <Field label="Postal Code" value={guest.postalCode} editing={editing} />
            <Field label="Country" value={guest.country} editing={editing} icon={GlobeIcon} />
            <Field label="City" value={guest.city} editing={editing} icon={MapPinIcon} />
            <Field label="State" value={guest.state} editing={editing} />
          </FieldGrid>
        </ProfileSection>
      </div>

      <div className="space-y-2.5">
        <ProfileSection
          title="Travel Documents & Entry"
          icon={ShieldIcon}
          collapsible
          defaultOpen={false}
          forceOpen={editing || wide}>
          
          <FieldGrid>
            <Field label="Passport" value={guest.passport} editing={editing} icon={IdCardIcon} copyable />
            <Field label="Visa #" value={guest.visaNo} editing={editing} hint copyable />
            <Field label="Visa Date/By" value={guest.visaDateBy} editing={editing} hint span={2} />
            <Field label="Nationality" value={guest.nationality} editing={editing} icon={GlobeIcon} />
            <Field label="Language" value={guest.language} editing={editing} icon={LanguagesIcon} />
            <Field label="Residence#" value={guest.residenceNo} editing={editing} hint />
            <Field label="Purpose" value={guest.purpose} editing={editing} hint />
            <Field label="Entry From" value={guest.entryFrom} editing={editing} hint icon={PlaneIcon} />
            <Field label="Entry Port" value={guest.entryPort} editing={editing} hint />
            <Field label="Entry Date From" value={guest.entryDateFrom} editing={editing} icon={CalendarIcon} />
            <Field label="Entry Date To" value={guest.entryDateTo} editing={editing} icon={CalendarIcon} />
          </FieldGrid>
        </ProfileSection>

        <ProfileSection
          title="Business Information"
          icon={BriefcaseIcon}
          collapsible
          defaultOpen={false}
          forceOpen={editing || wide}>
          
          <FieldGrid>
            <Field label="Occupation" value={guest.occupation} editing={editing} />
            <Field label="Company" value={guest.company} editing={editing} icon={Building2Icon} />
            <Field label="TA/CD #1" value={guest.tacd1} editing={editing} hint />
            <Field label="Member ID" value={guest.memberId} editing={editing} hint copyable />
          </FieldGrid>
        </ProfileSection>

        <ProfileSection
          title="Payment Information"
          icon={CreditCardIcon}
          collapsible
          defaultOpen={false}
          forceOpen={editing || wide}>
          
          <FieldGrid cols={3}>
            <Field label="Credit Card Type" value={guest.cardType} editing={editing} />
            <Field label="Credit Card #" value={guest.cardNo} editing={editing} masked />
            <Field label="Card Expirate" value={guest.cardExpirate === '-' ? '__/__' : guest.cardExpirate} editing={editing} />
          </FieldGrid>
        </ProfileSection>
      </div>
    </div>);

}