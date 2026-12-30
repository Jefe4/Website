import type { Metadata } from 'next';
import MainPage from '@/components/pages/MainPage';
import GlobeExperience from '@/components/globe/GlobeExperience';

const PROFILE = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: 'Jeffrey Gomez',
    url: 'https://mynameisjeff.info/',
    email: 'mailto:jeffgomez4010@gmail.com',
    jobTitle: 'Datacenter Technician',
    address: { '@type': 'PostalAddress', addressLocality: 'Arlington', addressRegion: 'VA', addressCountry: 'US' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Frostburg State University' },
    sameAs: ['https://github.com/jefe4', 'https://www.linkedin.com/in/jeffrey-gomez-961520169/'],
  },
};

export const metadata: Metadata = { title: "Jeffrey Gomez portfolio home" };

// Globe experience (15 Dec 2026): the opening and globe come first; the home page continues below as #after-globe.
// The previous home (with its space hero, Standard and Liquid) stays at /previous-home/.
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE) }} />
      <GlobeExperience />
      <MainPage hero={false} />
    </>
  );
}
