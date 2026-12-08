import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';
import { GamecastAfterHero, GamecastPictures } from '@/components/pages/GamecastSections';

export const metadata: Metadata = { title: "Gamecast project page" };

export default function Page() {
  return (
    <ProjectFieldPage
      name="Gamecast"
      afterHero={<><GamecastAfterHero /><RefreshSections slug="gamecast" part="top" /></>}
      beforeNotes={<><GamecastPictures /><RefreshSections slug="gamecast" part="bottom" /></>}
    />
  );
}
