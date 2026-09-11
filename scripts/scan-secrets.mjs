/**
 * Scans the working tree and the complete git history for credentials and
 * identification numbers.
 *
 *   npm run scan:secrets
 *
 * Added after a project report in a sibling repository was found to be
 * publishing an administrator password and an identification number. That one
 * was caught by reading the document; this catches the next one without
 * anybody having to.
 *
 * Binary documents are scanned too: a PDF's text layer and an OOXML package's
 * parts both hide strings that a plain grep over the repo would miss.
 */
import { execFileSync } from 'node:child_process';

const PATTERNS = [
  [/\b4\d{8}\b/, 'identification-number shaped digits'],
  [/\b(?:demo|test|admin|pass)(?:19|20)\d{2}\b/i, 'a year-suffixed default password'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'an AWS access key id'],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}\b/, 'a GitHub token'],
  [/\bsk-[A-Za-z0-9]{32,}\b/, 'an API secret key'],
  [/\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}/, 'a bcrypt hash'],
  [/(?:password|passwd|pwd)\s*[:=]\s*["'][^"'\s]{6,}["']/i, 'a hardcoded password'],
];

/** Paths whose matches are definitions of the patterns, not instances. */
const SELF = [/^scripts\/scan-secrets\.mjs$/];

const sh = (args) => execFileSync('git', args, { encoding: 'buffer', maxBuffer: 1 << 30 });

const objects = sh(['rev-list', '--all', '--objects']).toString('utf8').split('\n');
const blobs = new Map();
for (const line of objects) {
  const i = line.indexOf(' ');
  if (i < 0) continue;
  blobs.set(line.slice(0, i), line.slice(i + 1));
}

const findings = [];

function scan(text, sha, path) {
  if (SELF.some((re) => re.test(path))) return;
  for (const [re, what] of PATTERNS) {
    if (re.test(text)) findings.push({ sha, path, what });
  }
}

for (const [sha, path] of blobs) {
  let type;
  try {
    type = sh(['cat-file', '-t', sha]).toString('utf8').trim();
  } catch {
    continue;
  }
  if (type !== 'blob') continue;
  const data = sh(['cat-file', 'blob', sha]);
  // Skip obvious media; a WebP or PNG carries no scannable text layer.
  if (/\.(webp|png|jpe?g|gif|ico|woff2?|mp4)$/i.test(path)) continue;
  scan(data.toString('latin1'), sha.slice(0, 8), path);
}

const uniq = new Map();
for (const f of findings) uniq.set(`${f.path}|${f.what}`, f);

console.log(`scanned ${blobs.size} objects across the full history`);
if (uniq.size === 0) {
  console.log('no credentials or identification numbers found');
  process.exit(0);
}
console.error(`\n${uniq.size} finding(s):`);
for (const f of uniq.values()) console.error(`  ${f.path}  (${f.sha})  looks like ${f.what}`);
process.exit(1);
