# Parcours P1 — Identité et nettoyage (Phase 1 du plan)

Objectif : faire disparaître toute trace visible du produit d'origine et installer l'identité **MAZZ CODE** / **MAZZ ÆNGENIUM**.

---

## Fiche P1.1 — Renommer le paquet racine
- **Objectif** : Changer le nom du projet racine de `@deepseek-ai/dsh-root` vers `mazz-code`.
- **Pourquoi** : C'est la carte d'identité principale affichée dans les journaux `pnpm` et les outils de build.
- **Fichier exact** : [package.json](file:///D:/MAZZ%20AEI%20CODE/mazz-code/package.json#L1-L5)
- **Avant** :
  ```json
  "name": "@deepseek-ai/dsh-root",
  ```
- **Après** :
  ```json
  "name": "mazz-code",
  ```
- **Étapes dans VS Code** : Ouvre `package.json`, remplace la ligne 2, sauvegarde (`Ctrl+S`).
- **Commande de test** : `pnpm run typecheck`
- **Résultat attendu** : Passe sans erreur.
- **Comment annuler** : `git restore package.json`
- **Piège fréquent** : Oublier la virgule à la fin de la ligne ou supprimer un guillemet.

---

## Fiche P1.2 — Réécrire le README principal
- **Objectif** : Remplacer le `README.md` d'origine par la présentation officielle de **MAZZ CODE**.
- **Pourquoi** : C'est la première page lue par quiconque ouvre le dépôt.
- **Fichier exact** : [README.md](file:///D:/MAZZ%20AEI%20CODE/mazz-code/README.md)
- **Avant** : Mentionne le produit d'origine.
- **Après** : Présente MAZZ CODE, MAZZ ÆNGENIUM, l'installation locale et les commandes `mazz`.
- **Commande de test** : `rg -i "deepseek|harness" README.md`
- **Résultat attendu** : Aucun résultat.
- **Comment annuler** : `git restore README.md`

---

## Fiche P1.3 — Réécrire l'aide CLI (`web --help` et `--help`)
- **Objectif** : Supprimer « Serve the DeepSeek Harness browser UI. » et les exemples `dsh`.
- **Fichiers exacts** :
  - [packages/bundle/web-app/src/startup.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/startup.ts#L59-L80)
  - `apps/cli/src/args.ts`
- **Avant** (`startup.ts` ligne 61-62) :
  ```ts
  .name('dsh --profile web')
  .description('Serve the DeepSeek Harness browser UI.')
  ```
- **Après** :
  ```ts
  .name('mazz --profile web')
  .description('Lance l’interface web de MAZZ CODE.')
  ```
- **Commande de test** : `pnpm run gen-cli-help ; pnpm run verify-cli-help`
- **Résultat attendu** : Les deux commandes passent sans erreur.
- **Comment annuler** : `git restore packages/bundle/web-app/src/startup.ts apps/cli/src/args.ts`
- **Piège fréquent** : Modifier uniquement l'aide générée sans modifier le source `.ts`, puis voir `verify-cli-help` échouer.

---

## Fiche P1.4 — Renommer la commande CLI `dsh` -> `mazz`
- **Objectif** : Permettre de lancer l'outil avec `mazz` au lieu de `dsh`.
- **Fichiers exacts** :
  - [apps/cli/package.json](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/cli/package.json#L14-L16)
  - [apps/cli/src/bin.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/cli/src/bin.ts#L26-L74)
- **Avant** (`apps/cli/package.json` ligne 14-16) :
  ```json
  "bin": {
    "dsh": "lib/bin.js"
  },
  ```
- **Après** :
  ```json
  "bin": {
    "mazz": "lib/bin.js"
  },
  ```
- **Commande de test** : `pnpm run build:lib ; pnpm run typecheck`
- **Comment annuler** : `git restore apps/cli/package.json apps/cli/src/bin.ts`
- **Piège fréquent** : Renommer le package `@deepseek-ai/dsh` trop tôt avant d'avoir mis à jour les imports dans tout le monorepo (voir doc `11`).

---

## Fiche P1.5 — Titre de fenêtre et `appId` Desktop
- **Objectif** : Afficher « MAZZ CODE » dans la barre de titre Electron et configurer l'`appId` dans `electron-builder`.
- **Fichiers exacts** :
  - [apps/desktop/src/main.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/src/main.ts)
  - [apps/desktop/electron-builder.config.mjs](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/electron-builder.config.mjs) (et `apps/desktop/scripts/electron-builder-config.mjs`)
  - [packages/client/ui-layout/src/client/DocumentTitle.tsx](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/client/ui-layout/src/client/DocumentTitle.tsx)
- **Commande de test** : `pnpm run typecheck`
- **Comment annuler** : `git restore apps/desktop/`

---

## Fiche P1.6 à P1.12 — Icônes, Locales, À propos, Licences et Assets
- **P1.6 Icônes** : Placer `.ico` et `.png` dans `apps/desktop/build/`.
- **P1.7 Locales** : Nettoyer `packages/client/*/locale/*` (réécrire en français MAZZ).
- **P1.8 À propos** : Mettre à jour `ui-settings-account` ou section dédiée avec version, éditeur **MAZZ ÆNGENIUM** et liens légaux.
- **P1.9 Vérification identité** : Lancer la tâche VS Code **« Vérifier l'identité »** (`rg -i "deepseek|harness|\bdsh\b" apps/cli apps/desktop packages/client --glob "!*.map"`).
- **P1.10 & P1.11 Licences et juridique** : Remplacer `LICENSE` par la licence propriétaire MAZZ (`22 §2.1`), conserver la notice MIT héritée dans `THIRD_PARTY_NOTICES.md`, créer `docs/legal/EULA.md`, `PRIVACY.md`, `LEGAL_NOTICE.md`.
- **P1.12 Assets de marque** : Importer les assets depuis `D:\AENGENIUM website` vers `apps/web/public/brand/` sans copier de code source du site.
