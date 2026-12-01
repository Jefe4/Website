import type { Metadata, Viewport } from 'next';
import RootShell from '@/components/RootShell';
import '../globals.css';

export const metadata: Metadata = { title: 'Inicio en español' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Separate root layout so the Spanish page is served with <html lang="es">.
export default function EsLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
