'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

type MobileMenuProps = {
  links: string[];
  labels: string[];
  menuLabel: string;
  actionLabel: string;
};

export default function MobileMenu({ links, labels, menuLabel, actionLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative ml-auto min-[1021px]:hidden">
      <button
        type="button"
        className="grid h-10 w-10 place-items-center rounded-(--button-radius) text-yellow hover:bg-white/10"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      {open ? (
        <div id="mobile-navigation" className="fixed inset-x-0 top-[var(--site-header-height)] flex w-full max-w-none flex-col gap-3 rounded-b-xl border border-white/10 bg-graphite p-4 text-white shadow-xl">
          <nav aria-label={menuLabel} className="flex flex-col">
            {links.map((href, index) => (
              <a
                className="rounded-md px-3 py-3 text-white/90 no-underline transition-colors hover:bg-white/10 hover:text-yellow"
                href={href}
                key={href}
                onClick={() => setOpen(false)}
              >
                {labels[index]}
              </a>
            ))}
          </nav>
          <Button href="#apply" className="w-full" onClick={() => setOpen(false)}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}
