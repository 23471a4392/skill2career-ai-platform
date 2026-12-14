import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const DIST_ASSETS_DIR = path.resolve(process.cwd(), 'dist', 'assets');
const MAX_ENTRY_RAW_KB = 160;
const MAX_CHUNK_RAW_KB = 350;
const MAX_ENTRY_GZIP_KB = 50;

if (!fs.existsSync(DIST_ASSETS_DIR)) {
  console.error(`Bundle directory not found: ${DIST_ASSETS_DIR}. Run "npm run build" first.`);
  process.exit(1);
}

const files = fs.readdirSync(DIST_ASSETS_DIR).filter(f => f.endsWith('.js'));
if (files.length === 0) {
  console.error('No JavaScript chunks found in dist/assets.');
  process.exit(1);
}

let entryRawKb = 0;
let entryGzipKb = 0;
let largestChunk = { name: '', rawKb: 0 };
const violations = [];

for (const file of files) {
  const fullPath = path.join(DIST_ASSETS_DIR, file);
  const content = fs.readFileSync(fullPath);
  const rawKb = Number((content.length / 1024).toFixed(2));
  const gzipKb = Number((zlib.gzipSync(content).length / 1024).toFixed(2));

  if (rawKb > largestChunk.rawKb) {
    largestChunk = { name: file, rawKb };
  }

  if (file.startsWith('index-')) {
    entryRawKb = rawKb;
    entryGzipKb = gzipKb;
    if (rawKb > MAX_ENTRY_RAW_KB) {
      violations.push(`Entry chunk ${file} (${rawKb} kB) exceeds ${MAX_ENTRY_RAW_KB} kB budget.`);
    }
    if (gzipKb > MAX_ENTRY_GZIP_KB) {
      violations.push(`Entry chunk ${file} gzip (${gzipKb} kB) exceeds ${MAX_ENTRY_GZIP_KB} kB budget.`);
    }
  }

  if (rawKb > MAX_CHUNK_RAW_KB) {
    violations.push(`Chunk ${file} (${rawKb} kB) exceeds max chunk limit (${MAX_CHUNK_RAW_KB} kB).`);
  }
}

console.log(`Bundle Budget Check (${files.length} JS chunks):`);
console.log(`- Entry chunk: ${entryRawKb} kB raw / ${entryGzipKb} kB gzip (budget: ${MAX_ENTRY_RAW_KB} kB / ${MAX_ENTRY_GZIP_KB} kB)`);
console.log(`- Largest chunk: ${largestChunk.name} (${largestChunk.rawKb} kB / budget: ${MAX_CHUNK_RAW_KB} kB)`);

if (violations.length > 0) {
  console.error('\nBundle budget violations detected:');
  for (const v of violations) {
    console.error(`  ✖ ${v}`);
  }
  process.exit(1);
}

console.log('✔ All JavaScript bundle size budgets passed.');
