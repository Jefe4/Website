import type { Metadata } from 'next';
import CaseMissionControlPage from '@/components/pages/CaseMissionControlPage';

export const metadata: Metadata = { title: "Mission Control case study" };

export default function Page() {
  return <CaseMissionControlPage />;
}
