# @deepseek-ai/dsh-headless

## RÔLE EN UNE PHRASE
The dsh one-shot bundle: a direct core Agent/Session runner over dsh-base with no Host, HTTP, or browser layer

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/json-stream.ts` | Code source du module |
| `src/runner-internals.ts` | Code source du module |
| `src/startup-internals.ts` | Code source du module |
| `src/startup.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-default-model`
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-cmdline`
- `@deepseek-ai/dsh-fs`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-permission-presets`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-query`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/headless/package.json` |
| Modifier le comportement principal | `packages/bundle/headless/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
