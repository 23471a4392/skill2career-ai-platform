# Changelog

All notable engineering milestones on Skill2Career are recorded in this changelog.

## [2.0.0] - 2026-12-14

### Added
- **Multi-Factor Intelligence Engines**: Implemented deterministic weighted implementations across `skillGraphEngine`, `resumeAtsEngine`, `marketSalaryEngine`, `learningVelocityEngine`, `scheduleGeneratorEngine`, `careerPathOptimizer`, `careerRiskAnalyzerEngine`, and `advancedRecommendationEngine`.
- **9 New Interactive Workspaces**: `ResumeAnalyzerPage`, `SkillAssessmentPage`, `CurriculumExplorerPage`, `SalaryIntelligencePage`, `CompanyGuidesPage`, `MentorshipPage`, `StudyPlannerPage`, `AchievementsPage`, and `CareerAnalyticsPage` plus `CodeChallengeSandbox` and 7 domain data registries.
- **Accessible Component Primitives**: `ProtectedRoute`, `Tooltip`, `DataTable`, `Tabs`, `Accordion`, `Pagination`, `CopyButton`, `MiniCharts`, `Breadcrumbs`, `Skeleton`, `OfflineBanner`, `KeyboardShortcutsModal`, `RouteTelemetryTracker`, and `useId`/`aria-describedby` form controls.
- **Onboarding & Career Workflow Enhancements**: Draft auto-save + live Top-3 career preview on `OnboardingPage`, comparison CSV matrix export on `CareerComparisonPage`, difficulty filter & domain checklist on `CertificationsPage`, sorting & pagination on `CareerExplorerPage`, and pagination on `ResourcesPage`.
- **DevOps, CI & Quality Gates**: Local CI runner (`npm run ci`), AST/static security lint (`npm run lint`), bundle budget check (`npm run check:bundle`), hardened `nginx.conf`, multi-stage `Dockerfile`, `docker-compose.yml`, and comprehensive Vitest unit/component/E2E suites.

## [1.0.0] - 2026-09-04

### Added
- Initial Skill2Career platform with 9-step onboarding wizard, career compatibility scoring, skill-gap breakdown, adaptive weekly roadmap, regional language resource filtering (English, Telugu, Hindi, Tamil, Kannada), project & certification tracking, interview prep, admin analytics, dark/light theming, and Windows double-click launchers (`START_WEBSITE.bat`, `OPEN_WEBSITE.bat`).
