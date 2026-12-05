# Suivi de l'annotation et de l'environnement MAZZ CODE

Branche de travail : `docs/annotated` (créée depuis `main`).

## Environnement vérifié (Phase A4)

| Outil | Version détectée | Exigence (`package.json`) | Statut |
| :--- | :--- | :--- | :--- |
| Node.js | `v24.22.1` | `>=24.9.0` | OK |
| pnpm | `11.28.5` | `pnpm@11.28.5` | OK |
| Python | `3.15.1` | — | OK |
| Git | `2.54.0.windows.1` | — | OK |

Ports `3080` et `7070` : libres lors de la vérification initiale.

## État des phases (A à H)

| Phase | Description | Statut | Notes |
| :--- | :--- | :--- | :--- |
| **A** | Sécuriser l'état Git et vérifier l'environnement | **fait** | Branche `docs/annotated` créée, versions confirmées, ports libres. |
| **B** | Inventaire et classement (Tiers 1, 2, 3, X) | **fait** | `inventaire.csv`, `inventaire.md` (30 529 fichiers), `TIER1.md` (141 fichiers). |
| **C** | Environnement VS Code et état de base | **fait (partiel sur Vitest)** | Workspace, `.vscode/`, `setup-windows.ps1`, `ETAT-DE-BASE.md` (`typecheck` 5/5 OK, `lint` OOM `tsgolint`, `pnpm test` partiel). |
| **D** | Cartes d'architecture et README paquets | **fait** | `00` à `03`, `dep-graph.mjs` (388 paquets), 114 `README`/`LISEZ-MOI-MAZZ.md`. |
| **E** | Glossaire, recettes et guide d'erreurs | **fait** | `GLOSSAIRE.md`, `COMMENT-FAIRE.md`, `JE-VEUX-MODIFIER.md` (42 entrées), `LIRE-UNE-ERREUR.md` (15 erreurs). |
| **F** | Parcours de travail à la main et marqueurs | **fait (P0-P1 complets, P2-P9 planifiés)** | `PARCOURS/P0`, `P1`, `P2-A-P9-PLAN.md`, `MARQUEURS.md`. |
| **G** | Annotation du code par lots (Tier 1 puis Tier 2) | **en cours** | **Lot 1 fait** (8), **Lot 2 fait** (2 marqueurs UI CSS), **Lot 3 fait** (10), **Lot 4 fait** (11), **Lot 5 fait** (1 - main.ts), **Lot 6 fait** (8 - UI layout), **Lot 7 fait** (10 - UI sidebar), **Lot 8 fait** (18 - UI sidebar-right), **Lot 9 fait** (11 - settings/workspace/theme), **Lot 10 fait** (17 - brand-official, agent-loop, system-prompt, tools, webserver), **Lot 11 fait** (12 - UI sidebar-right restants). Total annoté : 107 / 141. |
| **H** | Contrôle qualité final et guide de démarrage | **partiel** | `COUVERTURE.md`, `LIRE-EN-PREMIER.md`, `PROBLEMES-OBSERVES.md`, `QUESTIONS-OUVERTES.md` créés ; à finaliser après Phase G. |

## Lots d'annotation (Phase G)

### Lot 1 — Identité P1 & Entrées CLI / Desktop / UI (8 fichiers Tier 1) — **fait**
1. `apps/cli/src/bin.ts`
2. `apps/desktop/electron-builder.config.mjs`
3. `apps/desktop/src/paths.ts`
4. `apps/desktop/src/settings.ts`
5. `apps/desktop/src/host-protocol.ts`
6. `packages/bundle/web-app/src/startup.ts`
7. `packages/client/ui-layout/src/client/DocumentTitle.tsx`
8. `packages/client/ui-brand-official/src/client/Brand.tsx`

Vérification Lot 1 : `verify-comments-only.mjs` OK (8/8), `pnpm run typecheck` OK (5/5).

### Lot 2 — Marqueurs UI D-01 et D-02 (2 fichiers CSS Tier 1) — **fait**
1. `packages/client/ui-settings-general/src/client/SettingsRoot.module.css`
2. `packages/client/ui-workspace/src/client/rows/WorkspaceBrowser.module.css`

### Lot 3 — Desktop IPC/Settings/Updates/Welcome + Web-App (10 fichiers Tier 1) — **fait**
1. `apps/desktop/src/ipc.ts`
2. `apps/desktop/src/settings-file.ts`
3. `apps/desktop/src/update-channel.ts`
4. `apps/desktop/src/update-error.ts`
5. `apps/desktop/src/update-window.ts`
6. `apps/desktop/src/welcome-api.ts`
7. `apps/desktop/src/welcome-window.ts`
8. `apps/desktop/src/backend-controller.ts`
9. `packages/bundle/web-app/src/index.ts`
10. `packages/bundle/web-app/src/mazz-control-proxy.ts`

### Lot 4 — Desktop Host-process + Updates + Welcome-backend (11 fichiers Tier 1) — **fait**
1. `apps/desktop/src/host-process.ts`
2. `apps/desktop/src/update-attention.ts`
3. `apps/desktop/src/update-cleanup-log.ts`
4. `apps/desktop/src/update-configuration.ts`
5. `apps/desktop/src/update-coordinator.ts`
6. `apps/desktop/src/update-dialog.ts`
7. `apps/desktop/src/update-journal.ts`
8. `apps/desktop/src/update-overlay.ts`
9. `apps/desktop/src/update-presentation.ts`
10. `apps/desktop/src/update-schedule.ts`
11. `apps/desktop/src/welcome-backend.ts`

### Lot 5 — main.ts (1 fichier Tier 1, 1633 lignes) — **fait**
30. `apps/desktop/src/main.ts` — cœur du processus principal Electron

### Lot 6 — UI layout (8 fichiers Tier 1) — **fait**
31. `packages/client/ui-layout/src/client/AppFrame.tsx`
32. `packages/client/ui-layout/src/client/AppFrame.module.css`
33. `packages/client/ui-layout/src/client/columns.ts`
34. `packages/client/ui-layout/src/client/service.ts`
35. `packages/client/ui-layout/src/client/stores.ts`
36. `packages/client/ui-layout/src/client/theme-presenter.ts`
37. `packages/client/ui-layout/src/client/shortcut-locales.ts`
38. `packages/client/ui-layout/src/client/index.ts`

Vérification Lot 6 : `verify-comments-only.mjs` OK (40/40), `pnpm run typecheck` OK (5/5).

### Lot 7 — UI sidebar (10 fichiers Tier 1) — **fait**
39. `packages/client/ui-sidebar/src/client/contract/slots.ts`
40. `packages/client/ui-sidebar/src/client/HeaderLeadingControls.tsx`
41. `packages/client/ui-sidebar/src/client/HeaderLeadingControls.module.css`
42. `packages/client/ui-sidebar/src/client/index.ts`
43. `packages/client/ui-sidebar/src/client/locales.ts`
44. `packages/client/ui-sidebar/src/client/panel-pins.ts`
45. `packages/client/ui-sidebar/src/client/PanelIcon.tsx`
46. `packages/client/ui-sidebar/src/client/scroll-handoff.ts`
47. `packages/client/ui-sidebar/src/client/SidebarRoot.tsx`

Vérification Lot 7 : `verify-comments-only.mjs` OK (49/49), `pnpm run typecheck` OK (5/5).

### Lot 8 — UI sidebar-right (18 fichiers Tier 1) — **fait**
49. `packages/client/ui-sidebar-right/src/client/contract/params.ts`
50. `packages/client/ui-sidebar-right/src/client/contract/seed.ts`
51. `packages/client/ui-sidebar-right/src/client/focus.ts`
52. `packages/client/ui-sidebar-right/src/client/index.ts`
53. `packages/client/ui-sidebar-right/src/client/labels.ts`
54. `packages/client/ui-sidebar-right/src/client/locales.ts`
55. `packages/client/ui-sidebar-right/src/client/persistence.ts`
56. `packages/client/ui-sidebar-right/src/client/service.ts`
57. `packages/client/ui-sidebar-right/src/client/session-view.ts`
58. `packages/client/ui-sidebar-right/src/client/session-views.ts`
59. `packages/client/ui-sidebar-right/src/client/shell/close-focus.ts`
60. `packages/client/ui-sidebar-right/src/client/shell/ExpandButton.tsx`
61. `packages/client/ui-sidebar-right/src/client/shell/flash.ts`
62. `packages/client/ui-sidebar-right/src/client/shell/RightbarRoot.tsx`
63. `packages/client/ui-sidebar-right/src/client/shell/SidebarRight.tsx`
64. `packages/client/ui-sidebar-right/src/client/shell/TabMenuContent.tsx`
65. `packages/client/ui-sidebar-right/src/client/shortcuts.ts`
66. `packages/client/ui-sidebar-right/src/client/stores.ts`

Vérification Lot 8 : `verify-comments-only.mjs` OK (68/68), `pnpm run typecheck` OK (5/5).

### Lot 9 — Settings, Workspace, Theme (11 fichiers Tier 1) — **fait**
68. `packages/client/ui-settings-general/src/client/SettingsRoot.tsx`
69. `packages/client/ui-workspace/src/client/rows/WorkspaceBrowser.tsx`
70. `packages/client/ui-theme/src/styles/base.css`
71. `packages/client/ui-theme/src/styles/brand-font.css`
72. `packages/client/ui-theme/src/styles/corner-shape.css`
73. `packages/client/ui-theme/src/styles/design-platform.css`
74. `packages/client/ui-theme/src/styles/focus.css`
75. `packages/client/ui-theme/src/styles/gradient-shadow-text.css`
76. `packages/client/ui-theme/src/styles/onboarding.css`
77. `packages/client/ui-theme/src/styles/scrollbar.css`
78. `packages/client/ui-theme/src/styles/shiki.css`

Vérification Lot 9 : `verify-comments-only.mjs` OK (79/79), `pnpm run typecheck` OK (5/5).

### Lot 10 — Brand-official, agent-loop, system-prompt, tools, webserver (17 fichiers Tier 1) — **fait**
79. `packages/client/ui-brand-official/src/client/Brand.module.css`
80. `packages/client/ui-brand-official/src/client/hero3d-renderer.ts`
81. `packages/client/ui-brand-official/src/client/index.ts`
82. `packages/client/ui-brand-official/src/client/MazzHero3D.module.css`
83. `packages/client/ui-brand-official/src/client/MazzHero3D.tsx`
84. `packages/client/ui-brand-official/src/css-modules.d.ts`
85. `packages/client/ui-brand-official/src/index.ts`
86. `packages/core/agent-loop/src/agent.ts`
87. `packages/core/agent-loop/src/assistant-stream.ts`
88. `packages/core/agent-loop/src/constants.ts`
89. `packages/core/agent-loop/src/inbox.ts`
90. `packages/core/agent-loop/src/index.ts`
91. `packages/core/agent-loop/src/runtime-context.ts`
92. `packages/core/system-prompt/src/index.ts`
93. `packages/core/tools/src/index.ts`
94. `packages/host/webserver/src/index.ts`
95. `packages/host/webserver/src/injections.ts`

Vérification Lot 10 : `verify-comments-only.mjs` OK (96/96), `pnpm run typecheck` OK (5/5).

### Lot 11 — UI sidebar-right restants (12 fichiers Tier 1) — **fait**
96. `packages/client/ui-sidebar-right/src/client/tab-domain.ts`
97. `packages/client/ui-sidebar-right/src/client/tab-info.ts`
98. `packages/client/ui-sidebar-right/src/client/tab-inventory.ts`
99. `packages/client/ui-sidebar-right/src/client/tab-registry.ts`
100. `packages/client/ui-sidebar-right/src/client/tabs/guide/definition.ts`
101. `packages/client/ui-sidebar-right/src/client/tabs/guide/guide-pins.ts`
102. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideBody.module.css`
103. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideBody.tsx`
104. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideMoreIcon.tsx`
105. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideTitle.tsx`
106. `packages/client/ui-sidebar-right/src/client/shell/ExpandButton.module.css`
107. `packages/client/ui-sidebar-right/src/client/shell/SidebarRight.module.css`

Vérification Lot 11 : `verify-comments-only.mjs` OK (108/108), `pnpm run typecheck` OK (5/5).

## Fichiers restants (Tier 1 : 34 restants / 141)
Voir la liste complète dans `docs/apprendre/TIER1.md` (hors les 107 fichiers des Lots 1 à 11).

## Fichiers en ANNOTATION PARTIELLE

*Aucun.*

## PROCHAINE ACTION

Exécuter le **Lot 12 (Phase G)** : annoter `services/mazz_control/` — 31 fichiers Python (app.py, compute/*, core/*, routes_*.py), puis lancer `verify-comments-only.mjs` + `typecheck` et commiter `docs(annot): lot 12 - mazz_control Python`.
