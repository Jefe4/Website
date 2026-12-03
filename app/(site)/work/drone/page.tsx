import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import { DroneAfterHero, DroneSimulator } from '@/components/pages/DroneSections';

export const metadata: Metadata = { title: "Drone project page" };

export default function Page() {
  return <ProjectFieldPage name="Drone" afterHero={<DroneAfterHero />} beforeNotes={<DroneSimulator />} />;
}
