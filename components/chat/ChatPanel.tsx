'use client';
// "Ask about Jeffrey" chat panel. A fact-sheet matcher: no AI model, no network, nothing stored.
// The engine (lib/chat-engine.js) and the fact sheet (data/chat-data.json) come from the design handoff;
// the projects part of the data is regenerated from data/portfolio-data.json on every build.
import { useEffect, useId, useRef, useState } from 'react';
import ChatEngine, { type ChatCtx, type ChatData, type ChatLink } from '@/lib/chat-engine';
import chatData from '@/data/chat-data.json';

const DATA = chatData as unknown as ChatData;
export const MAX_INPUT = 200;
const HELLO = "Hello. Ask me about Jeffrey's projects, skills, experience or availability. Short questions work: try \"projects\" or \"skills\".";

type Msg = { id: number; role: 'q' | 'a'; text: string; links?: ChatLink[] };

// Pages here end in a slash (the site's static export); keep the query and hash as they are.
export const fixHref = (href: string) => href.replace(/^(\/[^?#]*[^/?#])(?=$|[?#])/, '$1/');

export default function ChatPanel({ collapsedMenu = false }: { collapsedMenu?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, role: 'a', text: HELLO }]);
  const [chips, setChips] = useState<string[]>(DATA.starters.slice(0, 4));
  const [text, setText] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef(1);
  const ctx = useRef<ChatCtx>({});
  const [group, setGroup] = useState(0);
  const [menuOpen, setMenuOpen] = useState(!collapsedMenu);

  useEffect(() => {
    const l = log.current;
    if (l) l.scrollTop = l.scrollHeight;
  }, [msgs]);

  const go = (raw: string) => {
    const t = raw.trim().slice(0, MAX_INPUT);
    if (!t) return;
    const r = ChatEngine.ask(DATA, t, ctx.current);
    ctx.current = r.ctx ?? {};
    const q: Msg = { id: next.current++, role: 'q', text: t };
    const a: Msg = { id: next.current++, role: 'a', text: r.text, links: r.links };
    setMsgs((m) => [...m, q, a]);
    setChips((r.follow && r.follow.length ? r.follow : DATA.starters).slice(0, 4));
    setText('');
  };

  return (
    <div className={collapsedMenu ? 'ch-cols ch-cols-stack' : 'ch-cols'}>
    <div className="ch-col">
    <div className="ch-chat">
      <div ref={log} className="ch-log" role="log" aria-live="polite" aria-label="Conversation" tabIndex={0}>
        {msgs.map((m) => (
          <div key={m.id} className={`ch-m ${m.role === 'q' ? 'ch-q' : 'ch-a'}`}>
            {m.role === 'q' ? <span className="ch-sr">You asked: </span> : null}
            <p>{m.text}</p>
            {m.links && m.links.length ? (
              <div className="ch-links">
                {m.links.map((l) => (
                  <a key={l.href + l.label} href={fixHref(l.href)}>{`${l.label} →`}</a>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="ch-chips" role="group" aria-label="Suggested questions">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            className="ch-chip"
            onClick={() => {
              go(c);
              input.current?.focus();
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <form
        className="ch-form"
        onSubmit={(e) => {
          e.preventDefault();
          go(text);
          input.current?.focus();
        }}
      >
        <label className="ch-sr" htmlFor={`${uid}-q`}>{'Your question'}</label>
        <input
          ref={input}
          id={`${uid}-q`}
          className="ch-input"
          type="text"
          autoComplete="off"
          placeholder="Try: projects, skills, embedded, or a project name"
          maxLength={MAX_INPUT}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="ch-send">{'Ask'}</button>
      </form>
    </div>
      <p className="ch-fine">
        {'Not an AI model. Nothing you type leaves your browser. If there is no written answer, it says so and points you to Jeffrey.'}
      </p>
    </div>
    <aside className="ch-menu" aria-labelledby={`${uid}-mh`}>
      {collapsedMenu ? (
        <button type="button" className="ch-menu-toggle" aria-expanded={menuOpen} aria-controls={`${uid}-mb`} onClick={() => setMenuOpen((o) => !o)}>
          <span id={`${uid}-mh`}>{'Things you can ask'}</span>
        </button>
      ) : (
        <h3 id={`${uid}-mh`} className="ch-menu-h">{'Things you can ask'}</h3>
      )}
      <div id={`${uid}-mb`} hidden={!menuOpen}>
        <p className="ch-menu-p">{'Pick a topic, then a question. Every one of these has an answer.'}</p>
        <div className="ch-menu-tabs" role="group" aria-label="Topics">
          {DATA.menu.map((m, i) => (
            <button key={m.group} type="button" className="ch-topic" aria-pressed={i === group} onClick={() => setGroup(i)}>{m.group}</button>
          ))}
        </div>
        <div className="ch-menu-list">
          {DATA.menu[group].prompts.map((p) => (
            <button key={p} type="button" className="ch-chip" onClick={() => { go(p); input.current?.focus(); }}>{p}</button>
          ))}
        </div>
      </div>
    </aside>
    </div>
  );
}
