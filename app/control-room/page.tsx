import type { Metadata } from 'next';
import ControlRoomPage from '@/components/pages/ControlRoomPage';

export const metadata: Metadata = { title: "Control room view of the portfolio" };

export default function Page() {
  return <ControlRoomPage />;
}
