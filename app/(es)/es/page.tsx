import type { Metadata } from 'next';
import EsPage from '@/components/pages/EsPage';

export const metadata: Metadata = { title: "Inicio en español" };

export default function Page() {
  return <EsPage />;
}
