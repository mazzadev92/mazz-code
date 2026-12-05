# @deepseek-ai/dsh-tools

## RÔLE EN UNE PHRASE
Tool registry and execution pipeline for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/batch.ts` | Code source du module |
| `src/contracts.ts` | Code source du module |
| `src/error-codes.ts` | Code source du module |
| `src/events.ts` | Code source du module |
| `src/executor.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/json-schema.ts` | Code source du module |
| `src/pipeline.ts` | Code source du module |
| `src/presentation.ts` | Code source du module |
| `src/schema.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-action-cards`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-agent-tool-presentation`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-creation-recommendations`
- `@deepseek-ai/dsh-cua`
- `@deepseek-ai/dsh-cua-macos`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-cua-windows`
- `@deepseek-ai/dsh-experimental-auto-review`
- `@deepseek-ai/dsh-experimental-browser-use-chrome-devtools-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-playwright-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-runtime`
- `@deepseek-ai/dsh-experimental-browser-use-stagehand-native`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-experimental-computer-use-cua-driver-native`
- `@deepseek-ai/dsh-experimental-forge-session`
- `@deepseek-ai/dsh-experimental-liveshare`
- `@deepseek-ai/dsh-experimental-tool-subagent-oar`
- `@deepseek-ai/dsh-experimental-tool-worktree`
- `@deepseek-ai/dsh-file-reference-local`
- `@deepseek-ai/dsh-hooks-claude-code`
- `@deepseek-ai/dsh-hooks-codex`
- `@deepseek-ai/dsh-mcp-client`
- `@deepseek-ai/dsh-mcp-manager`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-manager`
- `@deepseek-ai/dsh-plugin-market`
- `@deepseek-ai/dsh-repeat-tool-reminder`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-shell-env`
- `@deepseek-ai/dsh-spill-policy`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-terminal-panel`
- `@deepseek-ai/dsh-timeline`
- `@deepseek-ai/dsh-tool-agent-team`
- `@deepseek-ai/dsh-tool-ask-user`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-bash-persistent`
- `@deepseek-ai/dsh-tool-call-timeout-policy`
- `@deepseek-ai/dsh-tool-cordis`
- `@deepseek-ai/dsh-tool-executor-native`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-lsp`
- `@deepseek-ai/dsh-tool-office`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-pwsh-persistent`
- `@deepseek-ai/dsh-tool-ralph`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-session-query`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-str-replace-editor`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-terminal`
- `@deepseek-ai/dsh-tool-testkit`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tool-working-directory`
- `@deepseek-ai/dsh-tool-workspace-dependencies`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-workspace-changes`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/tools/package.json` |
| Modifier le comportement principal | `packages/core/tools/src/batch.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
