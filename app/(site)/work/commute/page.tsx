import type { Metadata } from 'next';
import CaseCommutePage from '@/components/pages/CaseCommutePage';

export const metadata: Metadata = { title: "Commute case study" };

export default function Page() {
  return <CaseCommutePage />;
}
