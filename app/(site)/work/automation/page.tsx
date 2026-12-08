import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Automation project page" };

export default function Page() {
  return <ProjectFieldPage name="Automation" afterHero={<RefreshSections slug="automation" part="top" label="Automation in numbers" />} beforeNotes={<RefreshSections slug="automation" part="bottom" />} />;
}
