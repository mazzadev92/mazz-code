# @deepseek-ai/dsh-session

## RÔLE EN UNE PHRASE
Event-sourced session store for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est le cerveau logique : il gère les règles, les outils et la boucle de réflexion de l'agent.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/fork.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/known-event-types.ts` | Code source du module |
| `src/preparation.ts` | Code source du module |
| `src/repair.ts` | Code source du module |
| `src/request-header.ts` | Code source du module |
| `src/seq-ranges.ts` | Code source du module |
| `src/surface.ts` | Code source du module |
| `src/tool-history.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-scope`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-acp`
- `@deepseek-ai/dsh-action-cards`
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-agent-team`
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-api-settings-controller`
- `@deepseek-ai/dsh-api-workspace-controller`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-command-feedback`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-compaction`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-creation-recommendations`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-deepseek-chat-import`
- `@deepseek-ai/dsh-experimental-auto-review`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-experimental-client-ui-forge`
- `@deepseek-ai/dsh-experimental-forge-session`
- `@deepseek-ai/dsh-experimental-subagent-oar`
- `@deepseek-ai/dsh-experimental-translator`
- `@deepseek-ai/dsh-experimental-worktree`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-goal-round-driver`
- `@deepseek-ai/dsh-harness-dev-context`
- `@deepseek-ai/dsh-headless`
- `@deepseek-ai/dsh-hook-protocol`
- `@deepseek-ai/dsh-hooks-claude-code`
- `@deepseek-ai/dsh-hooks-codex`
- `@deepseek-ai/dsh-jobs`
- `@deepseek-ai/dsh-llm-replay`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-loader-smoke`
- `@deepseek-ai/dsh-message-feedback`
- `@deepseek-ai/dsh-otel`
- `@deepseek-ai/dsh-permission-presets`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-package-inventory-deepseek`
- `@deepseek-ai/dsh-ptc-runtime-node`
- `@deepseek-ai/dsh-sandbox`
- `@deepseek-ai/dsh-sandbox-local`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-client`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-sdk-protocol`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-session-format-catalog`
- `@deepseek-ai/dsh-session-log-deepseek`
- `@deepseek-ai/dsh-session-log-export`
- `@deepseek-ai/dsh-session-persistence`
- `@deepseek-ai/dsh-session-persistence-jsonl`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-session-projection-cache`
- `@deepseek-ai/dsh-session-query`
- `@deepseek-ai/dsh-session-query-sqlite`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-session-snapshot`
- `@deepseek-ai/dsh-session-stats`
- `@deepseek-ai/dsh-session-telemetry`
- `@deepseek-ai/dsh-session-telemetry-otel`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-session-title-all-prompts-llm`
- `@deepseek-ai/dsh-session-title-first-prompt-llm`
- `@deepseek-ai/dsh-session-title-llm`
- `@deepseek-ai/dsh-session-turn-outline`
- `@deepseek-ai/dsh-settings`
- `@deepseek-ai/dsh-spill`
- `@deepseek-ai/dsh-spill-policy`
- `@deepseek-ai/dsh-ssh-helper-runtime`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-subagent-acp`
- `@deepseek-ai/dsh-subagent-claude-code`
- `@deepseek-ai/dsh-subagent-codex`
- `@deepseek-ai/dsh-subagent-dsh-sdk`
- `@deepseek-ai/dsh-subagent-fork-in-process`
- `@deepseek-ai/dsh-terminal-bash`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-timeline`
- `@deepseek-ai/dsh-tmux-context`
- `@deepseek-ai/dsh-token-meter`
- `@deepseek-ai/dsh-tool-agent-team`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-session-query`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-user-questions`
- `@deepseek-ai/dsh-web-deepseek-api`
- `@deepseek-ai/dsh-web-search-deepseek`
- `@deepseek-ai/dsh-webhook`
- `@deepseek-ai/dsh-webhook-github`
- `@deepseek-ai/dsh-workflow`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-working-directory`
- `@deepseek-ai/dsh-workspace`
- `@deepseek-ai/dsh-workspace-changes`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/core/session/package.json` |
| Modifier le comportement principal | `packages/core/session/src/fork.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
