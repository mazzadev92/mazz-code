# @deepseek-ai/dsh-api-gateway

## RÔLE EN UNE PHRASE
Typert Remote Host dispatcher and Client API endpoint

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/access.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/journal-stream.ts` | Code source du module |
| `src/client/remote-events.ts` | Code source du module |
| `src/client/remote-stream.ts` | Code source du module |
| `src/client/snapshot-stream.ts` | Code source du module |
| `src/client/stream-client.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/remote-error-codes.ts` | Code source du module |
| `src/stream-protocol.ts` | Code source du module |
| `src/stream-server.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-api-workspace-controller`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-desktop`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/gateway/package.json` |
| Modifier le comportement principal | `packages/api/gateway/src/access.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
