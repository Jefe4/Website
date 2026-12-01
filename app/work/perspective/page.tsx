import type { Metadata } from 'next';
import CasePerspectivePage from '@/components/pages/CasePerspectivePage';

export const metadata: Metadata = { title: "Perspective case study" };

export default function Page() {
  return <CasePerspectivePage />;
}
