# @deepseek-ai/dsh-client-ui-open-in-app

## RÔLE EN UNE PHRASE
Session application submenus and native opening controls for directories and previewed files

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/applications.ts` | Code source du module |
| `src/client/context-menus.tsx` | Code source du module |
| `src/client/controller.ts` | Code source du module |
| `src/client/file-applications.ts` | Code source du module |
| `src/client/FileRouteAction.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/open-path.ts` | Code source du module |
| `src/client/open-toast.tsx` | Code source du module |
| `src/client/OpenInAppAction.tsx` | Code source du module |
| `src/client/OpenPathAction.tsx` | Code source du module |
| `src/client/OpenPathEmptyAction.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-open-in-app/package.json` |
| Modifier le comportement principal | `packages/client/ui-open-in-app/src/client/applications.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
