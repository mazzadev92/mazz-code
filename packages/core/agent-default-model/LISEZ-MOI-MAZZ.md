# @deepseek-ai/dsh-agent-default-model

## RÔLE EN UNE PHRASE
Default model selection shared by Agent entry points

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-config-editor`
- `@deepseek-ai/dsh-llm`

## UTILISÉ PAR
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-headless`
- `@deepseek-ai/dsh-webhook`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/agent-default-model/package.json` |
| Modifier le comportement principal | `packages/core/agent-default-model/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
