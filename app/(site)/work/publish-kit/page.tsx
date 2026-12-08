import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Publish Kit project page" };

export default function Page() {
  return <ProjectFieldPage name="Publish Kit" afterHero={<RefreshSections slug="publish-kit" part="top" label="Publish Kit in numbers" />} beforeNotes={<RefreshSections slug="publish-kit" part="bottom" />} />;
}
