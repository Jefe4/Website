import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MatchLoader from '@/components/match/MatchLoader';
import { FIELD_VIEWS } from '@/lib/job-match';
import '@/app/recruiter-match.css';

// Shareable field views (Dec 30, 2026). Static pages, one per field, with their own titles and link previews.
const SITE = 'https://mynameisjeff.info';

export const dynamicParams = false;
export function generateStaticParams() {
  return FIELD_VIEWS.map((f) => ({ field: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ field: string }> }): Promise<Metadata> {
  const { field } = await params;
  const v = FIELD_VIEWS.find((f) => f.slug === field);
  if (!v) return {};
  return {
    title: v.title,
    description: v.intro,
    alternates: { canonical: SITE + '/for/' + v.slug + '/' },
    openGraph: {
      title: v.title,
      description: v.intro,
      url: SITE + '/for/' + v.slug + '/',
      type: 'profile',
      images: [{ url: `${SITE}/assets/og-preview.jpg`, width: 1200, height: 630, alt: 'Jeffrey Gomez portfolio' }],
    },
    twitter: { card: 'summary_large_image', title: v.title, description: v.intro, images: [`${SITE}/assets/og-preview.jpg`] },
  };
}

export default async function Page({ params }: { params: Promise<{ field: string }> }) {
  const { field } = await params;
  const v = FIELD_VIEWS.find((f) => f.slug === field);
  if (!v) notFound();
  return (
    <div className="da4e2742 theme-root rm-root">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="d02cdccc">
        <a className="db676de7" href="/">Jeffrey Gomez</a>
        <span className="sb-slot sb-push" />
        <a className="d7db103e" href="/Jeffrey-Gomez-resume.pdf">Résumé</a>
        <a className="dabc4c9b" href="/#contact">Get in touch</a>
      </header>
      <main id="main-content" className="rm-page">
        <div>
          <p className="rm-kicker">For recruiters · {v.name}</p>
          <h1 className="rm-h1">{v.title.replace('Jeffrey Gomez ', '')}</h1>
          <p className="rm-lede">{v.intro}</p>
          <p className="rm-note">The master <a className="rm-link" href="/Jeffrey-Gomez-resume.pdf">résumé (PDF)</a> is the one to use for any application. You can also <a className="rm-link" href="/match/">paste a job description</a> to see how it lines up.</p>
        </div>
        <MatchLoader mode="field" initialField={v.field} />
      </main>
      <footer className="dc34dde5">
        <div className="dac3d14f"><span>© 2026 Jeffrey Gomez</span> <span>Arlington, Virginia</span></div>
      </footer>
    </div>
  );
}
