import type { Metadata } from 'next';
import ProjectFieldPage from '@/components/pages/ProjectFieldPage';
import RefreshSections from '@/components/pages/RefreshSections';

export const metadata: Metadata = { title: "Dog Watchdog project page" };

export default function Page() {
  return <ProjectFieldPage name="Dog Watchdog" afterHero={<RefreshSections slug="dog-watchdog" part="top" label="Dog Watchdog in numbers" />} beforeNotes={<RefreshSections slug="dog-watchdog" part="bottom" />} />;
}
