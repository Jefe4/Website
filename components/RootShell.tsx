import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';
import DesignSwitch from '@/components/DesignSwitch';

// Self-hosted at build time by next/font: no requests to Google Fonts at runtime.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap', preload: false });

// Sets data-theme before first paint from the saved choice (no flash). With no saved
// choice it stays unset and CSS follows the system setting.
// Then the design (Classic / Liquid): ?design= wins and is remembered, else the saved choice.
// data-refract marks Chromium, the one engine that draws SVG filters in backdrop-filter.
const THEME_SCRIPT =
  "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}" +
  "try{var r=document.documentElement,d=new URLSearchParams(location.search).get('design');" +
  "if(d==='liquid'||d==='classic'){try{localStorage.setItem('design',d)}catch(e){}}else{d=localStorage.getItem('design')}" +
  "if(d==='liquid')r.dataset.design='liquid';if(navigator.userAgentData)r.dataset.refract=''}catch(e){}";

export default function RootShell({ lang, children }: { lang: 'en' | 'es'; children: React.ReactNode }) {
  return (
    <html lang={lang} className={inter.variable + ' ' + newsreader.variable + ' ' + mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        {/* Addendum 13: the one link to the frozen earlier site (served from /classic/, marked noindex there). */}
        <div className="site-earlier" lang="en"><a href="/classic/">Earlier version</a></div>
        <DesignSwitch />
        {/* Liquid design: the gentle ripple seen through the glass header (Chromium only, see app/liquid.css). */}
        <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="lq-refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves={1} seed={7} result="ripple" />
            <feDisplacementMap in="SourceGraphic" in2="ripple" scale={10} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      </body>
    </html>
  );
}
