import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import { GamecastAfterHero, GamecastPictures } from '@/components/pages/GamecastSections';

export const metadata: Metadata = { title: "Gamecast project page" };

export default function Page() {
  return <ProjectFieldPage name="Gamecast" afterHero={<GamecastAfterHero />} beforeNotes={<GamecastPictures />} />;
}
