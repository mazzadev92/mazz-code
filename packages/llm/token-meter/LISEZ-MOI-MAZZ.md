# @deepseek-ai/dsh-token-meter

## RÔLE EN UNE PHRASE
Replay-aware token measurement service (ctx.tokenMeter) for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/breakdown-projection.ts` | Code source du module |
| `src/client.ts` | Code source du module |
| `src/estimate.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/measurement-projection.ts` | Code source du module |
| `src/projection.ts` | Code source du module |
| `src/route-pricing.ts` | Code source du module |
| `src/surface-fold.ts` | Code source du module |
| `src/surface-projection.ts` | Code source du module |
| `src/turn-usage.ts` | Code source du module |
| `src/types.ts` | Code source du module |
| `src/usage-projection.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-compaction`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh`
- `@deepseek-ai/dsh-acp`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-spill-policy`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/token-meter/package.json` |
| Modifier le comportement principal | `packages/llm/token-meter/src/breakdown-projection.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
