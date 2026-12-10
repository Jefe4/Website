'use client';
// A small "Ask about Jeffrey" button fixed at the bottom right of every page except the Spanish page and
// the print sheet. It opens the same chat in a modal <dialog>: focus moves in and stays inside, Escape
// closes, and focus goes back to the button. Hidden under 360 px wide (see app/chat.css).
// The ⌘K action "Ask a question" opens it too, through the 'open-chat' event.
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ChatPanel from './ChatPanel';

export const OPEN_CHAT_EVENT = 'open-chat';

export default function ChatLauncher() {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  // Compact (round, icon only) on phones, and on larger screens once the page has scrolled past the first screen,
  // so the button does not cover demo controls and captions. The label stays as the accessible name.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 640px)');
    let raf = 0;
    const check = () => { raf = 0; setCompact(phone.matches || window.scrollY > window.innerHeight * 0.6); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    phone.addEventListener('change', check);
    return () => { window.removeEventListener('scroll', onScroll); phone.removeEventListener('change', check); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (location.pathname.startsWith('/one-page') || location.pathname.startsWith('/es')) return;
    // Inside .theme-root the dark-theme tokens apply; the control room has none and uses the page body.
    setHost((document.querySelector('body .theme-root') as HTMLElement | null) ?? document.body);
  }, []);

  const show = useCallback(() => setOpen(true), []);
  useEffect(() => {
    window.addEventListener(OPEN_CHAT_EVENT, show);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, show);
  }, [show]);

  useEffect(() => {
    const d = dialog.current;
    if (d && open && !d.open) d.showModal();
  }, [open, host]);

  if (!host) return null;
  return (
    <>
      {createPortal(
        <button ref={button} type="button" className={'ch-fab' + (compact ? ' is-compact' : '')} aria-haspopup="dialog" onClick={show}>
          <svg className="ch-fab-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          <span className="ch-fab-label">{'Ask about Jeffrey'}</span>
        </button>,
        host,
      )}
      {createPortal(
        <dialog
          ref={dialog}
          className="ch-dialog"
          aria-labelledby="ch-dialog-title"
          onClose={() => {
            setOpen(false);
            button.current?.focus();
          }}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current?.close();
          }}
        >
          {open && (
            <div className="ch-dialog-panel">
              <div className="ch-dialog-head">
                <h2 id="ch-dialog-title" className="ch-dialog-title">{'Ask about Jeffrey'}</h2>
                <button type="button" className="ch-close" onClick={() => dialog.current?.close()}>
                  {'Close'}
                </button>
              </div>
              <ChatPanel collapsedMenu />
            </div>
          )}
        </dialog>,
        host,
      )}
    </>
  );
}
