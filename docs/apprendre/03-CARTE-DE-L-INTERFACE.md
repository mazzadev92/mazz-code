# 03 — Carte de l'interface (Shell React, Slots & Thème)

L'interface graphique de MAZZ CODE est construite avec **React** et organisée en **plugins UI** dans `packages/client/`.

---

## 1. Comment l'interface s'assemble : les Slots

Au lieu d'un seul gros fichier HTML rigide, l'interface utilise un système de **slots** (emplacements réservés dans la mise en page, gérés par `packages/client/ui-slots` et `packages/client/ui-layout`).

```mermaid
flowchart LR
  Layout["AppFrame (ui-layout)"] --> Left["Barre latérale gauche (ui-sidebar)"]
  Layout --> Center["Zone centrale (ui-chat / ui-conversation)"]
  Layout --> Right["Dock droit (ui-sidebar-right)"]
  Left --> Workspace["Espaces de travail (ui-workspace)"]
  Left --> Sessions["Sessions (ui-session)"]
  Right --> Files["Fichiers (ui-sidebar-files)"]
  Right --> Terminal["Terminal (ui-sidebar-terminal)"]
  Right --> Browser["Navigateur (ui-sidebar-browser)"]
  Right --> DocPreview["Aperçu doc (ui-sidebar-documentpreview)"]
```

Chaque plugin UI (`ui-*`) s'enregistre dans le bundle (`packages/bundle/web-app/src/index.ts`) et injecte ses boutons ou panneaux dans les slots de `AppFrame`.

---

## 2. Plugins UI principaux (`packages/client/`)

| Dossier | Rôle |
| :--- | :--- |
| `ui-theme` | Couleurs, polices, scrollbars, styles globaux |
| `ui-brand-official` | Marque MAZZ et scène 3D (`MazzHero3D.tsx`, `hero3d-renderer.ts`) |
| `ui-layout` | Structure en 3 colonnes (`AppFrame.tsx`), titre de fenêtre (`DocumentTitle.tsx`) |
| `ui-sidebar` | Barre latérale gauche (`HeaderLeadingControls.tsx`, épingles) |
| `ui-sidebar-right` | Dock droit rétractable (`SidebarRight.tsx`, `ExpandButton.tsx`) |
| `ui-workspace` | Liste des espaces de travail (`WorkspaceBrowser`) |
| `ui-chat` / `ui-conversation` | Fil de discussion, messages, réponses en streaming |
| `ui-settings` / `ui-settings-*` | Fenêtre des réglages (`ui-settings-general/SettingsRoot.tsx`, `ui-settings-models`, `ui-settings-account`, etc.) |
| `ui-model-selection` | Sélecteur de modèle |
| `ui-plan` / `ui-approval` | Affichage des plans et demandes de permission |
| `ui-tool` / `ui-trajectory` | Affichage des outils appelés par l'agent |

---

## 3. Système de design et CSS (`packages/client/ui-theme/src/styles/`)

Les styles globaux vivent dans `packages/client/ui-theme/src/styles/` :
- `design-platform.css` : définit la palette **MAZZ ÆNGENIUM** (Ivory & Stone en mode clair, Obsidian en mode sombre) via les variables `--dsw-static-*`, `--dsw-alias-*` et `--dsw-specific-*` (noms conservés pour la compatibilité entre tous les plugins UI).
- `base.css` : règles de base (box-sizing, corps de page, typographie).
- `brand-font.css` : chargement des polices locales (`Sora`, `Montserrat`, `JetBrains Mono` en `.woff2`).
- `focus.css` : anneaux de focus clavier (accessibilité).
- `scrollbar.css`, `corner-shape.css`, `shiki.css`, `onboarding.css`, `gradient-shadow-text.css`.

### Tokens MAZZ de référence (`04_DA_MAZZ_AENGENIUM.md`)

| Rôle | Token cible (`--mazz-*`) | Couleur |
| :--- | :--- | :--- |
| Fond absolu (`OBSIDIAN`) | `--mazz-surface-0` | `#090D0A` |
| Panneaux | `--mazz-surface-1` | `#0E1410` |
| Cartes / lignes | `--mazz-surface-2` | `#131B16` |
| Texte principal (`WHITE`) | `--mazz-text-primary` | `#F4F1EA` |
| Texte courant (`WARM_STONE`) | `--mazz-text-secondary` | `#D8CAB7` |
| Accent principal (`SAGE`) | `--mazz-accent` | `#94B89A` |
| Accent valeur (`CHAMPAGNE`) | `--mazz-value` | `#C9A57A` |
| Avertissement (`COPPER`) | `--mazz-warning` | `#A87D54` |
| Erreur | `--mazz-danger` | `#B4544A` |

> **Conseil** : pour modifier une couleur globalement sans casser les composants, modifie les variables dans `design-platform.css`, jamais les couleurs en dur dans chaque fichier `.module.css`.
