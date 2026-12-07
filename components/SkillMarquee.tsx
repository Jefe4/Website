'use client';
// UI polish (RES-10): a slow strip of the skills used across the projects, read from data/portfolio-data.json
// through SKILL_COUNTS. The first list is the real one; the second is an aria-hidden copy that makes the loop seamless.
// It pauses on hover and focus, has a Pause button, and with reduced motion it is a plain wrapped list. CSS only for the motion.
import { useState } from 'react';
import { SKILL_COUNTS } from '@/lib/portfolio';

const SHOWN = SKILL_COUNTS.slice(0, 16);

function List({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="mq-list" aria-hidden={hidden ? true : undefined} aria-label={hidden ? undefined : 'Skills, by number of projects'}>
      {SHOWN.map(([name, n]) => (
        <li className="mq-item" key={name}>
          <b>{name}</b>
          <span className="mq-n">{`${n} ${n === 1 ? 'project' : 'projects'}`}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SkillMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="mq" aria-labelledby="mq-h">
      <div className="mq-head">
        <h2 className="mq-h" id="mq-h">{'Skills used across the projects'}</h2>
        <button type="button" className="mq-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>
      <div className={`mq-view${paused ? ' is-paused' : ''}`}>
        <div className="mq-track">
          <List />
          <List hidden />
        </div>
      </div>
    </section>
  );
}
