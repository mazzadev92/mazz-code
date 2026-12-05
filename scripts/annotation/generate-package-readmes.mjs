import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

function collectPackages() {
  const pkgs = [];
  const appsDir = path.join(ROOT, 'apps');
  if (fs.existsSync(appsDir)) {
    for (const d of fs.readdirSync(appsDir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const dir = path.join(appsDir, d.name);
      if (fs.existsSync(path.join(dir, 'package.json'))) {
        pkgs.push({ relDir: `apps/${d.name}`, dir, kind: 'app' });
      }
    }
  }

  const pkgsDir = path.join(ROOT, 'packages');
  if (fs.existsSync(pkgsDir)) {
    for (const cat of fs.readdirSync(pkgsDir, { withFileTypes: true })) {
      if (!cat.isDirectory()) continue;
      const catDir = path.join(pkgsDir, cat.name);
      for (const p of fs.readdirSync(catDir, { withFileTypes: true })) {
        if (!p.isDirectory()) continue;
        const dir = path.join(catDir, p.name);
        if (fs.existsSync(path.join(dir, 'package.json'))) {
          pkgs.push({ relDir: `packages/${cat.name}/${p.name}`, dir, kind: cat.name });
        }
      }
    }
  }
  return pkgs;
}

const allPkgs = collectPackages();
const pkgDataMap = new Map();
const usedByMap = new Map();

for (const p of allPkgs) {
  const data = JSON.parse(fs.readFileSync(path.join(p.dir, 'package.json'), 'utf8'));
  pkgDataMap.set(p.relDir, data);
  if (data.name) usedByMap.set(data.name, []);
}

for (const p of allPkgs) {
  const data = pkgDataMap.get(p.relDir);
  const deps = Object.keys({ ...(data.dependencies || {}), ...(data.peerDependencies || {}) });
  for (const dep of deps) {
    if (usedByMap.has(dep) && dep !== data.name) {
      usedByMap.get(dep).push(data.name);
    }
  }
}

const TARGET_KINDS = new Set(['app', 'bundle', 'host', 'core', 'api', 'llm']);
const targetPkgs = allPkgs.filter(
  (p) => TARGET_KINDS.has(p.kind) || p.relDir.startsWith('packages/client/ui-')
);

function getKeyFiles(pkgDir) {
  const files = [];
  const srcDir = path.join(pkgDir, 'src');
  const walk = (d, prefix) => {
    if (!fs.existsSync(d)) return;
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'tests') continue;
        walk(path.join(d, entry.name), `${prefix}${entry.name}/`);
      } else if (entry.isFile() && /\.(ts|tsx|css|mjs|js|py)$/.test(entry.name)) {
        files.push(`${prefix}${entry.name}`);
      }
      if (files.length >= 12) return;
    }
  };
  walk(srcDir, 'src/');
  if (files.length === 0) {
    for (const entry of fs.readdirSync(pkgDir, { withFileTypes: true })) {
      if (entry.isFile() && /\.(ts|tsx|css|mjs|js|py|json)$/.test(entry.name)) {
        files.push(entry.name);
      }
      if (files.length >= 8) break;
    }
  }
  return files;
}

function analogyFor(relDir, kind) {
  if (kind === 'app') return 'C\'est une porte d\'entrée du bâtiment : le point de départ que l\'utilisateur lance directement.';
  if (kind === 'bundle') return 'C\'est la liste de courses complète qui assemble les bons plugins pour former l\'application.';
  if (kind === 'host') return 'C\'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.';
  if (kind === 'core') return 'C\'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l\'agent.';
  if (kind === 'api') return 'C\'est le guichet de service qui reçoit les demandes de l\'interface et les transmet au moteur.';
  if (kind === 'llm') return 'C\'est l\'adaptateur électrique qui permet de brancher différents modèles d\'IA sur la même prise.';
  if (relDir.includes('ui-')) return 'C\'est un tiroir ou un écran précis de l\'interface visuelle React.';
  return 'C\'est une brique technique réutilisable par le reste du projet.';
}

let created = 0;
for (const p of targetPkgs) {
  const data = pkgDataMap.get(p.relDir);
  const pkgName = data.name || p.relDir;
  const desc = data.description || `Module \`${pkgName}\` situé dans \`${p.relDir}\`.`;
  const deps = Object.keys({ ...(data.dependencies || {}), ...(data.peerDependencies || {}) })
    .filter((d) => usedByMap.has(d))
    .sort();
  const usedBy = (usedByMap.get(pkgName) || []).sort();
  const keyFiles = getKeyFiles(p.dir);
  const testScript = data.scripts?.test ? `pnpm --filter ${pkgName} test` : 'pnpm test';

  const hasReadme = fs.existsSync(path.join(p.dir, 'README.md'));
  const outName = hasReadme ? 'LISEZ-MOI-MAZZ.md' : 'README.md';
  const outPath = path.join(p.dir, outName);

  const lines = [];
  lines.push(`# ${pkgName}`);
  lines.push('');
  lines.push(`## RÔLE EN UNE PHRASE`);
  lines.push(desc);
  lines.push('');
  lines.push(`## À QUOI ÇA SERT (analogie)`);
  lines.push(analogyFor(p.relDir, p.kind));
  lines.push('');
  lines.push(`## FICHIERS CLÉS`);
  lines.push('');
  lines.push('| Fichier | Rôle |');
  lines.push('| :--- | :--- |');
  lines.push('| `package.json` | Identité du paquet, dépendances et scripts |');
  for (const kf of keyFiles) {
    lines.push(`| \`${kf}\` | Code source du module |`);
  }
  lines.push('');
  lines.push(`## DÉPEND DE`);
  lines.push(deps.length ? deps.map((d) => `- \`${d}\``).join('\n') : '- *(Aucune dépendance interne au monorepo)*');
  lines.push('');
  lines.push(`## UTILISÉ PAR`);
  lines.push(usedBy.length ? usedBy.map((u) => `- \`${u}\``).join('\n') : '- *(Point d\'entrée ou chargé dynamiquement par un bundle)*');
  lines.push('');
  lines.push(`## SI TU VEUX MODIFIER...`);
  lines.push('');
  lines.push('| Objectif | Fichier |');
  lines.push('| :--- | :--- |');
  lines.push(`| Comprendre les dépendances | \`${p.relDir}/package.json\` |`);
  if (keyFiles[0]) {
    lines.push(`| Modifier le comportement principal | \`${p.relDir}/${keyFiles[0]}\` |`);
  }
  lines.push('');
  lines.push(`## NE TOUCHE PAS SANS COMPRENDRE`);
  lines.push('- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.');
  lines.push('- Ne supprime pas les exports publics utilisés par d\'autres paquets.');
  lines.push('');
  lines.push(`## COMMENT TESTER`);
  lines.push('```powershell');
  lines.push(testScript);
  lines.push('pnpm run typecheck');
  lines.push('```');

  fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
  created++;
}

// Also handle services/mazz_control
const mcDir = path.join(ROOT, 'services', 'mazz_control');
if (fs.existsSync(mcDir)) {
  const outName = fs.existsSync(path.join(mcDir, 'README.md')) ? 'LISEZ-MOI-MAZZ.md' : 'README.md';
  const mcLines = [
    '# services/mazz_control (MAZZ Control Plane)',
    '',
    '## RÔLE EN UNE PHRASE',
    'Passerelle Python FastAPI (port 7070) qui unifie les modèles locaux, les GPU distants, les API externes et les quotas.',
    '',
    '## À QUOI ÇA SERT (analogie)',
    'C\'est le chef d\'orchestre en cuisine : il reçoit les commandes de l\'interface et décide quel fourneau (PC local, Kaggle, Modal ou API) prépare la réponse.',
    '',
    '## FICHIERS CLÉS',
    '',
    '| Fichier | Rôle |',
    '| :--- | :--- |',
    '| `app.py` | Serveur FastAPI principal, routes `/v1/*` et `/api/*` |',
    '| `routes_library.py` | Gestion de la bibliothèque de modèles et des backends |',
    '| `core/` | Logique interne (quotas SQLite, disjoncteur, secrets, llama-server) |',
    '| `compute/` | Envoi et exécution sur GPU distants (Kaggle, Modal) |',
    '',
    '## DÉPEND DE',
    '- Python `.venv` (`services/mazz_control/.venv`), FastAPI, httpx, uvicorn, SQLite.',
    '',
    '## UTILISÉ PAR',
    '- `packages/bundle/web-app/src/mazz-control-proxy.ts` (relais `/api/mazz-control/*`)',
    '- `apps/desktop/src/backend-controller.ts`',
    '',
    '## SI TU VEUX MODIFIER...',
    '',
    '| Objectif | Fichier |',
    '| :--- | :--- |',
    '| Changer le port 7070 | `services/mazz_control/app.py` (`MAZZ_PORT`) |',
    '| Ajouter une route API | `services/mazz_control/routes_library.py` ou nouveau `routes_*.py` |',
    '',
    '## NE TOUCHE PAS SANS COMPRENDRE',
    '- `core/secret_file.py` et `control.key` : protègent l\'accès local contre les sites web malveillants.',
    '',
    '## COMMENT TESTER',
    '```powershell',
    '.\\services\\mazz_control\\.venv\\Scripts\\python.exe -m pytest services/mazz_control/tests -q',
    '```',
  ];
  fs.writeFileSync(path.join(mcDir, outName), mcLines.join('\n') + '\n', 'utf8');
  created++;
}

console.log(`Generated ${created} package README/LISEZ-MOI-MAZZ files.`);
