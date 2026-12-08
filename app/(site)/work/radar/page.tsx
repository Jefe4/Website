import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';
import { RadarFlow, RadarMore } from '@/components/pages/RadarSections';

export const metadata: Metadata = { title: "Radar project page" };

export default function Page() {
  return (
    <ProjectFieldPage
      name="Radar"
      afterHero={<><RefreshSections slug="radar" part="top" label="Radar in numbers" /><RadarFlow /></>}
      beforeNotes={<><RadarMore /><RefreshSections slug="radar" part="bottom" /></>}
    />
  );
}
