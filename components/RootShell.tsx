import { Inter, Newsreader, JetBrains_Mono } from 'next/font/google';

// Self-hosted at build time by next/font: no requests to Google Fonts at runtime.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-newsreader', display: 'swap', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap', preload: false });

// Sets data-theme before first paint from the saved choice (no flash). With no saved
// choice it stays unset and CSS follows the system setting.
const THEME_SCRIPT = "try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}";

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
