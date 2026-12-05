# @deepseek-ai/dsh-client-ui-sidebar

## RÔLE EN UNE PHRASE
Sidebar plugin: session multi-level tree, search, grouping, state dots

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/HeaderLeadingControls.module.css` | Code source du module |
| `src/client/HeaderLeadingControls.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/panel-pins.ts` | Code source du module |
| `src/client/PanelIcon.tsx` | Code source du module |
| `src/client/scroll-handoff.ts` | Code source du module |
| `src/client/SidebarRoot.module.css` | Code source du module |
| `src/client/SidebarRoot.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar/src/client/contract/slots.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
