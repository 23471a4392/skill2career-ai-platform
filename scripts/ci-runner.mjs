#!/usr/bin/env node
import { execSync } from 'node:child_process';

const steps = [
  { name: 'TypeScript & Static Lint', cmd: 'npm run lint' },
  { name: 'Vitest Unit & Integration Tests', cmd: 'npm test' },
  { name: 'Production Vite Build', cmd: 'npm run build' },
];

console.log('=== Skill2Career Local CI Quality Gate ===\n');

for (const step of steps) {
  console.log(`▶ Running: ${step.name} (${step.cmd})`);
  try {
    execSync(step.cmd, { stdio: 'inherit' });
    console.log(`✔ Passed: ${step.name}\n`);
  } catch {
    console.error(`✖ Failed: ${step.name}`);
    process.exit(1);
  }
}

console.log('=== All CI Quality Gates Passed ===');
