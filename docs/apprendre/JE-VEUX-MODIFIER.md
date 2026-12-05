# Je veux modifier... (Guide d'orientation rapide)

Table de correspondance directe entre ton objectif et le fichier exact à ouvrir dans VS Code.

| # | Je veux changer... | Fichier exact | Comment tester | Risque |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Le nom du paquet racine (`dsh-root` -> `mazz-code`) | `package.json` | `pnpm run typecheck` | Faible |
| 2 | Le nom de la commande CLI (`dsh` -> `mazz`) | `apps/cli/package.json` + `apps/cli/src/bin.ts` | `pnpm run verify-cli-help` | Moyen |
| 3 | Le texte d'aide de `dsh --help` / `mazz --help` | `apps/cli/src/args.ts` + `packages/bundle/web-app/src/startup.ts` | `pnpm run gen-cli-help` | Faible |
| 4 | Le titre de la fenêtre Desktop Electron | `apps/desktop/src/main.ts` | `pnpm run typecheck` | Moyen |
| 5 | Le nom / `appId` de l'installeur Windows | `apps/desktop/electron-builder.config.mjs` | `pnpm run build:desktop` | Moyen |
| 6 | L'icône et le menu système (barre des tâches) | `apps/desktop/src/tray.ts` + `apps/desktop/build/` | Lancer `dev:desktop` | Faible |
| 7 | L'écran d'accueil au premier lancement | `apps/desktop/src/welcome-window.ts` | Lancer `dev:desktop` | Moyen |
| 8 | Le dossier de données utilisateur (`%USERPROFILE%\.mazz`) | `apps/desktop/src/paths.ts` | `pnpm test` | Élevé |
| 9 | L'adresse des mises à jour automatiques | `apps/desktop/src/update-configuration.ts` | `pnpm run typecheck` | Moyen |
| 10 | Le titre de l'onglet du navigateur Web | `apps/web/index.html` + `packages/client/ui-layout/src/client/DocumentTitle.tsx` | Ouvrir `:3080` | Faible |
| 11 | Le logo 3D (modèle `.glb`) | `apps/web/public/brand/3d/mazz-emblem.glb` + `packages/client/ui-brand-official/src/client/MazzHero3D.tsx` | Ouvrir `:3080` | Faible |
| 12 | Les couleurs de fond (`OBSIDIAN`, `FOREST`) | `packages/client/ui-theme/src/styles/` | Recharger `:3080` | Faible |
| 13 | Les polices et tailles de texte | `packages/client/ui-theme/src/styles/` | Recharger `:3080` | Faible |
| 14 | Les tokens CSS `--dsw-*` / `--mazz-*` | `packages/client/ui-theme/src/styles/` | Recharger `:3080` | Faible |
| 15 | **D-01** : Libellés tronqués dans les Réglages (« Plugins intégr… ») | `packages/client/ui-settings-general/src/client/SettingsRoot.module.css` + `SettingsRoot.tsx` | Zoom 125 % à 1366×768 | Faible |
| 16 | **D-02** : Titre « Espaces de travail » coupé dans la barre latérale | `packages/client/ui-workspace/src/client/rows/WorkspaceBrowser.module.css` | Zoom 125 % à 1366×768 | Faible |
| 17 | **D-03** : Bouton d'ouverture/fermeture du dock droit incohérent | `packages/client/ui-sidebar-right/src/client/ExpandButton.tsx` + `SidebarRight.tsx` | Tester desktop + mobile | Moyen |
| 18 | **D-04** : Bouton du logo qui duplique « Nouvelle session » | `packages/client/ui-sidebar/src/client/HeaderLeadingControls.tsx` | Lecteur d'écran / inspecteur | Faible |
| 19 | **D-05** : Erreur brute `WinError 10061` / `bash:` affichée dans Quotas | `services/mazz_control/app.py` + composant client Quotas | Couper réseau et tester | Moyen |
| 20 | **D-06** : Statut « En ligne » affiché avant la réponse réelle | `packages/bundle/web-app/src/mazz-control-proxy.ts` + UI Moteur | Lancer sans Control Plane | Moyen |
| 21 | **D-07** : Doublons « Draft 0.8B Chirurgical » / « Draft 0.8B » | `services/mazz_control/core/library.py` + `public_models.py` | `GET /api/library` | Moyen |
| 22 | **D-08** : Mention « DeepSeek Harness » dans `web --help` | `packages/bundle/web-app/src/startup.ts` | `node ... bin.ts web --help` | Faible |
| 23 | **D-09** : Identité résiduelle dans `README.md` | `README.md` | Lecture / `rg -i deepseek` | Faible |
| 24 | **D-10** : Dock droit vide qui garde une bordure | `packages/client/ui-sidebar-right/src/client/` + `ui-layout/src/client/AppFrame.tsx` | Fermer le dock et inspecter DOM | Faible |
| 25 | **D-11** : Messages d'erreur techniques non traduits | `packages/client/*/locale/*` + `services/mazz_control/` | Provoquer une erreur | Faible |
| 26 | **D-12** : Tailles d'icônes incohérentes | Composants `packages/client/ui-*` (`@phosphor-icons/react`) | Revue visuelle | Faible |
| 27 | Le port du serveur Web (actuellement `3080`) | `packages/bundle/web-app/src/startup.ts` (ou flag `--port`) | `node ... bin.ts web --port XXXX` | Faible |
| 28 | Le port du Control Plane Python (actuellement `7070`) | `services/mazz_control/app.py` (`MAZZ_PORT`) + `mazz-control-proxy.ts` | `curl http://127.0.0.1:XXXX/health` | Moyen |
| 29 | Le port du modèle local rapide / draft (actuellement `8081`) | `services/mazz_control/app.py` (`DRAFT_PORT`) | `python -m pytest` | Moyen |
| 30 | Le délai d'attente du proxy vers Control Plane (`1800 ms`) | `packages/bundle/web-app/src/mazz-control-proxy.ts` | `pnpm test` | Moyen |
| 31 | La liste des chemins autorisés par le proxy `/api/mazz-control` | `packages/bundle/web-app/src/mazz-control-proxy.ts` (`ALLOWED_EXACT_PATHS`, `ALLOWED_PREFIX_PATHS`) | `pnpm test` | Élevé |
| 32 | La file d'attente maximale du moteur local (`LOCAL_QUEUE_MAX = 3`) | `services/mazz_control/app.py` | `python -m pytest` | Moyen |
| 33 | Le timeout de génération sur CPU (`600 s`) | `services/mazz_control/app.py` (`UPSTREAM_TIMEOUT`) | Test sur requête longue | Moyen |
| 34 | La priorité des GPU distants (`colab`, `kaggle`, `modal`, `api`) | `services/mazz_control/app.py` (`REMOTE_PRIORITY`) | `python -m pytest` | Moyen |
| 35 | La gestion des quotas Kaggle / GPU | `services/mazz_control/core/quotas.py` + `core/quota_db.py` | `python -m pytest` | Élevé |
| 36 | Les plugins chargés dans l'application Web | `packages/bundle/web-app/src/index.ts` + `cordis.patch.yml` | Lancer `:3080` | Élevé |
| 37 | Le prompt système envoyé aux modèles par l'agent | `packages/core/system-prompt/src/` | `pnpm test` | Élevé |
| 38 | Le comportement de la boucle agentique (itérations, erreurs) | `packages/core/agent-loop/src/` | `pnpm test` | Élevé |
| 39 | Les outils disponibles pour l'agent (lecture, bash, édition) | `packages/core/tools/src/index.ts` | `pnpm test` | Élevé |
| 40 | La licence et les mentions légales (`LICENSE`, `EULA.md`, etc.) | `LICENSE`, `THIRD_PARTY_NOTICES.md`, `docs/legal/` | Vérifier depuis À propos | Faible |
| 41 | Les réglages VS Code du projet (exclusions, Todo Tree) | `.vscode/settings.json` | Recharger VS Code | Faible |
| 42 | Les commandes rapides VS Code (tâches en français) | `.vscode/tasks.json` | `Ctrl+Shift+P` -> Run Task | Faible |
