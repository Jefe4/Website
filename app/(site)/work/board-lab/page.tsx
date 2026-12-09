import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Board Lab project page" };

export default function Page() {
  return <ProjectFieldPage name="Board Lab" afterHero={<RefreshSections slug="board-lab" part="top" label="Board Lab in numbers" />} beforeNotes={<RefreshSections slug="board-lab" part="bottom" />} />;
}
