import { DASH_COPY as C } from '@/lib/skills';
import SkillsDashboardLoader from './SkillsDashboardLoader';

// Experience skills dashboard (17 Dec 2026), under the job list. The page ships only a reserved slot; the dashboard itself
// (SkillsDashboardView.tsx) and its behaviour are loaded after the page has loaded, to keep the first load light.
// Without JavaScript the slot shows a plain link to the projects page instead.
export default function SkillsDashboard() {
  return (
    <div className="sd-mount">
      <SkillsDashboardLoader />
      <noscript>
        <p className="sd-noscript">
          <a href="/projects/">{C.seeAll + ' →'}</a>
        </p>
      </noscript>
    </div>
  );
}
