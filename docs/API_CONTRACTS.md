# Skill2Career Backend API Integration Contracts (v1)

Every frontend service in `src/services/` and model in `src/types/index.ts` is structured around clean REST resource boundaries so a persistent backend (PostgreSQL + Node/FastAPI) can replace `StorageService` without altering UI components.

## 1. Authentication & Session

| Method | Endpoint | Payload / Response |
| --- | --- | --- |
| `POST` | `/api/v1/auth/signup` | `{ fullName, email, password, highestQualification }` → `{ userId, accessToken }` |
| `POST` | `/api/v1/auth/login` | `{ email, password }` → `{ userId, role, accessToken }` |
| `POST` | `/api/v1/auth/forgot-password` | `{ email }` → `{ dispatched: boolean }` |

## 2. Learner Profile & Progress

| Method | Endpoint | Maps To TypeScript Interface |
| --- | --- | --- |
| `GET` | `/api/v1/profile/me` | `UserProfile` |
| `PATCH` | `/api/v1/profile/me` | `Partial<UserProfile>` |
| `PUT` | `/api/v1/profile/skills` | `UserSkill[]` |
| `POST` | `/api/v1/profile/progress/toggle` | `{ entityType: 'roadmap' \| 'project' \| 'cert' \| 'question', entityId: string }` |

## 3. Matching, Gap Analysis & Roadmaps

| Method | Endpoint | Maps To Engine Service |
| --- | --- | --- |
| `POST` | `/api/v1/engines/career-matches` | `CareerEngineService.calculateAllMatches` → `CareerMatchScore[]` |
| `GET` | `/api/v1/engines/skill-gap/:careerId` | `SkillGapEngineService.analyzeSkillGap` → `SkillGapAnalysis` |
| `GET` | `/api/v1/engines/roadmap/:careerId?lang=Telugu` | `RoadmapEngineService.generatePersonalizedRoadmap` → `PersonalizedRoadmap` |
| `GET` | `/api/v1/engines/readiness/:careerId` | `ReadinessEngineService.calculateJobReadiness` → `JobReadinessBreakdown` |

## 4. Language-Aware Catalog & Admin Oversight

| Method | Endpoint | Query Parameters / Role Guard |
| --- | --- | --- |
| `GET` | `/api/v1/resources` | `language`, `resourceType`, `difficulty`, `q`, `page`, `pageSize` |
| `GET` | `/api/v1/careers` | `category`, `difficulty`, `q`, `sortBy`, `page`, `pageSize` |
| `GET` | `/api/v1/admin/analytics` | Requires `admin` RBAC role (`ProtectedRoute allowedRoles={['admin']}`) |
| `GET` | `/api/v1/notifications` | `{ userId, unreadOnly }` → `AppNotification[]` |
