# @deepseek-ai/dsh-api-workspace-files

## RÔLE EN UNE PHRASE
Workspace file service and Client resource provider: bounded reads, directory listing, and live metadata over the workspaceFiles Remote namespace

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/changes.ts` | Code source du module |
| `src/client/change-feed.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/provider.ts` | Code source du module |
| `src/client/remote.ts` | Code source du module |
| `src/client/types.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/search.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-util-ripgrep`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/workspace-files/package.json` |
| Modifier le comportement principal | `packages/api/workspace-files/src/changes.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
