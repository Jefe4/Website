import type { Metadata } from 'next';
import CaseNovumPage from '@/components/pages/CaseNovumPage';

export const metadata: Metadata = { title: "Novum case study" };

export default function Page() {
  return <CaseNovumPage />;
}
