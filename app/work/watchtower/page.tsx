import type { Metadata } from 'next';
import CaseWatchtowerPage from '@/components/pages/CaseWatchtowerPage';

export const metadata: Metadata = { title: "Watchtower case study" };

export default function Page() {
  return <CaseWatchtowerPage />;
}
