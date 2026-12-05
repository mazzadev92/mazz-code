# @deepseek-ai/dsh-api-remotes

## RÔLE EN UNE PHRASE
Remote BFF assembly for application-selected Host capabilities

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/index.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/remote-events.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/remotes/package.json` |
| Modifier le comportement principal | `packages/api/remotes/src/client/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
