import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const OUT_DIR = path.join(ROOT, 'docs', 'apprendre');

const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.venv',
  'dist',
  'build',
  '.dsh-build',
  '__pycache__',
  '.pytest_cache',
  '.turbo',
  'coverage',
  'out',
  'target',
  'vendor',
  'patches',
  'snapshots',
  '.agents',
  '.claude',
]);

const SECRET_NAMES = new Set([
  '.env',
  '.dev.vars',
  'backends.json',
  'control.key',
  'llama.key',
  'groq.key',
  'modal-vllm.key',
  'saturn.key',
]);

const SECRET_EXTS = new Set(['.env', '.key', '.pem', '.p12']);

const LOCKFILES = new Set([
  'pnpm-lock.yaml',
  'package-lock.json',
  'yarn.lock',
  'uv.lock',
  'poetry.lock',
]);

const BINARY_EXTS = new Set([
  '.glb', '.gltf', '.png', '.ico', '.jpg', '.jpeg', '.gif', '.webp', '.bmp',
  '.woff', '.woff2', '.ttf', '.otf', '.eot',
  '.exe', '.dll', '.node', '.so', '.dylib', '.wasm',
  '.zip', '.tar', '.gz', '.7z', '.pdf',
  '.mp4', '.webm', '.wav', '.mp3', '.ogg',
  '.bin', '.dat', '.sqlite', '.db', '.tsbuildinfo',
]);

const SOURCE_EXTS = new Set([
  '.ts', '.tsx', '.mts', '.cts',
  '.js', '.jsx', '.mjs', '.cjs',
  '.css', '.scss',
  '.py',
  '.ps1', '.cmd', '.bat', '.sh',
  '.yaml', '.yml', '.sql',
]);

function isSecret(relPosix, baseName, ext) {
  if (SECRET_NAMES.has(baseName)) return true;
  if (baseName.startsWith('.env.') && !baseName.endsWith('.example')) return true;
  if (SECRET_EXTS.has(ext) && !baseName.endsWith('.example')) return true;
  return false;
}

function isTier1(relPosix) {
  // Exact files or prefixes from Phase B2 specification
  if (relPosix === 'apps/cli/src/bin.ts') return true;
  if (relPosix === 'apps/desktop/electron-builder.config.mjs') return true;
  if (/^apps\/desktop\/src\/(main|backend-controller|host-process|host-protocol|ipc|paths|settings|settings-file)\.ts$/.test(relPosix)) return true;
  if (/^apps\/desktop\/src\/(welcome|update)-[^/]+\.ts$/.test(relPosix)) return true;

  if (/^packages\/bundle\/web-app\/src\/(index|startup|mazz-control-proxy)\.ts$/.test(relPosix)) return true;
  if (/^packages\/host\/webserver\/src\/.+\.ts$/.test(relPosix)) return true;
  if (/^packages\/core\/agent-loop\/src\/.+\.ts$/.test(relPosix)) return true;
  if (/^packages\/core\/system-prompt\/src\/.+\.ts$/.test(relPosix)) return true;
  if (/^packages\/core\/tools\/src\/index\.ts$/.test(relPosix)) return true;

  if (/^packages\/client\/ui-theme\/src\/styles\/[^/]+\.css$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-brand-official\/src\/.+\.(ts|tsx|css)$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-layout\/src\/client\/.+\.(ts|tsx|css)$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-sidebar\/src\/client\/.+\.(ts|tsx|css)$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-sidebar-right\/src\/client\/.+\.(ts|tsx|css)$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-settings-general\/src\/client\/SettingsRoot.*\.(ts|tsx|css)$/.test(relPosix)) return true;
  if (/^packages\/client\/ui-workspace\/src\/client\/rows\/WorkspaceBrowser.*\.(ts|tsx|css)$/.test(relPosix)) return true;

  if (/^services\/mazz_control\/(app|routes_[^/]+)\.py$/.test(relPosix)) return true;
  if (/^services\/mazz_control\/(core|compute)\/[^/]+\.py$/.test(relPosix)) return true;

  return false;
}

function classify(relPosix, baseName, ext) {
  if (isSecret(relPosix, baseName, ext)) {
    return { tier: 'X', status: 'non_lu_secret', secret: true };
  }
  if (
    relPosix.startsWith('vendor/') ||
    relPosix.startsWith('patches/') ||
    relPosix.startsWith('snapshots/') ||
    LOCKFILES.has(baseName) ||
    baseName.includes('.min.') ||
    BINARY_EXTS.has(ext)
  ) {
    return { tier: 'X', status: 'exclu', secret: false };
  }

  // Tests, fixtures, JSON, locales, assets, docs -> TIER 3
  if (
    /\.(test|spec)\.[^.]+$/.test(baseName) ||
    /(^|\/)(tests|test|__tests__|fixtures|benchmarks|locale|locales|i18n|docs)(\/|$)/.test(relPosix) ||
    ext === '.json' ||
    ext === '.jsonc' ||
    ext === '.svg' ||
    ext === '.html' ||
    ext === '.md' ||
    ext === '.txt'
  ) {
    return { tier: '3', status: 'fiche_externe', secret: false };
  }

  if (SOURCE_EXTS.has(ext)) {
    if (isTier1(relPosix)) {
      return { tier: '1', status: 'a_faire', secret: false };
    }
    return { tier: '2', status: 'a_faire', secret: false };
  }

  return { tier: '3', status: 'autre', secret: false };
}

function getPackageGroup(relPosix) {
  const parts = relPosix.split('/');
  if (parts.length === 1) return '(racine)';
  if (parts[0] === 'packages' && parts.length >= 3) {
    return `${parts[0]}/${parts[1]}/${parts[2]}`;
  }
  if ((parts[0] === 'apps' || parts[0] === 'services') && parts.length >= 2) {
    return `${parts[0]}/${parts[1]}`;
  }
  return parts[0];
}

function countLines(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length === 0) return 0;
  let lines = 1;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) lines++;
  }
  return lines;
}

const rows = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name));
    } else if (entry.isFile()) {
      const fullPath = path.join(dir, entry.name);
      const relPosix = path.relative(ROOT, fullPath).split(path.sep).join('/');
      const ext = path.extname(entry.name).toLowerCase() || '(aucune)';
      const { tier, status, secret } = classify(relPosix, entry.name, ext);
      let size = 0;
      let lines = 0;
      if (!secret) {
        const stat = fs.statSync(fullPath);
        size = stat.size;
        if (tier === '1' || tier === '2') {
          lines = countLines(fullPath);
        }
      }
      rows.push({
        chemin: relPosix,
        extension: ext,
        lignes: lines,
        taille: size,
        paquet: getPackageGroup(relPosix),
        tier,
        statut: status,
      });
    }
  }
}

walk(ROOT);

fs.mkdirSync(OUT_DIR, { recursive: true });

// Write CSV
const csvLines = ['chemin,extension,lignes,taille_octets,paquet_dossier,tier,statut'];
for (const r of rows) {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  csvLines.push([esc(r.chemin), esc(r.extension), r.lignes, r.taille, esc(r.paquet), r.tier, r.statut].join(','));
}
fs.writeFileSync(path.join(OUT_DIR, 'inventaire.csv'), csvLines.join('\n') + '\n', 'utf8');

// Summarize by package/folder
const byGroup = new Map();
const tierTotals = { '1': { files: 0, lines: 0 }, '2': { files: 0, lines: 0 }, '3': { files: 0, lines: 0 }, 'X': { files: 0, lines: 0 } };
for (const r of rows) {
  tierTotals[r.tier].files++;
  tierTotals[r.tier].lines += r.lignes;
  if (!byGroup.has(r.paquet)) {
    byGroup.set(r.paquet, { files: 0, lines: 0, t1: 0, t2: 0, t3: 0, tx: 0 });
  }
  const g = byGroup.get(r.paquet);
  g.files++;
  g.lines += r.lignes;
  if (r.tier === '1') g.t1++;
  else if (r.tier === '2') g.t2++;
  else if (r.tier === '3') g.t3++;
  else g.tx++;
}

const md = [];
md.push('# Inventaire du dépôt MAZZ CODE');
md.push('');
md.push(`Total analysé (hors \`node_modules\`, \`.git\`, \`.venv\`, \`dist\`, \`build\`) : **${rows.length}** fichiers.`);
md.push('');
md.push('## Synthèse par Tier');
md.push('');
md.push('| Tier | Rôle | Fichiers | Lignes |');
md.push('| :--- | :--- | ---: | ---: |');
md.push(`| **Tier 1** | Chemin critique (commentaire bloc par bloc et ligne par ligne) | ${tierTotals['1'].files} | ${tierTotals['1'].lines} |`);
md.push(`| **Tier 2** | Code source standard (en-tête + fonctions/composants) | ${tierTotals['2'].files} | ${tierTotals['2'].lines} |`);
md.push(`| **Tier 3** | Tests, JSON, locales, assets, docs (fiches externes) | ${tierTotals['3'].files} | ${tierTotals['3'].lines} |`);
md.push(`| **Tier X** | Jamais touché (vendor, patches, binaires, lockfiles, secrets) | ${tierTotals['X'].files} | ${tierTotals['X'].lines} |`);
md.push('');
md.push('## Synthèse par paquet / dossier');
md.push('');
md.push('| Paquet / Dossier | Fichiers | Lignes | Tier 1 | Tier 2 | Tier 3 | Tier X |');
md.push('| :--- | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const [group, g] of [...byGroup.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  md.push(`| \`${group}\` | ${g.files} | ${g.lines} | ${g.t1} | ${g.t2} | ${g.t3} | ${g.tx} |`);
}
fs.writeFileSync(path.join(OUT_DIR, 'inventaire.md'), md.join('\n') + '\n', 'utf8');

// Write TIER1.md
const t1Rows = rows.filter((r) => r.tier === '1');
const t1Md = [];
t1Md.push('# Liste des fichiers TIER 1 (chemin critique)');
t1Md.push('');
t1Md.push(`Nombre total de fichiers Tier 1 : **${t1Rows.length}** (cible initiale : 150 maximum).`);
t1Md.push('');
t1Md.push('| # | Fichier | Paquet / Dossier | Lignes |');
t1Md.push('| ---: | :--- | :--- | ---: |');
t1Rows.forEach((r, idx) => {
  t1Md.push(`| ${idx + 1} | \`${r.chemin}\` | \`${r.paquet}\` | ${r.lignes} |`);
});
fs.writeFileSync(path.join(OUT_DIR, 'TIER1.md'), t1Md.join('\n') + '\n', 'utf8');

console.log(`Inventory complete: ${rows.length} files. Tier 1: ${tierTotals['1'].files}, Tier 2: ${tierTotals['2'].files}, Tier 3: ${tierTotals['3'].files}, Tier X: ${tierTotals['X'].files}`);
