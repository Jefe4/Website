import type { Metadata } from 'next';
import StoryPage from '@/components/pages/StoryPage';

export const metadata: Metadata = { title: "The bigger picture" };

export default function Page() {
  return <StoryPage />;
}
