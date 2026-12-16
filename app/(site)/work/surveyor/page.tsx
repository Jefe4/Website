import type { Metadata } from 'next';
import CaseSurveyorPage from '@/components/pages/CaseSurveyorPage';

export const metadata: Metadata = { title: "Surveyor project page" };

export default function Page() {
  return <CaseSurveyorPage />;
}
