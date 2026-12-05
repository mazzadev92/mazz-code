# @deepseek-ai/dsh-client-ui-layout

## RÔLE EN UNE PHRASE
Shell plugin: three-column AppFrame with drag handles, ctx.layout viewing-state service (navigation + panels)

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/AppFrame.module.css` | Code source du module |
| `src/client/AppFrame.tsx` | Code source du module |
| `src/client/columns.ts` | Code source du module |
| `src/client/DocumentTitle.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/service.ts` | Code source du module |
| `src/client/shortcut-locales.ts` | Code source du module |
| `src/client/stores.ts` | Code source du module |
| `src/client/theme-presenter.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-layout/package.json` |
| Modifier le comportement principal | `packages/client/ui-layout/src/client/AppFrame.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
