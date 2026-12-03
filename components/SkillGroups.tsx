import { SKILL_GROUPS, isFilterableSkill, skillHref } from '@/lib/portfolio';

// The six skill groups from data/portfolio-data.json. Each skill is a link to the /projects skill filter
// (a skill no project card lists, such as a spoken language, stays plain text), with a "Shown in" line.
export default function SkillGroups({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'pf-skillgroups pf-skillgroups-compact' : 'pf-skillgroups'}>
      {SKILL_GROUPS.map((g) => (
        <div key={g.group} className="pf-sg">
          <p className="pf-sg-h">{g.group}</p>
          <div className="pf-chips">
            {g.items.map((s) =>
              isFilterableSkill(s) ? (
                <a key={s} className="pf-skill" href={skillHref(s)}>{s}<span className="pf-sr">{' projects'}</span></a>
              ) : (
                <span key={s} className="pf-skill pf-skill-plain">{s}</span>
              ),
            )}
          </div>
          {g.proof.length ? <p className="pf-sg-in">{`Shown in ${g.proof.join(', ')}`}</p> : null}
        </div>
      ))}
    </div>
  );
}
