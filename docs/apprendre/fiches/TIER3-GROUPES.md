# Fiches externes — Fichiers Tier 3 (non modifiables par commentaire)

Les fichiers **Tier 3** ne doivent jamais recevoir de commentaires internes (soit parce que leur format l'interdit comme le JSON, soit parce qu'ils sont générés ou servent de tests/traductions). Cette fiche explique leur rôle et comment les modifier proprement.

---

## 1. Fichiers JSON (`package.json`, `tsconfig*.json`, `.oxlintrc.json`)
- **Rôle** : Déclarent la configuration d'un paquet, ses dépendances, les règles TypeScript ou les règles de lint.
- **Pourquoi pas de commentaire** : Le format JSON standard refuse `//` et `/* */` (cela fait planter `node` ou `pnpm`).
- **Comment modifier** : Change uniquement la valeur entre guillemets (par exemple `"name"` dans `package.json`). Vérifie toujours qu'il n'y a pas de virgule en trop avant `}`.

## 2. Traductions et locales (`packages/client/*/locale/*`)
- **Rôle** : Contiennent les textes affichés à l'écran dans chaque langue.
- **Comment modifier** : Garde exactement la clé de gauche, modifie uniquement le texte à droite. Vérifie ensuite avec `pnpm run typecheck`.

## 3. Tests automatisés (`*.test.ts`, `*.spec.ts`, `**/tests/**`)
- **Rôle** : Vérifient automatiquement que les fonctions du projet se comportent comme prévu.
- **Comment modifier** : Ne les modifie pas pendant l'annotation. Pour les lancer : `pnpm test` (ou un seul fichier avec `pnpm exec vitest run <chemin>`).

## 4. Assets visuels (`apps/web/public/`, `.svg`, `.woff2`, `.glb`)
- **Rôle** : Images, polices de caractères, icônes et modèle 3D (`mazz-emblem.glb`).
- **Comment modifier** : Remplace le fichier binaire par la nouvelle version en conservant le même nom si un composant le référence.

## 5. Fichiers générés (`docs/`, aides CLI générées)
- **Rôle** : Documentation ou aides générées par des scripts (`pnpm run gen-cli-help`).
- **Comment modifier** : Modifie toujours le fichier source (`.ts`), puis relance le script générateur.
