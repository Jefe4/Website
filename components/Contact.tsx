'use client';
// Contact: no backend. "Send message" is a plain mailto: link styled as the design's
// button. With JavaScript on, it carries what was typed into the fields as the
// email subject and body; without it, it opens a blank email to CONTACT_EMAIL.
import { useState, type FormEvent, type ReactNode } from 'react';
import { CONTACT_EMAIL } from '@/lib/site';

function buildHref(form: HTMLFormElement | null): string {
  const base = `mailto:${CONTACT_EMAIL}`;
  if (!form) return base;
  const get = (id: string) => (form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)?.value ?? '').trim();
  const name = get('c-name');
  const email = get('c-email');
  const msg = get('c-msg');
  if (!name && !email && !msg) return base;
  const subject = name ? `Portfolio note from ${name}` : 'Portfolio note';
  const body = [msg, '', [name, email].filter(Boolean).join(' · ')].join('\n').trim();
  return `${base}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ className, children }: { className?: string; children: ReactNode }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = buildHref(e.currentTarget);
  };
  return (
    <form className={className} onSubmit={onSubmit} aria-label="Contact">
      {children}
    </form>
  );
}

export function MailtoButton({ className, children }: { className?: string; children: ReactNode }) {
  const [href, setHref] = useState(`mailto:${CONTACT_EMAIL}`);
  const refresh = (el: HTMLAnchorElement) => setHref(buildHref(el.closest('form')));
  return (
    <a
      className={className}
      href={href}
      onPointerDown={(e) => refresh(e.currentTarget)}
      onFocus={(e) => refresh(e.currentTarget)}
      onKeyDown={(e) => { if (e.key === 'Enter') refresh(e.currentTarget); }}
      onClick={(e) => { e.currentTarget.href = buildHref(e.currentTarget.closest('form')); }}
    >
      {children}
    </a>
  );
}
