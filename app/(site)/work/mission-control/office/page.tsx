import type { Metadata } from 'next';
import CaseMissionControlOfficePage from '@/components/pages/CaseMissionControlOfficePage';

export const metadata: Metadata = { title: "Mission Control office design history" };

export default function Page() {
  return <CaseMissionControlOfficePage />;
}
