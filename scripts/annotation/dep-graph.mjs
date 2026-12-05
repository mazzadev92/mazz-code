import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const OUT_FILE = path.join(ROOT, 'docs', 'apprendre', '01-GRAPHE-DES-PAQUETS.md');

function findPackageJsons() {
  const results = [];
  const appsDir = path.join(ROOT, 'apps');
  if (fs.existsSync(appsDir)) {
    for (const d of fs.readdirSync(appsDir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const pj = path.join(appsDir, d.name, 'package.json');
      if (fs.existsSync(pj)) results.push({ layer: 'apps', relDir: `apps/${d.name}`, pj });
    }
  }

  const pkgsDir = path.join(ROOT, 'packages');
  if (fs.existsSync(pkgsDir)) {
    for (const cat of fs.readdirSync(pkgsDir, { withFileTypes: true })) {
      if (!cat.isDirectory()) continue;
      const catDir = path.join(pkgsDir, cat.name);
      for (const pkg of fs.readdirSync(catDir, { withFileTypes: true })) {
        if (!pkg.isDirectory()) continue;
        const pj = path.join(catDir, pkg.name, 'package.json');
        if (fs.existsSync(pj)) {
          const known = new Set(['bundle', 'api', 'core', 'host', 'llm', 'client']);
          const layer = known.has(cat.name) ? cat.name : 'autres';
          results.push({ layer, relDir: `packages/${cat.name}/${pkg.name}`, pj });
        }
      }
    }
  }
  return results;
}

const entries = findPackageJsons();
const pkgByName = new Map();
const idByName = new Map();

function toMermaidId(name) {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}

for (const e of entries) {
  const data = JSON.parse(fs.readFileSync(e.pj, 'utf8'));
  if (!data.name) continue;
  pkgByName.set(data.name, { ...e, data });
  idByName.set(data.name, toMermaidId(data.name));
}

const layers = ['apps', 'bundle', 'api', 'core', 'host', 'llm', 'client', 'autres'];
const byLayer = new Map(layers.map((l) => [l, []]));
const edges = [];

for (const [name, info] of pkgByName.entries()) {
  byLayer.get(info.layer).push(info);
  const allDeps = {
    ...(info.data.dependencies || {}),
    ...(info.data.peerDependencies || {}),
  };
  for (const depName of Object.keys(allDeps)) {
    if (pkgByName.has(depName) && depName !== name) {
      edges.push({ from: name, to: depName, fromLayer: info.layer, toLayer: pkgByName.get(depName).layer });
    }
  }
}

const md = [];
md.push('# 01 — Graphe des paquets (généré automatiquement)');
md.push('');
md.push(`Généré par \`scripts/annotation/dep-graph.mjs\` à partir de **${pkgByName.size}** \`package.json\` du monorepo (**${edges.length}** dépendances internes).`);
md.push('');
md.push('## Vue par couche');
md.push('');
md.push('| Couche | Nombre de paquets | Rôle principal |');
md.push('| :--- | ---: | :--- |');
const layerRoles = {
  apps: 'Points d\'entrée exécutables (CLI, Desktop Electron, Web)',
  bundle: 'Assemblage de plugins pour former un produit',
  api: 'Contrôleurs et passerelle interne',
  core: 'Boucle agentique, outils, sessions, prompt système',
  host: 'Serveur web, hôte local, runtime',
  llm: 'Adaptateurs de modèles et fournisseurs IA',
  client: 'Interface utilisateur React, thème et plugins UI',
  autres: 'Utilitaires partagés, fichiers, terminal, MCP, sandbox, etc.',
};
for (const l of layers) {
  md.push(`| **${l}** | ${byLayer.get(l).length} | ${layerRoles[l]} |`);
}

md.push('');
md.push('## Diagramme Mermaid (couches `apps`, `bundle`, `api`, `core`, `host`, `llm`)');
md.push('');
md.push('> Note : la couche `client` et `autres` contiennent de nombreux paquets ; les graphes détaillés par couche sont listés ci-dessous pour rester lisibles.');
md.push('');
md.push('```mermaid');
md.push('flowchart LR');
for (const l of ['apps', 'bundle', 'api', 'core', 'host', 'llm']) {
  const list = byLayer.get(l);
  if (list.length === 0) continue;
  md.push(`  subgraph ${l}`);
  for (const info of list) {
    const id = idByName.get(info.data.name);
    const shortLabel = info.relDir.replace(/^(apps|packages\/[^/]+)\//, '');
    md.push(`    ${id}["${shortLabel}"]`);
  }
  md.push('  end');
}
const mainLayers = new Set(['apps', 'bundle', 'api', 'core', 'host', 'llm']);
for (const edge of edges) {
  if (mainLayers.has(edge.fromLayer) && mainLayers.has(edge.toLayer)) {
    md.push(`  ${idByName.get(edge.from)} --> ${idByName.get(edge.to)}`);
  }
}
md.push('```');
md.push('');
md.push('## Inventaire complet des paquets et dépendances internes');
md.push('');
for (const l of layers) {
  const list = byLayer.get(l).sort((a, b) => a.relDir.localeCompare(b.relDir));
  if (list.length === 0) continue;
  md.push(`### Couche \`${l}\` (${list.length})`);
  md.push('');
  md.push('| Paquet | Dossier | Dépendances internes |');
  md.push('| :--- | :--- | :--- |');
  for (const info of list) {
    const deps = edges
      .filter((e) => e.from === info.data.name)
      .map((e) => `\`${e.to}\``)
      .sort()
      .join(', ') || '*(aucune)*';
    md.push(`| \`${info.data.name}\` | \`${info.relDir}\` | ${deps} |`);
  }
  md.push('');
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, md.join('\n').trimEnd() + '\n', 'utf8');
console.log(`Dep graph generated: ${pkgByName.size} packages, ${edges.length} internal edges.`);
