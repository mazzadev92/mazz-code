import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

function getChangedFiles() {
  const out = execFileSync('git', ['diff', '--name-only', 'main'], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  return out
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function getOriginalFile(relPosix) {
  try {
    return execFileSync('git', ['show', `main:${relPosix}`], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 50 * 1024 * 1024,
    });
  } catch {
    return null; // New file
  }
}

function stripTsComments(source, fileName) {
  const ext = path.extname(fileName).toLowerCase();
  let scriptKind = ts.ScriptKind.TS;
  if (ext === '.tsx') scriptKind = ts.ScriptKind.TSX;
  else if (ext === '.jsx') scriptKind = ts.ScriptKind.JSX;
  else if (ext === '.js' || ext === '.mjs' || ext === '.cjs') scriptKind = ts.ScriptKind.JS;

  const sf = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, false, scriptKind);
  const printer = ts.createPrinter({ removeComments: true, newLine: ts.NewLineKind.LineFeed });
  return printer.printFile(sf).replace(/\r\n/g, '\n').trim();
}

function stripCssComments(source) {
  // Remove /* ... */ outside strings
  let out = '';
  let i = 0;
  let quote = null;
  while (i < source.length) {
    const ch = source[i];
    if (quote) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += source[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
    } else {
      if (ch === '"' || ch === "'") {
        quote = ch;
        out += ch;
        i++;
      } else if (ch === '/' && source[i + 1] === '*') {
        i += 2;
        while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
          i++;
        }
        i += 2;
      } else {
        out += ch;
        i++;
      }
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function stripHashComments(source) {
  return source
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => {
      const trimmed = line.trim();
      return trimmed.length > 0 && !trimmed.startsWith('#');
    })
    .join('\n');
}

function firstDiffLine(a, b) {
  const la = a.split('\n');
  const lb = b.split('\n');
  const max = Math.max(la.length, lb.length);
  for (let i = 0; i < max; i++) {
    if (la[i] !== lb[i]) {
      return { line: i + 1, expected: la[i] ?? '<EOF>', actual: lb[i] ?? '<EOF>' };
    }
  }
  return null;
}

const changed = getChangedFiles();
const pyFiles = [];
let failures = 0;
let checked = 0;

const TS_JS_EXTS = new Set(['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs']);
const HASH_EXTS = new Set(['.ps1', '.yaml', '.yml', '.sh']);

for (const relPosix of changed) {
  // Documentation, scripts, and workspace files are new/doc deliverables, not annotated source code
  if (
    relPosix.startsWith('docs/apprendre/') ||
    relPosix.startsWith('scripts/annotation/') ||
    relPosix.startsWith('scripts/dev/') ||
    relPosix.startsWith('.vscode/') ||
    path.basename(relPosix) === 'README.md' ||
    path.basename(relPosix) === 'LISEZ-MOI-MAZZ.md'
  ) {
    continue;
  }

  const ext = path.extname(relPosix).toLowerCase();
  if (ext === '.py') {
    pyFiles.push(relPosix);
    continue;
  }

  const orig = getOriginalFile(relPosix);
  if (orig === null) continue; // Newly added file

  const curr = fs.readFileSync(path.join(ROOT, relPosix), 'utf8');
  let normOrig = '';
  let normCurr = '';

  if (TS_JS_EXTS.has(ext)) {
    normOrig = stripTsComments(orig, relPosix);
    normCurr = stripTsComments(curr, relPosix);
  } else if (ext === '.css') {
    normOrig = stripCssComments(orig);
    normCurr = stripCssComments(curr);
  } else if (HASH_EXTS.has(ext)) {
    normOrig = stripHashComments(orig);
    normCurr = stripHashComments(curr);
  } else {
    continue;
  }

  checked++;
  if (normOrig !== normCurr) {
    const diff = firstDiffLine(normOrig, normCurr);
    console.error(`[ECHEC] Diff hors commentaires dans ${relPosix} (ligne normalisée ${diff?.line}):`);
    console.error(`  Avant : ${diff?.expected}`);
    console.error(`  Après : ${diff?.actual}`);
    failures++;
  }
}

if (pyFiles.length > 0) {
  const pyExe = fs.existsSync(path.join(ROOT, 'services/mazz_control/.venv/Scripts/python.exe'))
    ? path.join(ROOT, 'services/mazz_control/.venv/Scripts/python.exe')
    : 'python';
  try {
    execFileSync(pyExe, [path.join(ROOT, 'scripts/annotation/verify_comments_only.py'), ...pyFiles], {
      cwd: ROOT,
      stdio: 'inherit',
    });
    checked += pyFiles.length;
  } catch {
    failures++;
  }
}

if (failures > 0) {
  console.error(`\n[RESULTAT] ECHEC : ${failures} fichier(s) ont des modifications hors commentaires.`);
  process.exit(1);
}

console.log(`[RESULTAT] OK : ${checked} fichier(s) vérifié(s), seuls des commentaires/docstrings ont changé.`);
