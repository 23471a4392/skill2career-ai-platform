import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Home,
  ArrowLeft,
  LayoutDashboard,
  BookOpenCheck,
  ClipboardCheck,
  Briefcase,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { APP_ROUTES } from '../constants/routes';

const RECOVERY_DESTINATIONS = [
  {
    title: 'User Dashboard',
    description: 'Track readiness score, skill gaps & active roadmap milestones',
    to: APP_ROUTES.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    title: 'Career Explorer',
    description: 'Browse 30+ AI-scored careers across software, data & cloud',
    to: APP_ROUTES.CAREERS,
    icon: Briefcase,
  },
  {
    title: '24-Week Curriculum',
    description: 'Follow structured modular syllabi across 15 tracks',
    to: APP_ROUTES.CURRICULUM,
    icon: BookOpenCheck,
  },
  {
    title: 'Skill Diagnostics',
    description: 'Take interactive timed technical quizzes to verify readiness',
    to: APP_ROUTES.ASSESSMENTS,
    icon: ClipboardCheck,
  },
];

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 text-center">
      <div className="max-w-2xl w-full space-y-8">
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl">
            <Compass className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-100">404</h1>
          <h2 className="text-xl font-bold text-slate-200">Career Pathway Not Found</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
            The page or career dossier you requested does not exist or has been relocated. Jump straight to a core workspace below:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          {RECOVERY_DESTINATIONS.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="p-4 rounded-2xl glass-card border border-slate-800 hover:border-purple-500/40 transition flex items-start gap-3 group"
              >
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-purple-400 group-hover:text-emerald-400 transition shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-extrabold text-slate-100">{item.title}</h3>
                  <p className="text-[11px] text-slate-400 leading-snug">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Go Back
          </Button>
          <Link to={APP_ROUTES.HOME}>
            <Button variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
