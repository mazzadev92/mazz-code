# @deepseek-ai/dsh-client-ui-sidebar-files

## RÔLE EN UNE PHRASE
The workspace files page and one workspace directory tree per pane beside docked and floating file previews, listed lazily over the workspaceFiles Remote namespace

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/definition.tsx` | Code source du module |
| `src/client/directory-node.ts` | Code source du module |
| `src/client/face.ts` | Code source du module |
| `src/client/FileNavigator.tsx` | Code source du module |
| `src/client/FilesBody.module.css` | Code source du module |
| `src/client/FilesBody.tsx` | Code source du module |
| `src/client/FilesTitle.tsx` | Code source du module |
| `src/client/FileTree.module.css` | Code source du module |
| `src/client/FileTree.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/navigator-layout.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar-files/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar-files/src/client/definition.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
