# @deepseek-ai/dsh-llm-deepseek

## RÔLE EN UNE PHRASE
DeepSeek Messages adapter

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/adapter.ts` | Code source du module |
| `src/config.ts` | Code source du module |
| `src/credential.ts` | Code source du module |
| `src/defaults.ts` | Code source du module |
| `src/file-id.ts` | Code source du module |
| `src/file-store.ts` | Code source du module |
| `src/files-api.ts` | Code source du module |
| `src/host.ts` | Code source du module |
| `src/image-tokens.ts` | Code source du module |
| `src/images.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/listed-catalog.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-anonymous-user-id`
- `@deepseek-ai/dsh-atomic-write`
- `@deepseek-ai/dsh-attachment`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-deepseek-llm-api-extensions`
- `@deepseek-ai/dsh-fs`
- `@deepseek-ai/dsh-home-paths`
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-llm-deepseek-account`
- `@deepseek-ai/dsh-llm-deepseek-api-key`
- `@deepseek-ai/dsh-web-deepseek-api`
- `@deepseek-ai/dsh-web-search-deepseek`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/llm-deepseek/package.json` |
| Modifier le comportement principal | `packages/llm/llm-deepseek/src/adapter.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
