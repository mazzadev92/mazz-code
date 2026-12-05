# @deepseek-ai/dsh-tool-executor-ptc

## RÔLE EN UNE PHRASE
PTC program execution, tool bindings, and generated SDK prompts

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client.ts` | Code source du module |
| `src/config.ts` | Code source du module |
| `src/errors.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/ptc-calls.ts` | Code source du module |
| `src/ptc.ts` | Code source du module |
| `src/run-code.ts` | Code source du module |
| `src/runtime-types.ts` | Code source du module |
| `src/ts-types.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-ptc-runtime`
- `@deepseek-ai/dsh-sandbox`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-util-values`
- `@deepseek-ai/dsh-working-directory`

## UTILISÉ PAR
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-tool-presentation`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-cua`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/tool-executor-ptc/package.json` |
| Modifier le comportement principal | `packages/core/tool-executor-ptc/src/client.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
