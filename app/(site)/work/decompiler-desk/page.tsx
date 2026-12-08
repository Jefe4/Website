import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Decompiler Desk project page" };

export default function Page() {
  return <ProjectFieldPage name="Decompiler Desk" afterHero={<RefreshSections slug="decompiler-desk" part="top" label="Decompiler Desk in numbers" />} beforeNotes={<RefreshSections slug="decompiler-desk" part="bottom" />} />;
}
