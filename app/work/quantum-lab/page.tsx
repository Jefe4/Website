import type { Metadata } from 'next';
import CaseQuantumPage from '@/components/pages/CaseQuantumPage';

export const metadata: Metadata = { title: "Quantum lab case study" };

export default function Page() {
  return <CaseQuantumPage />;
}
