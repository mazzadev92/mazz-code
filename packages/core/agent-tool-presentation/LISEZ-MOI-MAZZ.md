# @deepseek-ai/dsh-agent-tool-presentation

## RÔLE EN UNE PHRASE
Deprecated tool presentation selector; use dsh-tool-executor-native or dsh-tool-executor-ptc directly

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-tool-executor-native`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tools`

## UTILISÉ PAR
- `@deepseek-ai/dsh`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/agent-tool-presentation/package.json` |
| Modifier le comportement principal | `packages/core/agent-tool-presentation/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
