import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Human OS project page" };

export default function Page() {
  return <ProjectFieldPage name="Human OS" afterHero={<RefreshSections slug="human-os" part="top" label="Human OS in numbers" />} beforeNotes={<RefreshSections slug="human-os" part="bottom" />} />;
}
