import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';

// Self-hosted at build time by next/font: no requests to Google Fonts at runtime.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap', preload: false });

// Sets data-theme before first paint from the saved choice (no flash). With no saved
// choice it stays unset and CSS follows the system setting.
const THEME_SCRIPT = "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}"
  // Immersive home (Jeffrey, 11:57 AM ET 10 Dec 2026): the default home look is b, "night shift". It only marks the home
  // page with data-home and opens it in the dark theme (not saved, so other pages keep the visitor's choice). The
  // header Light/Dark button still switches it for this visit. ?home=a|c is a reviewer-only switch to the cream and colour-block looks. Runs in <head>, before first paint.
  + "try{var p=location.pathname;if(p==='/'||p==='/index.html'){var m=/[?&]home=([abc])(?:&|$)/.exec(location.search);var d=document.documentElement;var v=m?m[1]:'b';d.setAttribute('data-home',v);if(v==='b')d.setAttribute('data-theme','dark');}}catch(e){}";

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
      </body>
    </html>
  );
}
