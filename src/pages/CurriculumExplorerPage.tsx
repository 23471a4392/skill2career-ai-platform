import React, { useState, useMemo } from 'react';
import { BookOpenCheck, Search, Code2, Clock } from 'lucide-react';
import { ALL_CURRICULUM_TRACKS, searchCurriculumTopics } from '../data/curriculum/curriculumRegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Pagination } from '../components/common/Pagination';
import { CopyButton } from '../components/common/CopyButton';
import { Badge } from '../components/common/Badge';

export const CurriculumExplorerPage: React.FC = () => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(ALL_CURRICULUM_TRACKS[0].trackId);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const weeksPerPage = 4;

  const activeTrack =
    ALL_CURRICULUM_TRACKS.find(t => t.trackId === selectedTrackId) || ALL_CURRICULUM_TRACKS[0];

  const topicMatches = useMemo(() => {
    if (searchQuery.trim().length < 2) return [];
    return searchCurriculumTopics(searchQuery.trim()).slice(0, 12);
  }, [searchQuery]);

  const paginatedWeeks = activeTrack.weeks.slice(
    (currentPage - 1) * weeksPerPage,
    currentPage * weeksPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Learning' }, { label: '24-Week Curriculum Blueprints' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              <BookOpenCheck className="w-4 h-4" />
              <span>15 Production Tracks</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Deep-Dive Curriculum Explorer
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Inspect week-by-week architectural blueprints, TypeScript reference snippets, and learning outcomes across 15 domains.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search topics across all 15 tracks..."
              aria-label="Search curriculum topics"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-300 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_CURRICULUM_TRACKS.map(track => (
            <button
              key={track.trackId}
              type="button"
              onClick={() => {
                setSelectedTrackId(track.trackId);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                track.trackId === activeTrack.trackId
                  ? 'bg-purple-600 text-white border-purple-500'
                  : 'dark:bg-slate-950 bg-slate-50 text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200 hover:border-purple-400'
              }`}
            >
              {track.title.split('&')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {topicMatches.length > 0 && (
        <div className="p-5 rounded-2xl dark:bg-slate-900 bg-white border dark:border-purple-500/30 border-purple-200 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            Topic Search Matches ({topicMatches.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {topicMatches.map((m, idx) => (
              <div key={idx} className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200">
                <p className="text-[10px] font-bold text-purple-500">
                  {m.trackTitle.split('&')[0]} • Week {m.weekNumber} Day {m.dayNumber}
                </p>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-1">{m.topic}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b dark:border-slate-800 border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">{activeTrack.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{activeTrack.description}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="purple">{activeTrack.estimatedWeeks} Weeks</Badge>
            <Badge variant="emerald">Demand {activeTrack.marketDemandScore}/100</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {paginatedWeeks.map(week => {
            const firstDay = week.days[0];
            return (
              <div
                key={week.weekNumber}
                className="p-5 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="amber" size="sm">Week {week.weekNumber}</Badge>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {week.days.reduce((s, d) => s + d.estimatedHours, 0)} hrs
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{week.theme}</h3>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                  {week.learningOutcomes.slice(0, 3).map((out, i) => (
                    <li key={i}>{out}</li>
                  ))}
                </ul>

                {firstDay && (
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5 text-purple-500" /> Day 1 Reference Implementation
                      </span>
                      <CopyButton text={firstDay.codeSnippet} label="Copy Code" />
                    </div>
                    <pre className="p-3 rounded-xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 text-[10px] text-slate-700 dark:text-slate-300 overflow-x-auto max-h-36">
                      {firstDay.codeSnippet.split('\n').slice(0, 10).join('\n')}
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={activeTrack.weeks.length}
          pageSize={weeksPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};
