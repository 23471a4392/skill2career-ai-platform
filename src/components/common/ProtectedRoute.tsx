import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useProfile } from '../../context/UserProfileContext';
import { APP_ROUTES } from '../../constants/routes';
import { Button } from './Button';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireOnboarding?: boolean;
  allowedRoles?: Array<'student' | 'switcher' | 'professional' | 'admin' | 'guest'>;
  redirectTo?: string;
}

/**
 * Route guard enforcing session authentication, role-based access control,
 * and optional onboarding completion checks before rendering protected views.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireOnboarding = false,
  allowedRoles,
  redirectTo = APP_ROUTES.LOGIN,
}) => {
  const location = useLocation();
  const { isAuthenticated, userRole } = useAuth();
  const { profile } = useProfile();

  if (requireAuth && !isAuthenticated) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{ from: `${location.pathname}${location.search}`, reason: 'auth_required' }}
      />
    );
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="p-6 rounded-2xl glass-card border border-rose-500/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Restricted Workspace Access
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Your active session role (<strong>{userRole}</strong>) does not have permission to view this section.
            Switch to an authorized role or return to your career dashboard.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <a href={APP_ROUTES.DASHBOARD}>
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Go to Dashboard
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (requireOnboarding && !profile.onboardingCompleted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="p-6 rounded-2xl glass-card border border-amber-500/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Complete Career Profile Onboarding
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Finish your 9-step capability profile so Skill2Career can calculate personalized matches and skill gaps.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Navigate to={APP_ROUTES.ONBOARDING} replace />
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
