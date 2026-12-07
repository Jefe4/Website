import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import { HealthAfterHero, HealthPictures } from '@/components/pages/HealthSections';

export const metadata: Metadata = { title: "Health project page" };

export default function Page() {
  return <ProjectFieldPage name="Health" afterHero={<HealthAfterHero />} beforeNotes={<HealthPictures />} />;
}
