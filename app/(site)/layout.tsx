import type { Metadata, Viewport } from 'next';
import RootShell from '@/components/RootShell';
import SearchBox from '@/components/search/SearchBox';
import ChatLauncher from '@/components/chat/ChatLauncher';
import Polish from '@/components/Polish';
import '../globals.css';

export const metadata: Metadata = {
  title: { default: 'Jeffrey Gomez portfolio home', template: '%s' },
  description: 'Jeffrey Gomez: software you can step inside. Interactive software, security tools and hardware.',
  metadataBase: new URL('https://mynameisjeff.info'),
  openGraph: {
    title: 'Jeffrey Gomez portfolio home',
    description: 'Jeffrey Gomez: software you can step inside. Interactive software, security tools and hardware.',
    url: 'https://mynameisjeff.info/',
    siteName: 'Jeffrey Gomez',
    type: 'website',
    images: [{ url: '/assets/og-preview.jpg', width: 1200, height: 630, alt: 'Novum, a desk for working with AI models on Jeffrey Gomez Mac' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jeffrey Gomez portfolio home',
    description: 'Jeffrey Gomez: software you can step inside. Interactive software, security tools and hardware.',
    images: ['/assets/og-preview.jpg'],
  },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}<SearchBox /><ChatLauncher /><Polish /></RootShell>;
}
