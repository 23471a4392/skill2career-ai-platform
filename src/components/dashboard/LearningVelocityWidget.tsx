import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Trophy, Download, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { useProfile } from '../../context/UserProfileContext';
import { LearningVelocityEngine } from '../../engines/learningVelocityEngine';
import { AchievementsService } from '../../services/achievementsService';
import { ReportExportService } from '../../services/reportExportService';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

const velocityEngine = new LearningVelocityEngine();
const achievementsService = new AchievementsService();
const exportService = new ReportExportService();

export const LearningVelocityWidget: React.FC = () => {
  const { profile, careerMatches, currentSkillGap, jobReadiness } = useProfile();

  const velocity = useMemo(
    () => velocityEngine.estimateVelocity(profile, 12, profile.targetCareerId),
    [profile]
  );

  const achievements = useMemo(() => achievementsService.evaluateProfile(profile), [profile]);
  const targetMatch = careerMatches.find(m => m.careerId === (profile.targetCareerId || careerMatches[0]?.careerId)) || careerMatches[0];

  const triggerDownload = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleExportMarkdown = () => {
    if (!targetMatch) return;
    const md = exportService.generateMarkdownReport({
      profile,
      targetCareer: targetMatch,
      skillGap: currentSkillGap,
      readiness: jobReadiness,
    });
    triggerDownload(`skill2career-dossier-${targetMatch.careerId}.md`, md, 'text/markdown;charset=utf-8');
  };

  const handleExportCsv = () => {
    const csv = exportService.generateSkillGapCsv(currentSkillGap);
    triggerDownload(`skill2career-skill-gap.csv`, csv, 'text/csv;charset=utf-8');
  };

  return (
    <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-4 space-y-1.5">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            Velocity & ETA Forecast
          </span>
        </div>
        <h3 className="text-lg font-black text-slate-900 dark:text-white">
          ~{velocity.estimatedWeeksToJobReady} Weeks to Job Ready
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Target date <strong>{velocity.estimatedCompletionDate}</strong> at {velocity.weeklyHoursCommitted} hrs/week ({velocity.streakMultiplier}x streak boost).
        </p>
        <Link to="/career-analytics" className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline pt-1">
          Adjust pace & inspect career risk <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="lg:col-span-4 p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Level {achievements.currentLevel} • {achievements.rankTitle}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {achievements.unlockedCount}/{achievements.totalBadges} badges • {achievements.totalXp} XP
          </p>
        </div>
        <Link to="/achievements">
          <Badge variant="amber" size="sm">View XP →</Badge>
        </Link>
      </div>

      <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleExportMarkdown}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Export Dossier (.md)
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleExportCsv}
          leftIcon={<FileSpreadsheet className="w-4 h-4" />}
        >
          Skill Gap (.csv)
        </Button>
      </div>
    </div>
  );
};
