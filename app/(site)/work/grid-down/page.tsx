import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Grid Down project page" };

export default function Page() {
  return <ProjectFieldPage name="Grid Down" afterHero={<RefreshSections slug="grid-down" part="top" label="Grid Down in numbers" />} beforeNotes={<RefreshSections slug="grid-down" part="bottom" />} />;
}
