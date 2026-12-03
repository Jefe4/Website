import type { Metadata } from 'next';
import EsPage from '@/components/pages/EsPage';

export const metadata: Metadata = {
  title: "Inicio en español",
  description: "Jeffrey Gomez construye sistemas de IA que se pueden comprobar. Proyectos, estado de cada uno y cómo contactar.",
};

export default function Page() {
  return <EsPage />;
}
