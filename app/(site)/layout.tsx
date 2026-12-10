import type { Metadata, Viewport } from 'next';
import RootShell from '@/components/RootShell';
import SearchBox from '@/components/search/SearchBox';
import ChatLauncher from '@/components/chat/ChatLauncher';
import Polish from '@/components/Polish';
import '../globals.css';

export const metadata: Metadata = {
  title: { default: 'Jeffrey Gomez portfolio home', template: '%s' },
  description: 'Jeffrey Gomez: software you can step inside. Interactive software, security tools and hardware.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}<SearchBox /><ChatLauncher /><Polish /></RootShell>;
}
