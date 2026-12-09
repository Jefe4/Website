import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Anchor project page" };

export default function Page() {
  return <ProjectFieldPage name="Anchor" afterHero={<RefreshSections slug="anchor" part="top" label="Anchor in numbers" />} beforeNotes={<RefreshSections slug="anchor" part="bottom" />} />;
}
