# @deepseek-ai/dsh-scope

## RÔLE EN UNE PHRASE
Scoped-context registration primitive (scope tags, scope-filtered event dispatch) for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/store.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-api-remotes`
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-cua`
- `@deepseek-ai/dsh-experimental-browser-use-runtime`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-experimental-liveshare`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-jobs-local`
- `@deepseek-ai/dsh-mcp-client`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-skill`
- `@deepseek-ai/dsh-ssh-helper-runtime`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-timeline`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-user-questions`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/scope/package.json` |
| Modifier le comportement principal | `packages/core/scope/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
