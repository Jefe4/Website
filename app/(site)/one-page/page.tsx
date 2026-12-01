import type { Metadata } from 'next';
import OnePagePage from '@/components/pages/OnePagePage';

export const metadata: Metadata = { title: "One-page summary for print" };

export default function Page() {
  return <div className="onepage-screen" role="region" aria-label="One-page summary"><script dangerouslySetInnerHTML={{ __html: FIT }} /><OnePagePage /></div>;
}

const FIT = `(function(){var d=document.documentElement;function f(){d.style.setProperty('--onepage-fit',String(Math.min(1,d.clientWidth/816)))}f();addEventListener('resize',f)})()`;
