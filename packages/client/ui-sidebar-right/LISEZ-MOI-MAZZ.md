# @deepseek-ai/dsh-client-ui-sidebar-right

## RÔLE EN UNE PHRASE
Right Sidebar: the docking surface's session-bound state, its panel and header expand control, and the navigation service over it

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/contract/params.ts` | Code source du module |
| `src/client/contract/seed.ts` | Code source du module |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/focus.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/labels.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/persistence.ts` | Code source du module |
| `src/client/service.ts` | Code source du module |
| `src/client/session-view.ts` | Code source du module |
| `src/client/session-views.ts` | Code source du module |
| `src/client/shell/close-focus.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar-right/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar-right/src/client/contract/params.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
