import React from 'react';
import { PlusIcon, Trash2Icon, UsersIcon } from 'lucide-react';
import { DataTableShell, cellInputClass, type TableColumn } from './DataTableShell';
import { FormSection } from './FormControls';
import type { ContactRow } from './types';

type ContactsTabProps = {
  contacts: ContactRow[];
  onChange: (contacts: ContactRow[]) => void;
};

const columns: TableColumn[] = [
{ key: 'name', label: 'Name', width: '18%' },
{ key: 'position', label: 'Position', width: '16%' },
{ key: 'mail', label: 'Mail', width: '22%' },
{ key: 'mobile', label: 'Mobile', width: '14%' },
{ key: 'tel', label: 'Tel', width: '14%' },
{ key: 'notes', label: 'Notes', width: '13%' },
{ key: 'action', label: '', width: '3%' }];


const editableKeys: (keyof Omit<ContactRow, 'id'>)[] = ['name', 'position', 'mail', 'mobile', 'tel', 'notes'];

const placeholders: Record<keyof Omit<ContactRow, 'id'>, string> = {
  name: 'Full name',
  position: 'Job title',
  mail: 'name@company.com',
  mobile: '09xx xxx xxx',
  tel: 'Office line',
  notes: 'Note'
};

export function ContactsTab({ contacts, onChange }: ContactsTabProps) {
  const addContact = () => {
    onChange([
    ...contacts,
    {
      id: `contact-${Date.now()}`,
      name: '',
      position: '',
      mail: '',
      mobile: '',
      tel: '',
      notes: ''
    }]
    );
  };

  const updateContact = (id: string, key: keyof Omit<ContactRow, 'id'>, value: string) => {
    onChange(contacts.map((contact) => contact.id === id ? { ...contact, [key]: value } : contact));
  };

  return (
    <FormSection
      icon={UsersIcon}
      title="Contact people"
      description={`${contacts.length} contact${contacts.length === 1 ? '' : 's'} at this agency.`}
      actions={
      <button
        type="button"
        onClick={addContact}
        aria-label="Add contact"
        title="Add contact"
        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-2 text-xs font-semibold text-brand transition-colors hover:bg-brand-100 sm:px-3">
        
          <PlusIcon className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Add contact</span>
        </button>
      }>
      
      <DataTableShell columns={columns} maxHeight="22rem">
        {contacts.length === 0 ?
        <tr>
            <td colSpan={columns.length} className="px-3 py-12 text-center text-sm text-ink-muted">
              No contacts yet — choose “Add contact” to insert a row.
            </td>
          </tr> :

        contacts.map((contact, index) =>
        <tr key={contact.id} className="border-t border-slate-100 odd:bg-slate-50/40 hover:bg-brand-50/40">
              {editableKeys.map((key) =>
          <td key={key} className="px-1.5 py-1">
                  <input
              type="text"
              value={contact[key]}
              placeholder={placeholders[key]}
              aria-label={`${key} of contact ${index + 1}`}
              onChange={(event) => updateContact(contact.id, key, event.target.value)}
              className={cellInputClass} />
            
                </td>
          )}
              <td className="px-1.5 py-1">
                <button
              type="button"
              onClick={() => onChange(contacts.filter((item) => item.id !== contact.id))}
              aria-label={`Remove contact ${index + 1}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-rose-50 hover:text-rose-500">
              
                  <Trash2Icon className="h-4 w-4" aria-hidden="true" />
                </button>
              </td>
            </tr>
        )
        }
      </DataTableShell>
    </FormSection>);

}