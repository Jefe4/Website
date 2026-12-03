import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import { RadarFlow, RadarMore } from '@/components/pages/RadarSections';

export const metadata: Metadata = { title: "Radar project page" };

export default function Page() {
  return <ProjectFieldPage name="Radar" afterHero={<RadarFlow />} beforeNotes={<RadarMore />} />;
}
