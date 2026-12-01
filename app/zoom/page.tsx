import type { Metadata } from 'next';
import ZoomPage from '@/components/pages/ZoomPage';

export const metadata: Metadata = { title: "Zoom view of the portfolio" };

export default function Page() {
  return <ZoomPage />;
}
