# @deepseek-ai/dsh-client-ui-permission-presets

## RÔLE EN UNE PHRASE
Permission surfaces: a new-session default in General settings and a current-session /permission popup over the permissions projection

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/catalog.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/PermissionRow.module.css` | Code source du module |
| `src/client/PermissionRow.tsx` | Code source du module |
| `src/client/PermissionSelect.module.css` | Code source du module |
| `src/client/PermissionSelect.tsx` | Code source du module |
| `src/client/presentation.ts` | Code source du module |
| `src/client/settings-store.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-permission-presets/package.json` |
| Modifier le comportement principal | `packages/client/ui-permission-presets/src/client/catalog.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
