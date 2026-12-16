import type { Metadata } from 'next';
import MainPage from '@/components/pages/MainPage';
import GlobeExperience from '@/components/globe/GlobeExperience';

export const metadata: Metadata = { title: "Jeffrey Gomez portfolio home" };

// Globe experience (15 Dec 2026): the opening and globe come first; the home page continues below as #after-globe.
// The previous home (with its space hero, Standard and Liquid) stays at /previous-home/.
export default function Page() {
  return (
    <>
      <GlobeExperience />
      <MainPage hero={false} />
    </>
  );
}
