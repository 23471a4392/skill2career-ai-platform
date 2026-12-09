import React, { useState, useMemo } from 'react';
import { FileCheck2, Sparkles, CheckCircle2, AlertTriangle, FileText, Eraser } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { CAREERS } from '../data/careers';
import { ResumeAtsEngine } from '../engines/resumeAtsEngine';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CircularProgress } from '../components/common/CircularProgress';
import { HorizontalBarList } from '../components/common/MiniCharts';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const atsEngine = new ResumeAtsEngine();

export const ResumeAnalyzerPage: React.FC = () => {
  const { profile } = useProfile();
  const [selectedCareerId, setSelectedCareerId] = useState<string>(profile.targetCareerId || CAREERS[0].id);
  const [resumeText, setResumeText] = useState<string>('');

  const report = useMemo(
    () => atsEngine.analyzeResume(resumeText, selectedCareerId),
    [resumeText, selectedCareerId]
  );

  const handleLoadFromProfile = () => {
    const skillList = profile.skills.map(s => `${s.name} (${s.proficiency})`).join(', ');
    const target = CAREERS.find(c => c.id === selectedCareerId) || CAREERS[0];
    const generated = [
      `${profile.fullName.toUpperCase()}`,
      `${profile.highestQualification} — ${profile.degreeName || 'Technology & Analytics'} (${profile.graduationYear})`,
      '',
      'SUMMARY',
      `Motivated ${profile.experienceLevel} targeting ${target.title} roles. Passionate about ${profile.interests.slice(0, 3).join(', ') || 'data-driven engineering'}.`,
      '',
      'SKILLS',
      skillList || 'SQL, Python, Communication Skills, Problem Solving',
      '',
      'EXPERIENCE & PROJECTS',
      `- Built automated ${target.title} analytical workflows improving team efficiency by 35%.`,
      `- Implemented modular pipelines and delivered data-backed insights across 25k+ records.`,
      `- Collaborated with stakeholders to optimize reporting latency by 40%.`,
      '',
      'EDUCATION',
      `${profile.degreeName || profile.highestQualification}, Class of ${profile.graduationYear}`,
    ].join('\n');
    setResumeText(generated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Practice' }, { label: 'ATS Resume Analyzer' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <FileCheck2 className="w-4 h-4" />
            <span>ATS Intelligence Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            ATS Resume Compatibility Analyzer
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Benchmark your resume against target role keywords, action verbs, quantified metrics, and section structure before applying.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLoadFromProfile}
            leftIcon={<Sparkles className="w-4 h-4 text-amber-400" />}
          >
            Draft From My Profile
          </Button>
          {resumeText && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setResumeText('')}
              leftIcon={<Eraser className="w-4 h-4" />}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input Editor */}
        <div className="lg:col-span-7 p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label htmlFor="ats-career-select" className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Target Career Benchmark
            </label>
            <select
              id="ats-career-select"
              value={selectedCareerId}
              onChange={e => setSelectedCareerId(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-semibold dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300 text-slate-900 dark:text-slate-100"
            >
              {CAREERS.map(c => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.category})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ats-resume-textarea" className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-purple-500" />
                Paste Resume Text
              </label>
              <span className="text-slate-500 dark:text-slate-400">{report.wordCount} words</span>
            </div>
            <textarea
              id="ats-resume-textarea"
              rows={15}
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder="Paste your resume sections (Summary, Skills, Experience, Projects, Education) to see real-time ATS feedback..."
              className="w-full p-4 rounded-2xl text-xs leading-relaxed dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-300 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Right: Real-Time ATS Diagnostics */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">ATS Match Score</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Weighted role keyword & structure score</p>
              </div>
              <Badge variant={report.overallScore >= 75 ? 'emerald' : report.overallScore >= 45 ? 'amber' : 'rose'}>
                {report.overallScore >= 75 ? 'Strong Fit' : report.overallScore >= 45 ? 'Needs Tuning' : 'Low Match'}
              </Badge>
            </div>

            <div className="flex justify-center">
              <CircularProgress
                value={report.overallScore}
                size={148}
                strokeWidth={12}
                label="ATS SCORE"
                color={report.overallScore >= 75 ? 'emerald' : report.overallScore >= 45 ? 'amber' : 'purple'}
              />
            </div>

            <HorizontalBarList
              items={[
                { label: 'Role Keyword Match (45%)', value: report.keywordMatchScore },
                { label: 'Action Verbs Usage (20%)', value: report.actionVerbScore },
                { label: 'Quantified Impact (20%)', value: report.quantifiedImpactScore },
                { label: 'Section Completeness (15%)', value: report.structureScore },
              ]}
            />
          </div>

          <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Keyword Gap Breakdown</h3>

            {report.matchedKeywords.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Detected Role Skills ({report.matchedKeywords.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {report.matchedKeywords.map(k => (
                    <Badge key={k} variant="emerald" size="sm">{k}</Badge>
                  ))}
                </div>
              </div>
            )}

            {report.missingEssentialKeywords.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-rose-500 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Missing Essential Keywords ({report.missingEssentialKeywords.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {report.missingEssentialKeywords.map(k => (
                    <Badge key={k} variant="rose" size="sm">{k}</Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 border-t dark:border-slate-800 border-slate-200 space-y-2">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Actionable Next Steps</p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                {report.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
