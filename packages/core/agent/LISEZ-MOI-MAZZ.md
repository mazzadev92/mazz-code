# @deepseek-ai/dsh-agent

## RÔLE EN UNE PHRASE
Agent interface, registry, initiator scope, and event vocabulary for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/archive-admission.ts` | Code source du module |
| `src/consumed-work.ts` | Code source du module |
| `src/dispatch.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/model-selection.ts` | Code source du module |
| `src/projection.ts` | Code source du module |
| `src/runtime-types.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-util-values`
- `@deepseek-ai/dsh-workspace`

## UTILISÉ PAR
- `@deepseek-ai/dsh-acp`
- `@deepseek-ai/dsh-agent-default-model`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-agent-team`
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-cua-macos`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-cua-windows`
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-desktop-host`
- `@deepseek-ai/dsh-experimental-auto-review`
- `@deepseek-ai/dsh-experimental-browser-use-chrome-devtools-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-playwright-mcp`
- `@deepseek-ai/dsh-experimental-browser-use-runtime`
- `@deepseek-ai/dsh-experimental-browser-use-stagehand-native`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-experimental-worktree`
- `@deepseek-ai/dsh-file-reference`
- `@deepseek-ai/dsh-file-reference-local`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-goal-round-driver`
- `@deepseek-ai/dsh-harness-dev-context`
- `@deepseek-ai/dsh-headless`
- `@deepseek-ai/dsh-hooks-claude-code`
- `@deepseek-ai/dsh-hooks-codex`
- `@deepseek-ai/dsh-jobs`
- `@deepseek-ai/dsh-jobs-local`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-loader-smoke`
- `@deepseek-ai/dsh-permission-presets`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-package-inventory-deepseek`
- `@deepseek-ai/dsh-repeat-tool-reminder`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-session-telemetry`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-ssh-helper-runtime`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-subagent-acp`
- `@deepseek-ai/dsh-subagent-dsh-sdk`
- `@deepseek-ai/dsh-subagent-fork-in-process`
- `@deepseek-ai/dsh-terminal`
- `@deepseek-ai/dsh-terminal-bash`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-tmux-context`
- `@deepseek-ai/dsh-tool-agent-team`
- `@deepseek-ai/dsh-tool-ask-user`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-bash-persistent`
- `@deepseek-ai/dsh-tool-cordis`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-office`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-pwsh-persistent`
- `@deepseek-ai/dsh-tool-ralph`
- `@deepseek-ai/dsh-tool-session-query`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-terminal`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-user-questions`
- `@deepseek-ai/dsh-web-deepseek-api`
- `@deepseek-ai/dsh-web-search-deepseek`
- `@deepseek-ai/dsh-webhook`
- `@deepseek-ai/dsh-workflow`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-working-directory`
- `@deepseek-ai/dsh-workspace-changes`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/agent/package.json` |
| Modifier le comportement principal | `packages/core/agent/src/archive-admission.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
