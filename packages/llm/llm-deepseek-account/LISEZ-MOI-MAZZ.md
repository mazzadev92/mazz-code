# @deepseek-ai/dsh-llm-deepseek-account

## RÔLE EN UNE PHRASE
DeepSeek account provider authentication and discovery

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/config.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-llm-deepseek`

## UTILISÉ PAR
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-web-deepseek-api`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/llm-deepseek-account/package.json` |
| Modifier le comportement principal | `packages/llm/llm-deepseek-account/src/config.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
