'use client';
// Dark/Light button for the Home header (Addendum 2). The theme defaults to the visitor's
// system setting; pressing the button overrides it and is remembered in localStorage ('theme').
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const KEY = 'theme';

function current(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === 'dark' || set === 'light') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    setTheme(current());
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if (!localStorage.getItem(KEY)) { delete document.documentElement.dataset.theme; setTheme(current()); } };
    const onSwitch = () => setTheme(current()); // the search box's "Switch light or dark" action
    mq.addEventListener('change', onChange);
    window.addEventListener('themechange', onSwitch);
    return () => { mq.removeEventListener('change', onChange); window.removeEventListener('themechange', onSwitch); };
  }, []);
  const toggle = () => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked: still switch for this page */ }
    setTheme(next);
    window.dispatchEvent(new Event('themechange')); // keeps any other theme button's label in step (Standard r3 menu)
  };
  // Label names the theme you switch to, as in the design ("Dark" while light, "Light" while dark).
  return (
    <button type="button" className={className} onClick={toggle}>
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
