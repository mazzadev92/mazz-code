# @deepseek-ai/dsh-api-session-controller

## RÔLE EN UNE PHRASE
Session Remote commands, cold reads, and live control transport

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/agent.ts` | Code source du module |
| `src/archived-session-gate.ts` | Code source du module |
| `src/assistant-stream.ts` | Code source du module |
| `src/catalog.ts` | Code source du module |
| `src/client/contract/events.ts` | Code source du module |
| `src/client/contract/session.ts` | Code source du module |
| `src/client/contract/sessions.ts` | Code source du module |
| `src/client/contract/snapshot.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/ordered-baseline.ts` | Code source du module |
| `src/client/scope.ts` | Code source du module |
| `src/client/session-wire-event.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-default-model`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-api-gateway`
- `@deepseek-ai/dsh-attachment`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-client-file-upload`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-credentials`
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-file-reference`
- `@deepseek-ai/dsh-fs`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-native-command`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-persistence`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-session-projection-cache`
- `@deepseek-ai/dsh-session-query`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-settings`
- `@deepseek-ai/dsh-skill`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-typert-registry`
- `@deepseek-ai/dsh-util-time`
- `@deepseek-ai/dsh-util-values`
- `@deepseek-ai/dsh-util-workspace-path`
- `@deepseek-ai/dsh-working-directory`
- `@deepseek-ai/dsh-workspace`

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/session-controller/package.json` |
| Modifier le comportement principal | `packages/api/session-controller/src/agent.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
