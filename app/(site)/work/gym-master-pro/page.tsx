import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Gym Master Pro project page" };

export default function Page() {
  return <ProjectFieldPage name="Gym Master Pro" afterHero={<RefreshSections slug="gym-master-pro" part="top" label="Gym Master Pro in numbers" />} beforeNotes={<RefreshSections slug="gym-master-pro" part="bottom" />} />;
}
