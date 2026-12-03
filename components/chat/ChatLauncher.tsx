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
        <button ref={button} type="button" className="ch-fab" aria-haspopup="dialog" onClick={show}>
          {'Ask about Jeffrey'}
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
