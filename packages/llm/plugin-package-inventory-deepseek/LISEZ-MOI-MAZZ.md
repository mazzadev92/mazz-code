# @deepseek-ai/dsh-plugin-package-inventory-deepseek

## RÔLE EN UNE PHRASE
Active Loader-backed plugin package inventory for official DeepSeek LLM API requests

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-deepseek-llm-api-extensions`
- `@deepseek-ai/dsh-session`

## UTILISÉ PAR
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-sdk-minimal`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/plugin-package-inventory-deepseek/package.json` |
| Modifier le comportement principal | `packages/llm/plugin-package-inventory-deepseek/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
