import type { Metadata } from 'next';
import MainPage from '@/components/pages/MainPage';
import GlobeBoot from '@/components/globe/GlobeBoot';

// Build structure only (17 Dec 2026): the home page starts the globe with GlobeBoot, /previous-home/ does not. Since the
// Selected Work explorer and skills dashboard were added, that difference made the bundler copy data/projects.json into
// one chunk per page. Keeping the same import here, never rendered, gives both pages the same client modules, so the file
// stays in one shared chunk. Nothing on /previous-home/ changes.

// The home page as it was before the globe experience (live 13 Dec 2026, r3), Standard and Liquid, kept reachable.
export const metadata: Metadata = { title: 'Jeffrey Gomez portfolio home (previous)', robots: { index: false } };

const SAME_CLIENT_MODULES_AS_HOME = false;

export default function Page() {
  return (
    <>
      {SAME_CLIENT_MODULES_AS_HOME ? <GlobeBoot /> : null}
      <MainPage recruiter={false} />
    </>
  );
}
