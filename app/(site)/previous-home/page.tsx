import type { Metadata } from 'next';
import MainPage from '@/components/pages/MainPage';

// The home page as it was before the globe experience (live 13 Dec 2026, r3), Standard and Liquid, kept reachable.
export const metadata: Metadata = { title: 'Jeffrey Gomez portfolio home (previous)', robots: { index: false } };

export default function Page() {
  return <MainPage />;
}
