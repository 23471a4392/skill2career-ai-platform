# Continuous Integration Workflow Template

Skill2Career runs an automated quality gate locally via:

```bash
npm run ci
```

which executes `scripts/ci-runner.mjs`:
1. `npm run lint` (`tsc --noEmit && node scripts/lint-check.mjs`)
2. `npm test` (`vitest run`)
3. `npm run build` (`tsc && vite build`)

Additionally, `npm run check:bundle` verifies JavaScript bundle size budgets (`scripts/check-bundle-size.mjs`).

## GitHub Actions Reference YAML

If your GitHub token or repository maintainer grants the `workflow` OAuth scope, drop the following pipeline into `.github/workflows/ci.yml`:

```yaml
name: Skill2Career CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality-gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run ci
      - run: npm run check:bundle
```
