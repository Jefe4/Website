import type { Metadata } from 'next';
import OnePagePage from '@/components/pages/OnePagePage';

export const metadata: Metadata = { title: "One-page summary for print" };

export default function Page() {
  return <div className="onepage-screen" tabIndex={0} role="region" aria-label="One-page summary"><OnePagePage /></div>;
}
