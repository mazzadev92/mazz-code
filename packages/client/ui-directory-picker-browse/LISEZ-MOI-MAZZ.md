# @deepseek-ai/dsh-client-ui-directory-picker-browse

## RÔLE EN UNE PHRASE
In-app directory browsing surface: the workspace directory-flow owner rendering the host's listing and creation primitives

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/DirectoryBrowser.module.css` | Code source du module |
| `src/client/DirectoryBrowser.tsx` | Code source du module |
| `src/client/flow.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-host-directory-picker-auto`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-directory-picker-browse/package.json` |
| Modifier le comportement principal | `packages/client/ui-directory-picker-browse/src/client/DirectoryBrowser.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
