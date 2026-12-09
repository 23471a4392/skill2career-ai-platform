import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { UserProfileProvider } from './context/UserProfileContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/common/ToastContainer';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { BackgroundAtmosphere } from './components/common/BackgroundAtmosphere';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LandingPage } from './pages/LandingPage';

// Route-level code splitting for optimal initial page load
const OnboardingPage = lazy(() => import('./pages/OnboardingPage').then(m => ({ default: m.OnboardingPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const CareerExplorerPage = lazy(() => import('./pages/CareerExplorerPage').then(m => ({ default: m.CareerExplorerPage })));
const CareerDetailPage = lazy(() => import('./pages/CareerDetailPage').then(m => ({ default: m.CareerDetailPage })));
const CareerComparisonPage = lazy(() => import('./pages/CareerComparisonPage').then(m => ({ default: m.CareerComparisonPage })));
const CareerSwitchPage = lazy(() => import('./pages/CareerSwitchPage').then(m => ({ default: m.CareerSwitchPage })));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage').then(m => ({ default: m.RoadmapPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then(m => ({ default: m.ResourcesPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage').then(m => ({ default: m.CertificationsPage })));
const InterviewPrepPage = lazy(() => import('./pages/InterviewPrepPage').then(m => ({ default: m.InterviewPrepPage })));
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
                <div className="relative flex flex-col min-h-screen dark:bg-[#090714] bg-[#f8f7fc] dark:text-slate-100 text-[#17112c] selection:bg-purple-500 selection:text-white overflow-x-hidden transition-colors duration-300">
                  {/* High Clarity Ambient Background Graphics & Watermark */}
                  <BackgroundAtmosphere />

                  <Navbar />
                  <main className="flex-grow relative z-10">
                    <ErrorBoundary>
                      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><LoadingSpinner size="lg" label="Loading Skill2Career module..." /></div>}>
                        <Routes>
                          <Route path="/" element={<LandingPage />} />
                          <Route path="/onboarding" element={<OnboardingPage />} />
                          <Route path="/dashboard" element={<DashboardPage />} />
                          <Route path="/careers" element={<CareerExplorerPage />} />
                          <Route path="/careers/:careerId" element={<CareerDetailPage />} />
                          <Route path="/career-comparison" element={<CareerComparisonPage />} />
                          <Route path="/career-switch" element={<CareerSwitchPage />} />
                          <Route path="/roadmap" element={<RoadmapPage />} />
                          <Route path="/resources" element={<ResourcesPage />} />
                          <Route path="/projects" element={<ProjectsPage />} />
                          <Route path="/certifications" element={<CertificationsPage />} />
                          <Route path="/interview-prep" element={<InterviewPrepPage />} />
                          <Route path="/profile" element={<ProfilePage />} />
                          <Route path="/admin" element={<AdminDashboardPage />} />
                          <Route path="/auth/login" element={<AuthLoginPage />} />
                          <Route path="/auth/signup" element={<AuthSignUpPage />} />
                          <Route path="/auth/forgot-password" element={<AuthForgotPasswordPage />} />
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
