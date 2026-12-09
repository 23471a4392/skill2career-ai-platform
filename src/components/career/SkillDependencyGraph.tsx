import React, { useState, useMemo } from 'react';
import { GitBranch, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { SkillGraphEngine } from '../../engines/skillGraphEngine';
import { CareerRequirement, UserSkill } from '../../types';
import { Badge } from '../common/Badge';

const skillGraph = new SkillGraphEngine();

interface SkillDependencyGraphProps {
  requiredSkills: CareerRequirement[];
  userSkills: UserSkill[];
}

export const SkillDependencyGraph: React.FC<SkillDependencyGraphProps> = ({
  requiredSkills,
  userSkills,
}) => {
  const [selectedSkill, setSelectedSkill] = useState<string>(
    requiredSkills[0]?.skillName || 'SQL'
  );

  const pathPlan = useMemo(
    () => skillGraph.getLearningPathForSkill(selectedSkill, userSkills),
    [selectedSkill, userSkills]
  );

  return (
    <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <GitBranch className="w-4 h-4" />
            <span>Prerequisite Dependency DAG</span>
          </div>
          <h3 className="text-lg font-bold text-slate-100 mt-0.5">
            Recommended Skill Acquisition Chain
          </h3>
        </div>

        <Badge variant="amber" size="sm">
          <Clock className="w-3.5 h-3.5 mr-1" /> {pathPlan.totalRemainingHours}h remaining
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {requiredSkills.slice(0, 6).map(req => (
          <button
            key={req.skillName}
            type="button"
            onClick={() => setSelectedSkill(req.skillName)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              selectedSkill === req.skillName
                ? 'bg-purple-600 text-white border-purple-500'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-purple-400'
            }`}
          >
            {req.skillName}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2">
        {pathPlan.orderedSteps.map((step, idx) => (
          <React.Fragment key={step.skill}>
            <div
              className={`px-3.5 py-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                step.alreadyMastered
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 border-slate-700 text-slate-200'
              }`}
            >
              {step.alreadyMastered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              <div>
                <p className="font-bold">{step.skill}</p>
                <p className="text-[10px] text-slate-400">
                  {step.domain} • {step.alreadyMastered ? 'Mastered' : `${step.estimatedHours}h`}
                </p>
              </div>
            </div>
            {idx < pathPlan.orderedSteps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
