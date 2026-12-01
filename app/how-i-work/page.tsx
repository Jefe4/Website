import type { Metadata } from 'next';
import HowIWorkPage from '@/components/pages/HowIWorkPage';

export const metadata: Metadata = { title: "How I work with AI" };

export default function Page() {
  return <HowIWorkPage />;
}
