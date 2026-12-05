# @deepseek-ai/dsh-client-ui-plugin-manager

## RÔLE EN UNE PHRASE
Plugin management for the dsh web client: the sidebar Plugins panel installs, enables, disables, retries, and composes installed plugin packages

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/BundleDetailSection.tsx` | Code source du module |
| `src/client/config-ledger.ts` | Code source du module |
| `src/client/detail-store.ts` | Code source du module |
| `src/client/header-scroll.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/manager-store.ts` | Code source du module |
| `src/client/navigation-store.ts` | Code source du module |
| `src/client/PluginManagerPage.module.css` | Code source du module |
| `src/client/PluginManagerPage.tsx` | Code source du module |
| `src/client/PluginRefreshToast.tsx` | Code source du module |
| `src/client/PluginsPanelIcon.tsx` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-plugin-manager/package.json` |
| Modifier le comportement principal | `packages/client/ui-plugin-manager/src/client/BundleDetailSection.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
