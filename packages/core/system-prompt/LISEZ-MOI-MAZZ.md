# @deepseek-ai/dsh-system-prompt

## RÔLE EN UNE PHRASE
System prompt assembly registry for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-scope`

## UTILISÉ PAR
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-cua-macos`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-cua-windows`
- `@deepseek-ai/dsh-deliverable-file-references`
- `@deepseek-ai/dsh-experimental-browser-use-chrome-devtools-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-playwright-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-runtime`
- `@deepseek-ai/dsh-experimental-browser-use-stagehand-native`
- `@deepseek-ai/dsh-experimental-computer-use-cua-driver-native`
- `@deepseek-ai/dsh-file-reference-local`
- `@deepseek-ai/dsh-harness-dev-context`
- `@deepseek-ai/dsh-mcp-client`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-persona`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-ssh-helper-runtime`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-tool-agent-team`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-lsp`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-ralph`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-session-query`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-terminal`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-working-directory`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/system-prompt/package.json` |
| Modifier le comportement principal | `packages/core/system-prompt/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
