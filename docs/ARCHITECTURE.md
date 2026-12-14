# Skill2Career System Architecture

## 1. Architectural Overview

Skill2Career is a modular React 18 + TypeScript + Vite SaaS platform structured around deterministic career-intelligence pipelines, client-side persistence with zero external credential leakage, and code-split domain bundles.

```
CAPABILITY INPUT (Degree / Skills / Proficiency / Interests / Strengths / Language)
   ↓
CareerEngineService (Weighted Match & Explainability)
   ↓
SkillGapEngineService (Strong / Developing / Missing Classification)
   ↓
RoadmapEngineService + StudyPlannerService (Adaptive Weekly Plan & .ics)
   ↓
ResourceService (Language-Specific Tutorials: English, Telugu, Hindi, Tamil, Kannada)
   ↓
ReadinessEngineService (5-Pillar Readiness Score & Next Action)
```

## 2. Layer Separation (`src/`)

| Layer | Directory | Responsibility |
| --- | --- | --- |
| Presentation & Pages | `src/pages/`, `src/components/` | Lazy-loaded routes, accessible UI primitives, domain widgets |
| State & Cross-Cutting | `src/context/`, `src/hooks/` | Memoized `UserProfileContext`, `ThemeContext`, `AuthContext`, `ToastContext`, `NotificationContext` |
| Domain Engines | `src/engines/`, `src/services/` | Weighted matching, skill graph DAGs, ATS scoring, salary intelligence, roadmap/readiness engines |
| Structured Knowledge Base | `src/data/` | Curated datasets and 7 domain registries (`curriculum`, `questionBank`, `companyGuides`, `salaryBenchmarks`, `careerSwitchMatrix`, `portfolioProjects`, `skillAssessments`) |
| Utilities & Guards | `src/utils/`, `src/constants/` | Prototype-safe `safeJsonParse`, XSS sanitization, WCAG helpers, typed `EventBus`, `LocalTelemetry`, `APP_ROUTES` |

## 3. Code-Splitting & Bundle Strategy

`vite.config.ts` splits application code by domain boundary so the landing shell remains lightweight:

- `vendor-react`, `vendor-icons`, `vendor-misc`: Shared React runtime & UI dependencies.
- `curriculum-*`: Per-track dynamic chunks across 15 24-week engineering tracks.
- `data-core`, `data-questionbank`, `data-switch-matrix`, `data-company-guides`, `data-portfolio-projects`, `data-salary`, `data-assessments`: Separated domain datasets verified against `scripts/check-bundle-size.mjs`.
- Route-level `React.lazy()` + `Suspense` + `ErrorBoundary` wrapping all secondary workspaces in `src/App.tsx`.
