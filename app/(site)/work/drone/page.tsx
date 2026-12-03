import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';

export const metadata: Metadata = { title: "Drone project page" };

export default function Page() {
  return <ProjectFieldPage name="Drone" />;
}
