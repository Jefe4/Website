import type { Metadata } from 'next';
import ProjectsPage from '@/components/pages/ProjectsPage';

export const metadata: Metadata = { title: "All projects" };

export default function Page() {
  return <ProjectsPage />;
}
