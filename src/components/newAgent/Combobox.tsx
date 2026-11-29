import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDownIcon, PlusIcon, SearchIcon } from 'lucide-react';

type ComboboxProps = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  ariaLabel?: string;
  inputClassName?: string;
  allowClear?: boolean;
  /** Pinned action at the top of the list, e.g. "New TA". */
  createOption?: {label: string;onSelect: () => void;};
};

type Position = {top: number;left: number;width: number;openUp: boolean;};

/**
 * Select-style field that also accepts a keyword to narrow the list.
 * The dropdown renders in a portal so it never gets clipped by scrolling tables.
 */
export function Combobox({
  value,
  onChange,
  options,
  placeholder = 'Select or search',
  ariaLabel,
  inputClassName = '',
  allowClear = true,
  createOption
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [position, setPosition] = useState<Position | null>(null);
  const [highlight, setHighlight] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const keyword = query.trim().toLowerCase();
  const filtered = keyword.length === 0 ? options : options.filter((option) => option.toLowerCase().includes(keyword));

  const measure = () => {
    const element = inputRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 220 && rect.top > spaceBelow;
    setPosition({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left: rect.left,
      width: rect.width,
      openUp
    });
  };

  useLayoutEffect(() => {
    if (open) measure();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapperRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
      setQuery('');
    };
    const handleReposition = () => measure();
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open]);

  const commit = (option: string) => {
    onChange(option);
    setQuery('');
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) setOpen(true);
      setHighlight((index) => Math.min(filtered.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((index) => Math.max(0, index - 1));
    } else if (event.key === 'Enter') {
      if (open && filtered[highlight]) {
        event.preventDefault();
        commit(filtered[highlight]);
      }
    } else if (event.key === 'Escape') {
      setOpen(false);
      setQuery('');
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-label={ariaLabel}
        autoComplete="off"
        value={open ? query : value}
        placeholder={value ? value : placeholder}
        onFocus={() => {
          setOpen(true);
          setHighlight(0);
        }}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setHighlight(0);
        }}
        onKeyDown={handleKeyDown}
        className={`${inputClassName} pr-8`} />
      
      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ink-faint">
        {open ? <SearchIcon className="h-4 w-4" aria-hidden="true" /> : <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />}
      </span>

      {open &&
      position &&
      createPortal(
        <ul
          ref={listRef}
          role="listbox"
          className="scroll-thin fixed z-[70] max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-2xl"
          style={{
            top: position.openUp ? undefined : position.top,
            bottom: position.openUp ? window.innerHeight - position.top : undefined,
            left: position.left,
            width: Math.max(position.width, 200)
          }}>
          
            {createOption &&
          <li className="border-b border-slate-100">
                <button
              type="button"
              onClick={() => {
                setOpen(false);
                setQuery('');
                createOption.onSelect();
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-brand transition-colors hover:bg-brand-50">
              
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                  {createOption.label}
                </button>
              </li>
          }
            {allowClear && value &&
          <li>
                <button
              type="button"
              onClick={() => commit('')}
              className="flex w-full items-center px-3 py-2 text-left text-sm text-ink-muted hover:bg-slate-50">
              
                  Clear selection
                </button>
              </li>
          }
            {filtered.length === 0 &&
          <li className="px-3 py-3 text-sm text-ink-muted">No match for “{query.trim()}”</li>
          }
            {filtered.map((option, index) =>
          <li key={option}>
                <button
              type="button"
              onMouseEnter={() => setHighlight(index)}
              onClick={() => commit(option)}
              aria-selected={option === value}
              className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
              index === highlight ? 'bg-brand-50 text-brand' : 'text-ink hover:bg-slate-50'} ${
              option === value ? 'font-semibold' : ''}`}>
              
                  {option}
                </button>
              </li>
          )}
          </ul>,
        document.body
      )}
    </div>);

}