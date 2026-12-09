#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const SRC_DIR = path.resolve(process.cwd(), 'src');
const ISSUES = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', 'coverage', '.git'].includes(entry.name)) continue;
      walk(fullPath);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      inspectFile(fullPath);
    }
  }
}

function inspectFile(filePath) {
  const rel = path.relative(process.cwd(), filePath).replace(/\\/g, '/');
  // Skip large static curriculum/question bank fixtures for speed & specific rules
  const isDataFixture = rel.includes('src/data/curriculum/') || rel.includes('src/data/questionBank/');
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;

    // 1. Disallow debugger statements
    if (/^\s*debugger\s*;?\s*$/.test(line)) {
      ISSUES.push({ file: rel, line: lineNum, rule: 'no-debugger', message: 'Remove debugger statement' });
    }

    // 2. Disallow unsafe dangerouslySetInnerHTML without sanitization comment
    if (line.includes('dangerouslySetInnerHTML') && !line.includes('sanitized')) {
      ISSUES.push({ file: rel, line: lineNum, rule: 'no-unsafe-html', message: 'Avoid raw dangerouslySetInnerHTML' });
    }

    // 3. Disallow eval() in non-test source files
    if (!rel.includes('__tests__') && !isDataFixture && /\beval\s*\(/.test(line)) {
      ISSUES.push({ file: rel, line: lineNum, rule: 'no-eval', message: 'Direct eval() usage is prohibited' });
    }

    // 4. Warn on target="_blank" without rel="noopener" (will enforce strictly after security audit)
    if (line.includes('target="_blank"') && !line.includes('noopener') && !lines.slice(idx, idx + 4).join(' ').includes('noopener')) {
      console.warn(`  [WARN] ${rel}:${lineNum} [react-jsx-no-target-blank] target="_blank" should include rel="noopener noreferrer"`);
    }
  });
}

if (fs.existsSync(SRC_DIR)) {
  walk(SRC_DIR);
}

if (ISSUES.length > 0) {
  console.error(`\nStatic lint check found ${ISSUES.length} issue(s):\n`);
  for (const issue of ISSUES) {
    console.error(`  ${issue.file}:${issue.line} [${issue.rule}] ${issue.message}`);
  }
  process.exit(1);
} else {
  console.log('Static lint check passed with 0 issues.');
}
