# @deepseek-ai/dsh-agent-loop

## RÔLE EN UNE PHRASE
The concrete agent loop plugin for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/agent.ts` | Code source du module |
| `src/assistant-stream.ts` | Code source du module |
| `src/constants.ts` | Code source du module |
| `src/inbox.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/runtime-context.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-persistence`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-sdk-minimal`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/agent-loop/package.json` |
| Modifier le comportement principal | `packages/core/agent-loop/src/agent.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
