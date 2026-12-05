# @deepseek-ai/dsh-llm-pi-ai

## RÔLE EN UNE PHRASE
pi-ai-backed DeepSeek adapter for the DeepSeek Harness LLM seam (design-verification twin of dsh-llm-deepseek)

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/adapter.ts` | Code source du module |
| `src/auth.ts` | Code source du module |
| `src/catalog.ts` | Code source du module |
| `src/config.ts` | Code source du module |
| `src/context.ts` | Code source du module |
| `src/discovery.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/login.ts` | Code source du module |
| `src/models.ts` | Code source du module |
| `src/prefix-binding.ts` | Code source du module |
| `src/provider-data.generated.ts` | Code source du module |
| `src/provider-data.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-attachment`
- `@deepseek-ai/dsh-authorization`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-credentials`
- `@deepseek-ai/dsh-fs`
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-base`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/llm-pi-ai/package.json` |
| Modifier le comportement principal | `packages/llm/llm-pi-ai/src/adapter.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
