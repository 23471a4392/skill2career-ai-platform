import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { UserProfileProvider } from './context/UserProfileContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/common/ToastContainer';
import { OfflineBanner } from './components/common/OfflineBanner';
import { RouteTelemetryTracker } from './components/common/RouteTelemetryTracker';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { BackgroundAtmosphere } from './components/common/BackgroundAtmosphere';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LandingPage } from './pages/LandingPage';
import { APP_ROUTES } from './constants/routes';

// Route-level code splitting for optimal initial page load
const OnboardingPage = lazy(() => import('./pages/OnboardingPage').then(m => ({ default: m.OnboardingPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const CareerExplorerPage = lazy(() => import('./pages/CareerExplorerPage').then(m => ({ default: m.CareerExplorerPage })));
const CareerDetailPage = lazy(() => import('./pages/CareerDetailPage').then(m => ({ default: m.CareerDetailPage })));
const CareerComparisonPage = lazy(() => import('./pages/CareerComparisonPage').then(m => ({ default: m.CareerComparisonPage })));
const CareerSwitchPage = lazy(() => import('./pages/CareerSwitchPage').then(m => ({ default: m.CareerSwitchPage })));
const CareerAnalyticsPage = lazy(() => import('./pages/CareerAnalyticsPage').then(m => ({ default: m.CareerAnalyticsPage })));
const SalaryIntelligencePage = lazy(() => import('./pages/SalaryIntelligencePage').then(m => ({ default: m.SalaryIntelligencePage })));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage').then(m => ({ default: m.RoadmapPage })));
const CurriculumExplorerPage = lazy(() => import('./pages/CurriculumExplorerPage').then(m => ({ default: m.CurriculumExplorerPage })));
const StudyPlannerPage = lazy(() => import('./pages/StudyPlannerPage').then(m => ({ default: m.StudyPlannerPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then(m => ({ default: m.ResourcesPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage').then(m => ({ default: m.CertificationsPage })));
const InterviewPrepPage = lazy(() => import('./pages/InterviewPrepPage').then(m => ({ default: m.InterviewPrepPage })));
const SkillAssessmentPage = lazy(() => import('./pages/SkillAssessmentPage').then(m => ({ default: m.SkillAssessmentPage })));
const ResumeAnalyzerPage = lazy(() => import('./pages/ResumeAnalyzerPage').then(m => ({ default: m.ResumeAnalyzerPage })));
const CompanyGuidesPage = lazy(() => import('./pages/CompanyGuidesPage').then(m => ({ default: m.CompanyGuidesPage })));
const MentorshipPage = lazy(() => import('./pages/MentorshipPage').then(m => ({ default: m.MentorshipPage })));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage').then(m => ({ default: m.AchievementsPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const AuthLoginPage = lazy(() => import('./pages/AuthLoginPage').then(m => ({ default: m.AuthLoginPage })));
const AuthSignUpPage = lazy(() => import('./pages/AuthSignUpPage').then(m => ({ default: m.AuthSignUpPage })));
const AuthForgotPasswordPage = lazy(() => import('./pages/AuthForgotPasswordPage').then(m => ({ default: m.AuthForgotPasswordPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserProfileProvider>
          <NotificationProvider>
            <ToastProvider>
              <Router>
                <RouteTelemetryTracker />
                <div className="relative flex flex-col min-h-screen dark:bg-[#090714] bg-[#f8f7fc] dark:text-slate-100 text-[#17112c] selection:bg-purple-500 selection:text-white overflow-x-hidden transition-colors duration-300">
                  <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-purple-600 focus:text-white focus:text-xs focus:font-bold"
                  >
                    Skip to main content
                  </a>
                  {/* High Clarity Ambient Background Graphics & Watermark */}
                  <BackgroundAtmosphere />

                  <OfflineBanner />
                  <Navbar />
                  <main id="main-content" tabIndex={-1} className="flex-grow relative z-10 focus:outline-none">
                    <ErrorBoundary>
                      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><LoadingSpinner size="lg" label="Loading Skill2Career module..." /></div>}>
                        <Routes>
                          <Route path={APP_ROUTES.HOME} element={<LandingPage />} />
                          <Route path={APP_ROUTES.ONBOARDING} element={<OnboardingPage />} />
                          <Route path={APP_ROUTES.DASHBOARD} element={<DashboardPage />} />
                          <Route path={APP_ROUTES.CAREERS} element={<CareerExplorerPage />} />
                          <Route path={APP_ROUTES.CAREER_DETAIL} element={<CareerDetailPage />} />
                          <Route path={APP_ROUTES.CAREER_COMPARISON} element={<CareerComparisonPage />} />
                          <Route path={APP_ROUTES.CAREER_SWITCH} element={<CareerSwitchPage />} />
                          <Route path={APP_ROUTES.CAREER_ANALYTICS} element={<CareerAnalyticsPage />} />
                          <Route path={APP_ROUTES.SALARIES} element={<SalaryIntelligencePage />} />
                          <Route path={APP_ROUTES.ROADMAP} element={<RoadmapPage />} />
                          <Route path={APP_ROUTES.CURRICULUM} element={<CurriculumExplorerPage />} />
                          <Route path={APP_ROUTES.STUDY_PLANNER} element={<StudyPlannerPage />} />
                          <Route path={APP_ROUTES.RESOURCES} element={<ResourcesPage />} />
                          <Route path={APP_ROUTES.PROJECTS} element={<ProjectsPage />} />
                          <Route path={APP_ROUTES.CERTIFICATIONS} element={<CertificationsPage />} />
                          <Route path={APP_ROUTES.INTERVIEW_PREP} element={<InterviewPrepPage />} />
                          <Route path={APP_ROUTES.ASSESSMENTS} element={<SkillAssessmentPage />} />
                          <Route path={APP_ROUTES.RESUME_ANALYZER} element={<ResumeAnalyzerPage />} />
                          <Route path={APP_ROUTES.COMPANIES} element={<CompanyGuidesPage />} />
                          <Route path={APP_ROUTES.MENTORS} element={<MentorshipPage />} />
                          <Route path={APP_ROUTES.ACHIEVEMENTS} element={<AchievementsPage />} />
                          <Route path={APP_ROUTES.PROFILE} element={<ProfilePage />} />
                          <Route path={APP_ROUTES.ADMIN} element={<AdminDashboardPage />} />
                          <Route path={APP_ROUTES.LOGIN} element={<AuthLoginPage />} />
                          <Route path={APP_ROUTES.SIGNUP} element={<AuthSignUpPage />} />
                          <Route path={APP_ROUTES.ACCOUNT_RECOVERY} element={<AuthForgotPasswordPage />} />
                          <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                      </Suspense>
                    </ErrorBoundary>
                  </main>
                  <Footer />
                  <ToastContainer />
                </div>
              </Router>
            </ToastProvider>
          </NotificationProvider>
        </UserProfileProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};
