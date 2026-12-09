import React, { useMemo, useState } from 'react';
import { Trophy, Lock, Unlock, Zap } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { AchievementsService } from '../services/achievementsService';
import { AnalyticsIntelligenceService } from '../services/analyticsIntelligenceService';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProgressBar } from '../components/common/ProgressBar';
import { HorizontalBarList } from '../components/common/MiniCharts';
import { Badge } from '../components/common/Badge';

const achievementsService = new AchievementsService();
const analyticsService = new AnalyticsIntelligenceService();

export const AchievementsPage: React.FC = () => {
  const { profile } = useProfile();
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const summary = useMemo(() => achievementsService.evaluateProfile(profile), [profile]);
  const analytics = useMemo(() => analyticsService.summarizeUserAnalytics(profile), [profile]);

  const visibleBadges = summary.badges.filter(b => {
    if (filter === 'unlocked') return b.unlocked;
    if (filter === 'locked') return !b.unlocked;
    return true;
  });

  const levelPct = Math.round(((summary.totalXp % 300) / 300) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Achievements & XP' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500">
            <Trophy className="w-4 h-4" />
            <span>Learning Milestones & Rank</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Level {summary.currentLevel}: {summary.rankTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Unlocked {summary.unlockedCount} of {summary.totalBadges} platform achievements • Cohort Readiness Percentile: Top {100 - analytics.readinessPercentile}%
          </p>
          <div className="pt-2 space-y-1 max-w-md">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-purple-600 dark:text-purple-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> {summary.totalXp} XP Earned
              </span>
              <span className="text-slate-500 dark:text-slate-400">Next Level: {summary.nextLevelXp} XP</span>
            </div>
            <ProgressBar value={levelPct} size="md" color="amber" />
          </div>
        </div>

        <div className="lg:col-span-5 p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3">
            Domain Mastery Breakdown
          </h2>
          <HorizontalBarList
            items={analytics.domainBreakdown.map(d => ({
              label: d.domain,
              value: d.averageProficiencyPct,
              hint: `${d.averageProficiencyPct}% (${d.skillCount})`,
            }))}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {(['all', 'unlocked', 'locked'] as const).map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize border transition ${
              filter === tab
                ? 'bg-purple-600 text-white border-purple-500'
                : 'dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleBadges.map(badge => (
          <div
            key={badge.id}
            className={`p-5 rounded-2xl border transition space-y-3 ${
              badge.unlocked
                ? 'dark:bg-slate-900 bg-white dark:border-amber-500/40 border-amber-300 shadow-md'
                : 'dark:bg-slate-950/60 bg-slate-50 dark:border-slate-800 border-slate-200 opacity-85'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className={`p-2.5 rounded-xl ${badge.unlocked ? 'bg-amber-500/15 text-amber-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                {badge.unlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              </div>
              <Badge variant={badge.unlocked ? 'emerald' : 'slate'} size="sm">
                +{badge.xpReward} XP
              </Badge>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{badge.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{badge.description}</p>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                <span>{badge.category}</span>
                <span>{badge.progressCurrent} / {badge.progressTarget}</span>
              </div>
              <ProgressBar
                value={(badge.progressCurrent / badge.progressTarget) * 100}
                size="sm"
                color={badge.unlocked ? 'emerald' : 'purple'}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
