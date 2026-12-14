# ADR-001: Deterministic Multi-Factor Career Compatibility & Readiness Engines

- **Status**: Accepted
- **Date**: 2026-12-14
- **Context**: Career recommendations and job readiness metrics must be auditable, instant across millions of hypothetical browser sessions without GPU inference cost, and explainable from the learner's exact profile fields rather than opaque black-box text.

## Decision

Implement deterministic, transparent weighted scoring engines in TypeScript (`CareerEngineService`, `SkillGapEngineService`, `ReadinessEngineService`, and specialized modules in `src/engines/`):

1. **Career Compatibility (`CareerEngineService`)**:
   - Degree compatibility (`15%`)
   - Weighted primary skill proficiency match (`40%`)
   - Domain interest alignment (`20%`)
   - Strength synergy (`15%`)
   - Career goal & experience alignment (`10%`)
   - Normalized percentage (`15%–99%`) explicitly presented as a platform compatibility indicator, paired with profile-specific transferable skills and gap explanations.

2. **Job Readiness Breakdown (`ReadinessEngineService`)**:
   - Skills Mastery (`35%`)
   - Roadmap Progress (`25%`)
   - Portfolio Projects (`20%`)
   - Certifications (`10%`)
   - Interview Preparation (`10%`)

## Consequences

- **Positive**: Zero inference latency, 100% reproducible unit and E2E test assertions, and immediate feedback when a learner edits skills, degrees, or completed milestones.
- **Neutral / Future API Evolution**: When a backend LLM coaching layer is attached later, it wraps rather than replaces this deterministic scoring core (see `docs/API_CONTRACTS.md`).
