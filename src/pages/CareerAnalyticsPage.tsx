import React, { useState, useMemo } from 'react';
import { ShieldAlert, TrendingUp, Route, Gauge, CheckCircle2 } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { CAREERS } from '../data/careers';
import { CareerRiskAnalyzerEngine } from '../engines/careerRiskAnalyzerEngine';
import { CareerPathOptimizer } from '../engines/careerPathOptimizer';
import { LearningVelocityEngine } from '../engines/learningVelocityEngine';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Sparkline } from '../components/common/MiniCharts';
import { Badge } from '../components/common/Badge';

const riskEngine = new CareerRiskAnalyzerEngine();
const pathOptimizer = new CareerPathOptimizer();
const velocityEngine = new LearningVelocityEngine();

export const CareerAnalyticsPage: React.FC = () => {
  const { profile } = useProfile();
  const [careerId, setCareerId] = useState<string>(profile.targetCareerId || CAREERS[0].id);
  const [weeklyHours, setWeeklyHours] = useState<number>(14);

  const riskReport = useMemo(() => riskEngine.analyzeRisk(profile, careerId), [profile, careerId]);
  const trajectory = useMemo(() => pathOptimizer.optimizeTrajectory(profile, careerId), [profile, careerId]);
  const velocity = useMemo(
    () => velocityEngine.estimateVelocity(profile, weeklyHours, careerId),
    [profile, weeklyHours, careerId]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Careers', to: '/careers' }, { label: 'Career Risk & Velocity' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <Gauge className="w-4 h-4" />
            <span>Predictive Career Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Automation Resilience, Trajectory & Readiness ETA
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Analyze long-term skill half-life, optimal stepping-stone career hops, and forecasted readiness weeks.
          </p>
        </div>

        <select
          aria-label="Target career for analytics"
          value={careerId}
          onChange={e => setCareerId(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs font-semibold dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300"
        >
          {CAREERS.map(c => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Automation Risk Card */}
        <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-purple-500" /> Resilience Profile
            </h2>
            <Badge variant={riskReport.overallRiskLevel === 'Low Risk' ? 'emerald' : 'amber'} size="sm">
              {riskReport.overallRiskLevel}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">AI Resilience</p>
              <p className="text-2xl font-black text-emerald-500 mt-1">{riskReport.automationResilienceScore}%</p>
            </div>
            <div className="p-3 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Skill Half-Life</p>
              <p className="text-2xl font-black text-purple-500 mt-1">{riskReport.estimatedSkillHalfLifeYears}y</p>
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {riskReport.mitigationActions.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Trajectory Card */}
        <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Route className="w-4 h-4 text-amber-500" /> Optimized Career Hops
            </h2>
            <Badge variant="purple" size="sm">ROI Score {trajectory.roiEfficiencyScore}</Badge>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Total estimated transition horizon: <strong>{trajectory.totalTransitionMonths} months</strong>
          </p>

          <div className="space-y-3">
            {trajectory.hops.map(hop => (
              <div
                key={hop.stepOrder}
                className="p-3.5 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Step {hop.stepOrder}: {hop.roleTitle}
                  </span>
                  <Badge variant="amber" size="sm">{hop.estimatedMonths} mo</Badge>
                </div>
                {hop.requiredBridgeSkills.length > 0 && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Focus: {hop.requiredBridgeSkills.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Learning Velocity ETA */}
        <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" /> Readiness ETA
            </h2>
            <Badge variant={velocity.burnoutRisk === 'High' ? 'rose' : 'emerald'} size="sm">
              {velocity.burnoutRisk} Fatigue Risk
            </Badge>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <label htmlFor="vel-hrs" className="font-bold text-slate-700 dark:text-slate-300">Study Hours / Week</label>
              <span className="font-black text-purple-500">{weeklyHours} hrs</span>
            </div>
            <input
              id="vel-hrs"
              type="range"
              min={4}
              max={45}
              value={weeklyHours}
              onChange={e => setWeeklyHours(Number(e.target.value))}
              className="w-full accent-purple-600"
            />
          </div>

          <div className="p-3.5 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Target Job-Ready ETA: <strong className="text-slate-900 dark:text-white">{velocity.estimatedWeeksToJobReady} weeks</strong> ({velocity.estimatedCompletionDate})
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{velocity.paceAdvice}</p>
          </div>

          <Sparkline
            values={velocity.forecastCurve.map(p => p.projectedReadiness)}
            label="Projected Readiness Growth Curve"
            strokeColor="#9333ea"
          />
        </div>
      </div>
    </div>
  );
};
