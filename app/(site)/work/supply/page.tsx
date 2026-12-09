import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Supply project page" };

export default function Page() {
  return <ProjectFieldPage name="Supply" afterHero={<RefreshSections slug="supply" part="top" label="Supply in numbers" />} beforeNotes={<RefreshSections slug="supply" part="bottom" />} />;
}
