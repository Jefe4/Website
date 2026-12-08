import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Iron Brief project page" };

export default function Page() {
  return <ProjectFieldPage name="Iron Brief" afterHero={<RefreshSections slug="iron-brief" part="top" label="Iron Brief in numbers" />} beforeNotes={<RefreshSections slug="iron-brief" part="bottom" />} />;
}
