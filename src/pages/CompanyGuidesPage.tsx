import React, { useState, useMemo } from 'react';
import { Building2, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { CompanyPlacementService } from '../services/companyPlacementService';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Accordion } from '../components/common/Accordion';
import { Pagination } from '../components/common/Pagination';
import { Badge } from '../components/common/Badge';

const placementService = new CompanyPlacementService();
const CITY_FILTERS = ['All', 'Bengaluru', 'Hyderabad', 'Pune', 'Remote'];

export const CompanyGuidesPage: React.FC = () => {
  const { profile } = useProfile();
  const categories = useMemo(() => placementService.getCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [page, setPage] = useState<number>(1);
  const pageSize = 4;

  const matches = useMemo(
    () => placementService.findMatchingCompanies(profile, selectedCategory, selectedCity),
    [profile, selectedCategory, selectedCity]
  );

  const visibleMatches = matches.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Practice' }, { label: 'Company Hiring Playbooks' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <Building2 className="w-4 h-4" />
            <span>Placement Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Company Interview Playbooks & Fit Matcher
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Explore hiring rounds, evaluation rubrics, and your personalized readiness fit across 50+ enterprise hiring profiles.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                selectedCategory === 'all'
                  ? 'bg-purple-600 text-white border-purple-500'
                  : 'dark:bg-slate-950 bg-slate-50 text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200'
              }`}
            >
              All Tiers
            </button>
            {categories.map(cat => (
              <button
                key={cat.category}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.category);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  selectedCategory === cat.category
                    ? 'bg-purple-600 text-white border-purple-500'
                    : 'dark:bg-slate-950 bg-slate-50 text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200'
                }`}
              >
                {cat.title.split(' ')[0]} ({cat.count})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            <select
              aria-label="Filter by hiring location"
              value={selectedCity}
              onChange={e => {
                setSelectedCity(e.target.value);
                setPage(1);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300"
            >
              {CITY_FILTERS.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {visibleMatches.map(item => (
          <div
            key={item.company.companyId}
            className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">{item.company.companyName}</h2>
                  <Badge variant="purple" size="sm">{item.categoryTitle.split('&')[0]}</Badge>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Locations: {item.company.hiringLocations.join(', ')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge
                  variant={item.fitLabel === 'Strong Contender' ? 'emerald' : item.fitLabel === 'Prepare 2-4 Weeks' ? 'amber' : 'slate'}
                >
                  {item.readinessFitPct}% Fit • {item.fitLabel}
                </Badge>
              </div>
            </div>

            <Accordion
              items={[
                {
                  id: `${item.company.companyId}-rounds`,
                  title: `Interview Process (${item.company.interviewRounds.length} Rounds)`,
                  subtitle: 'Click to inspect round durations and core technical focus areas',
                  content: (
                    <div className="space-y-2 pt-2">
                      {item.company.interviewRounds.map(round => (
                        <div
                          key={round.roundNumber}
                          className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-bold text-slate-800 dark:text-slate-100">
                              Round {round.roundNumber}: {round.name}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Focus: {round.focusAreas.join(' • ')}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-500 shrink-0">
                            <Clock className="w-3.5 h-3.5" /> {round.durationMins} mins
                          </span>
                        </div>
                      ))}
                    </div>
                  ),
                },
                {
                  id: `${item.company.companyId}-tips`,
                  title: 'Evaluation Criteria & Preparation Playbook',
                  content: (
                    <ul className="space-y-1.5 pt-2">
                      {item.company.evaluationCriteria.map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        ))}
      </div>

      <Pagination currentPage={page} totalItems={matches.length} pageSize={pageSize} onPageChange={setPage} />
    </div>
  );
};
