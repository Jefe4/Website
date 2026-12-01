import type { Metadata } from 'next';
import MainPage from '@/components/pages/MainPage';

export const metadata: Metadata = { title: "Jeffrey Gomez portfolio home" };

export default function Page() {
  return <MainPage />;
}
