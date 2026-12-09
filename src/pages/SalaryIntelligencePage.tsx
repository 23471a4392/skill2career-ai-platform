import React, { useState, useMemo } from 'react';
import { TrendingUp, Coins, Globe2 } from 'lucide-react';
import { CAREERS } from '../data/careers';
import { ALL_SALARY_BENCHMARKS } from '../data/salaryBenchmarks/salaryBenchmarkRegistry';
import { MarketSalaryEngine, LocationTier } from '../engines/marketSalaryEngine';
import { useProfile } from '../context/UserProfileContext';
import { formatCurrencyINR, formatCurrencyUSD } from '../utils/formatters';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Sparkline } from '../components/common/MiniCharts';
import { DataTable, DataTableColumn } from '../components/common/DataTable';
import { Badge } from '../components/common/Badge';

const salaryEngine = new MarketSalaryEngine();

interface BenchmarkTableRow extends Record<string, unknown> {
  id: string;
  roleTitle: string;
  experienceLevel: string;
  tier1MedianCTC: string;
  topPercentileCTC: string;
  hiringGrowthRate: string;
}

const cleanRupee = (val: string) => val.replace(/^\?/, '₹');

export const SalaryIntelligencePage: React.FC = () => {
  const { profile, jobReadiness } = useProfile();
  const [careerId, setCareerId] = useState<string>(profile.targetCareerId || CAREERS[0].id);
  const [yearsExp, setYearsExp] = useState<number>(2);
  const [locationTier, setLocationTier] = useState<LocationTier>('Tier-1 Metro');
  const [certsCount, setCertsCount] = useState<number>(profile.completedCertIds?.length || 1);
  const [regionKey, setRegionKey] = useState<string>(ALL_SALARY_BENCHMARKS[0].region);

  const projection = useMemo(
    () =>
      salaryEngine.projectCompensation({
        careerId,
        yearsExperience: yearsExp,
        locationTier,
        skillReadinessPct: jobReadiness.overallPercentage,
        certificationsCount: certsCount,
      }),
    [careerId, yearsExp, locationTier, jobReadiness.overallPercentage, certsCount]
  );

  const activeDataset =
    ALL_SALARY_BENCHMARKS.find(d => d.region === regionKey) || ALL_SALARY_BENCHMARKS[0];

  const rows: BenchmarkTableRow[] = useMemo(
    () =>
      activeDataset.benchmarks.map((b, idx) => ({
        id: `${regionKey}-${idx}`,
        roleTitle: b.roleTitle,
        experienceLevel: b.experienceLevel,
        tier1MedianCTC: cleanRupee(b.tier1MedianCTC),
        topPercentileCTC: cleanRupee(b.topPercentileCTC),
        hiringGrowthRate: b.hiringGrowthRate,
      })),
    [activeDataset, regionKey]
  );

  const columns: DataTableColumn<BenchmarkTableRow>[] = [
    { key: 'roleTitle', header: 'Role Specialization', sortable: true },
    { key: 'experienceLevel', header: 'Experience Band', sortable: true },
    { key: 'tier1MedianCTC', header: 'Tier-1 Median', sortable: true },
    { key: 'topPercentileCTC', header: 'Top 10% CTC', sortable: true },
    {
      key: 'hiringGrowthRate',
      header: 'YoY Growth',
      sortable: true,
      render: row => <Badge variant="emerald" size="sm">{row.hiringGrowthRate}</Badge>,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Careers', to: '/careers' }, { label: 'Salary Intelligence' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
          <Coins className="w-4 h-4" />
          <span>Compensation Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Market Salary Simulator & Benchmarks
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Simulate expected INR (LPA) and USD compensation based on experience, location tier, skill readiness, and certifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Simulation Parameters</h2>

          <div className="space-y-1.5">
            <label htmlFor="sal-career" className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Target Career
            </label>
            <select
              id="sal-career"
              value={careerId}
              onChange={e => setCareerId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300"
            >
              {CAREERS.map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="sal-exp" className="font-bold text-slate-700 dark:text-slate-300">
                Years of Experience
              </label>
              <span className="font-black text-purple-600 dark:text-purple-400">{yearsExp} yrs</span>
            </div>
            <input
              id="sal-exp"
              type="range"
              min={0}
              max={15}
              value={yearsExp}
              onChange={e => setYearsExp(Number(e.target.value))}
              className="w-full accent-purple-600"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Location Tier</span>
            <div className="grid grid-cols-3 gap-2">
              {(['Tier-1 Metro', 'Tier-2 Hub', 'Remote Global'] as LocationTier[]).map(tier => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setLocationTier(tier)}
                  className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition ${
                    locationTier === tier
                      ? 'bg-purple-600 text-white border-purple-500'
                      : 'dark:bg-slate-950 bg-slate-50 text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="sal-certs" className="font-bold text-slate-700 dark:text-slate-300">
                Verified Certifications
              </label>
              <span className="font-black text-amber-500">+{projection.certificationPremiumPct}% uplift</span>
            </div>
            <input
              id="sal-certs"
              type="range"
              min={0}
              max={4}
              value={certsCount}
              onChange={e => setCertsCount(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Projected Band: {projection.careerTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Adjusted for {jobReadiness.overallPercentage}% job readiness & {locationTier}
              </p>
            </div>
            <Badge variant="purple">{projection.locationMultiplier}x Geo Index</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl dark:bg-slate-950 bg-purple-50/60 border dark:border-purple-500/30 border-purple-200">
              <p className="text-[11px] font-bold uppercase text-purple-600 dark:text-purple-400">India CTC Median</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                {formatCurrencyINR(projection.medianLPA)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Range: {formatCurrencyINR(projection.minLPA)} – {formatCurrencyINR(projection.maxLPA)}
              </p>
            </div>

            <div className="p-4 rounded-2xl dark:bg-slate-950 bg-amber-50/60 border dark:border-amber-500/30 border-amber-200">
              <p className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">Global / US Median</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                {formatCurrencyUSD(projection.medianUSD)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Range: {formatCurrencyUSD(projection.minUSD)} – {formatCurrencyUSD(projection.maxUSD)}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-500" /> 5-Year Compounding CTC Trajectory
              </span>
              <span className="font-bold text-emerald-500">
                Year 5: {formatCurrencyINR(projection.trajectory5Year[5].expectedLPA)}
              </span>
            </div>
            <Sparkline
              values={projection.trajectory5Year.map(p => p.expectedLPA)}
              label="5-Year Compensation Growth Curve"
              strokeColor="#10b981"
            />
          </div>
        </div>
      </div>

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-purple-500" /> Benchmark Explorer ({activeDataset.title})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {ALL_SALARY_BENCHMARKS.map(ds => (
              <button
                key={ds.region}
                type="button"
                onClick={() => setRegionKey(ds.region)}
                className={`px-3 py-1 rounded-xl text-xs font-bold border uppercase ${
                  ds.region === regionKey
                    ? 'bg-purple-600 text-white border-purple-500'
                    : 'dark:bg-slate-950 bg-slate-50 text-slate-600 dark:text-slate-300 dark:border-slate-800 border-slate-200'
                }`}
              >
                {ds.region}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          data={rows}
          columns={columns}
          rowKey={r => r.id}
          searchableKeys={['roleTitle', 'experienceLevel']}
          searchPlaceholder="Filter benchmarks by experience or specialization..."
          pageSize={6}
        />
      </div>
    </div>
  );
};
