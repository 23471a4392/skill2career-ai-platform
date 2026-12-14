# Skill2Career Testing Strategy & Guide

## 1. Test Pyramid & Tooling

Skill2Career uses **Vitest** (`vitest run`) paired with **React Testing Library** and `jsdom` for UI/hook/context specifications alongside pure Node unit tests for deterministic engines.

```
         /\        E2E Capability -> Readiness Pipeline (`userJourneyE2E.test.ts`)
        /  \
       /----\      Page & Integration Tests (Dashboard, Onboarding, Explorer, Auth, AppShell)
      /      \
     /--------\    UI Primitive & Component Tests (ProtectedRoute, Tooltip, DataTable, Cards)
    /          \
   /------------\  Domain Engines, Security, Data Integrity & Registries
```

## 2. Running Suites Locally

- Full quality gate (`tsc --noEmit`, `scripts/lint-check.mjs`, full `vitest run`, and `vite build`):
  ```bash
  npm run ci
  ```
- Tests only:
  ```bash
  npm test
  ```
- Specific test file:
  ```bash
  npx vitest run src/__tests__/userJourneyE2E.test.ts
  ```
- Bundle size verification:
  ```bash
  npm run check:bundle
  ```

## 3. Authoring Conventions

- Place test fixtures in `src/__tests__/factories.ts` (`buildTestProfile`, `buildTestSkill`).
- Any test touching DOM, `window`, or React components MUST include `// @vitest-environment jsdom` at line 1 and `afterEach(() => cleanup())`.
- Reset `localStorage.clear()` and `eventBus.clearAll()` inside `beforeEach`.
