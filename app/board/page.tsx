import type { Metadata } from 'next';
import BoardPage from '@/components/pages/BoardPage';

export const metadata: Metadata = { title: "Board view of the portfolio" };

export default function Page() {
  return <BoardPage />;
}
