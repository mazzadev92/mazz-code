# @deepseek-ai/dsh-tool-executor-native

## RÔLE EN UNE PHRASE
Native tool execution plugin

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-tools`

## UTILISÉ PAR
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-tool-presentation`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-sdk-minimal`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/tool-executor-native/package.json` |
| Modifier le comportement principal | `packages/core/tool-executor-native/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
