import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';
import DesignSwitch from '@/components/DesignSwitch';
import { LIQUID_SHEETS } from '@/lib/design';

// Self-hosted at build time by next/font: no requests to Google Fonts at runtime.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap', preload: false });

// Sets data-theme before first paint from the saved choice (no flash). With no saved
// choice it stays unset and CSS follows the system setting.
// Then the design (Classic / Liquid): ?design= wins and is remembered, else the saved choice.
// For Liquid it adds the Liquid stylesheets marked blocking="render", so the first paint is
// already Liquid; Classic visitors load nothing extra.
const THEME_SCRIPT =
  "try{var r=document.documentElement,t=localStorage.getItem('theme'),d=/[?&]design=(liquid|classic)/.exec(location.search);" +
  "if(t==='dark'||t==='light')r.dataset.theme=t;" +
  "d=d?(localStorage.setItem('design',d[1]),d[1]):localStorage.getItem('design');" +
  "if(d==='liquid'){" + JSON.stringify(LIQUID_SHEETS) + ".forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.href=h;l.setAttribute('blocking','render');l.dataset.lq='';document.head.appendChild(l)});r.dataset.design='liquid'}" +
  "}catch(e){}" +
  // Immersive home: this only marks the home page with data-home (the look: b by default). Live fix 4 (Jeffrey, 6:24 AM ET
  // 11 Dec 2026, replacing his 11:57 AM pick of dark by default): home no longer forces a theme. A saved Light or Dark choice wins
  // (set above), and with nothing saved home follows the system's light or dark setting, like every other page.
  // ?home=a|c is a reviewer-only switch to the cream and colour-block looks. Runs in <head>, before first paint.
  "try{var p=location.pathname;if(p==='/'||p==='/index.html'||p==='/previous-home/'||p==='/previous-home/index.html'){var m=/[?&]home=([abc])(?:&|$)/.exec(location.search);document.documentElement.setAttribute('data-home',m?m[1]:'b');}}catch(e){}";

export default function RootShell({ lang, children }: { lang: 'en' | 'es'; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${newsreader.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        {/* Addendum 13: the one link to the frozen earlier site (served from /classic/, marked noindex there). */}
        <div className="site-earlier" lang="en"><a href="/classic/">Earlier version</a></div>
        <DesignSwitch />
      </body>
    </html>
  );
}
