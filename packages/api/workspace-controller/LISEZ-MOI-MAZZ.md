# @deepseek-ai/dsh-api-workspace-controller

## RÔLE EN UNE PHRASE
Workspace Remote commands and reconnect-safe state transport

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/index.ts` | Code source du module |
| `src/client/model.ts` | Code source du module |
| `src/client/service.ts` | Code source du module |
| `src/commands.ts` | Code source du module |
| `src/default-directory.ts` | Code source du module |
| `src/default-workspace.ts` | Code source du module |
| `src/directory-picker.ts` | Code source du module |
| `src/feed.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-api-gateway`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-host-directory-picker`
- `@deepseek-ai/dsh-native-command`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-storage-domain`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-workspace`

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/workspace-controller/package.json` |
| Modifier le comportement principal | `packages/api/workspace-controller/src/client/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
