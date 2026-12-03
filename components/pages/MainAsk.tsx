'use client';

import { useRef, useState } from 'react';
import { useAskVals } from '@/lib/vals/Ask';
import ChatPanel from '@/components/chat/ChatPanel';

// Generated from design/Main.dc.html (#ask) by the box-side converter. Copy is verbatim from the design.
export default function MainAsk() {
  const v = useAskVals();
  const [tab, setTab] = useState<'chat' | 'jd'>('chat');
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pick = (t: 'chat' | 'jd', focus = false) => {
    setTab(t);
    if (focus) tabs.current[t]?.focus();
  };
  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      pick(e.key === 'Home' ? 'chat' : e.key === 'End' ? 'jd' : tab === 'chat' ? 'jd' : 'chat', true);
    }
  };
  return (
    <section className="dabf8523" id="ask">
      <div className="ch-head">
        <h2 className="dd0f0a46">{'Ask about Jeffrey'}</h2>
        <div className="ch-tabs" role="tablist" aria-label="Ask about Jeffrey" onKeyDown={onTabKey}>
          <button
            ref={(el) => { tabs.current.chat = el; }}
            type="button" role="tab" id="ask-tab-chat" aria-controls="ask-panel-chat"
            aria-selected={tab === 'chat'} tabIndex={tab === 'chat' ? 0 : -1} className="ch-tab"
            onClick={() => pick('chat')}
          >
            {'Ask a question'}
          </button>
          <button
            ref={(el) => { tabs.current.jd = el; }}
            type="button" role="tab" id="ask-tab-jd" aria-controls="ask-panel-jd"
            aria-selected={tab === 'jd'} tabIndex={tab === 'jd' ? 0 : -1} className="ch-tab"
            onClick={() => pick('jd')}
          >
            {'Match a job description'}
          </button>
        </div>
      </div>
      <div className="ch-panel" role="tabpanel" id="ask-panel-chat" aria-labelledby="ask-tab-chat" hidden={tab !== 'chat'}>
        <p className="ch-lede">
          {'Ask anything a recruiter would: projects, skills, experience, availability. Answers come from a written fact sheet, so it cannot make things up.'}
        </p>
        <ChatPanel />
      </div>
      <div className="ch-panel ch-jd" role="tabpanel" id="ask-panel-jd" aria-labelledby="ask-tab-jd" hidden={tab !== 'jd'}>
      <div className="dc1615c3">
        {' '}
        <h3 className="ch-h3">{'Match a job description'}</h3>{' '}
        <p className="dee00c02">
          {
            'Ask a question or paste a job description. Every line of the answer points to something on this site, and where there is no evidence it says so.'
          }
        </p>{' '}
        <div className="d6566413">
          {' '}
          <button className="d985b2f2" type="button" onClick={v.askShipped}>
            {'What has he shipped?'}
          </button>{' '}
          <button className="d985b2f2" type="button" onClick={v.askWeakest}>
            {'What is he weakest at?'}
          </button>{' '}
          <button className="d985b2f2" type="button" onClick={v.askJd1}>
            {'Try a sample job: AI engineer'}
          </button>{' '}
          <button className="d985b2f2" type="button" onClick={v.askJd2}>
            {'Try a sample job: datacenter technician'}
          </button>{' '}
        </div>{' '}
        <p className="db20dc21">
          {
            'This is not an AI model. It matches your words against 23 pieces of evidence, so it cannot make anything up, and nothing you type leaves your browser.'
          }
        </p>{' '}
      </div>{' '}
      <div className="d72a6295">
        {' '}
        <p className="d491216a" style={{ display: v.askQd }}>
          {v.askQ}
        </p>{' '}
        <div className="d64bd62d" role="status">
          {' '}
          <p className="d2a0ca83">{v.askIntro}</p>{' '}
          <div className="d987eb2a" style={{ display: v.askTd }}>
            {' '}
            <table className="de1348b2">
              {' '}
              <thead>
                <tr>
                  <th className="d0e31e78" scope="col">
                    {'Requirement'}
                  </th>
                  <th className="d36b7ec9" scope="col">
                    {'Evidence'}
                  </th>
                  <th className="df60c015" scope="col">
                    {'Status'}
                  </th>
                </tr>
              </thead>{' '}
              <tbody>
                {' '}
                {v.rows.map((r) => (
                  <tr key={r.label} style={{ display: r.d }}>
                    <td className="d15cdbeb">{r.label}</td>
                    <td className="dd71ec2a">
                      <a href={r.href} style={{ display: r.dl }}>
                        {r.ev}
                      </a>
                      <span className="dce25a5e" style={{ display: r.dt }}>
                        {r.ev}
                      </span>
                    </td>
                    <td className="d04690db">
                      <span className="d2893f27" style={{ background: r.bg, color: r.fg, border: `1px solid ${r.fg}` }}>
                        {r.st}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>{' '}
            </table>{' '}
          </div>{' '}
          <p className="db20dc21" style={{ display: v.askTd }}>
            {v.askSrc}
          </p>{' '}
        </div>{' '}
        <div className="da1d2e11">
          {' '}
          <div className="d0b70d99">
            <label className="d98d1235" htmlFor="ask-q">
              {'Your question, or a job description'}
            </label>
            <textarea className="de5772b2" id="ask-q" rows={3} onInput={v.askTyped} />
          </div>{' '}
          <button className="d41fac0d" type="button" onClick={v.askGo}>
            {'Ask'}
          </button>{' '}
        </div>{' '}
      </div>{' '}
      </div>
    </section>
  );
}
