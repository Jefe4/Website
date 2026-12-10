import type { Metadata } from 'next';
import EsPage from '@/components/pages/EsPage';

export const metadata: Metadata = {
  title: "Inicio en español",
  description: "Jeffrey Gomez: software en el que puedes entrar. Software interactivo, herramientas de seguridad y hardware. Proyectos, estado de cada uno y cómo contactar.",
};

export default function Page() {
  return <EsPage />;
}
