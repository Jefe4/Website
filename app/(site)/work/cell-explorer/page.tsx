import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';
import CellTry from '@/components/pages/CellTry';

export const metadata: Metadata = { title: "Cell Explorer project page" };

export default function Page() {
  return <ProjectFieldPage name="Cell Explorer" afterHero={<><CellTry /><RefreshSections slug="cell-explorer" part="top" label="Cell Explorer in numbers" /></>} beforeNotes={<RefreshSections slug="cell-explorer" part="bottom" />} />;
}
