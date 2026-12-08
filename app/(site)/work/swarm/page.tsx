import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Swarm project page" };

export default function Page() {
  return <ProjectFieldPage name="Swarm" afterHero={<RefreshSections slug="swarm" part="top" label="Swarm in numbers" />} beforeNotes={<RefreshSections slug="swarm" part="bottom" />} />;
}
