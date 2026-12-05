# @deepseek-ai/dsh-llm-retry

## RÔLE EN UNE PHRASE
Provider-routed LLM request retry policy for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/brand.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-timeout`

## UTILISÉ PAR
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-token-meter`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/llm-retry/package.json` |
| Modifier le comportement principal | `packages/llm/llm-retry/src/brand.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
