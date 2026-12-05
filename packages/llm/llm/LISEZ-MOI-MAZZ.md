# @deepseek-ai/dsh-llm

## RÔLE EN UNE PHRASE
Provider-neutral LLM service interface for the DeepSeek Harness

## À QUOI ÇA SERT (analogie)
C'est l'adaptateur électrique qui permet de brancher différents modèles d'IA sur la même prise.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/adapter-failure.ts` | Code source du module |
| `src/api-key.ts` | Code source du module |
| `src/assembler.ts` | Code source du module |
| `src/assistant-stream.ts` | Code source du module |
| `src/attribution.ts` | Code source du module |
| `src/brand.ts` | Code source du module |
| `src/call-config.ts` | Code source du module |
| `src/content.ts` | Code source du module |
| `src/error.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/message.ts` | Code source du module |
| `src/retry-policy.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-brand`
- `@deepseek-ai/dsh-error`
- `@deepseek-ai/dsh-timeout`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-util-crypto`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-acp`
- `@deepseek-ai/dsh-action-cards`
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-default-model`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-loop-testkit`
- `@deepseek-ai/dsh-agent-team`
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-authorization`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-command-goal`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-compaction`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-creation-recommendations`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-experimental-auto-review`
- `@deepseek-ai/dsh-experimental-claude-code-mods`
- `@deepseek-ai/dsh-experimental-forge-session`
- `@deepseek-ai/dsh-experimental-subagent-oar`
- `@deepseek-ai/dsh-experimental-translator`
- `@deepseek-ai/dsh-fs`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-goal-round-driver`
- `@deepseek-ai/dsh-headless`
- `@deepseek-ai/dsh-hooks-claude-code`
- `@deepseek-ai/dsh-hooks-codex`
- `@deepseek-ai/dsh-llm-deepseek`
- `@deepseek-ai/dsh-llm-deepseek-account`
- `@deepseek-ai/dsh-llm-deepseek-api-key`
- `@deepseek-ai/dsh-llm-pi-ai`
- `@deepseek-ai/dsh-llm-replay`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-loader-smoke`
- `@deepseek-ai/dsh-lsp`
- `@deepseek-ai/dsh-lsp-stdio`
- `@deepseek-ai/dsh-mcp-client`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-message-feedback`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-recommendations`
- `@deepseek-ai/dsh-sandbox`
- `@deepseek-ai/dsh-sandbox-local`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-client`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-sdk-protocol`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-session-format-v1-to-v2`
- `@deepseek-ai/dsh-session-persistence-jsonl`
- `@deepseek-ai/dsh-session-query`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-session-stats`
- `@deepseek-ai/dsh-session-telemetry-otel`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-session-title-all-prompts-llm`
- `@deepseek-ai/dsh-session-title-first-prompt-llm`
- `@deepseek-ai/dsh-session-title-llm`
- `@deepseek-ai/dsh-session-turn-outline`
- `@deepseek-ai/dsh-skill`
- `@deepseek-ai/dsh-spill`
- `@deepseek-ai/dsh-spill-policy`
- `@deepseek-ai/dsh-ssh-helper-runtime`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-subagent-acp`
- `@deepseek-ai/dsh-subagent-claude-code`
- `@deepseek-ai/dsh-subagent-codex`
- `@deepseek-ai/dsh-subagent-dsh-sdk`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-timeline`
- `@deepseek-ai/dsh-token-meter`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-call-timeout-policy`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-lsp`
- `@deepseek-ai/dsh-tool-office`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-ralph`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-session-query`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-terminal`
- `@deepseek-ai/dsh-tool-testkit`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-user-questions`
- `@deepseek-ai/dsh-web`
- `@deepseek-ai/dsh-web-deepseek-api`
- `@deepseek-ai/dsh-webhook`
- `@deepseek-ai/dsh-workflow`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-working-directory`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/llm/llm/package.json` |
| Modifier le comportement principal | `packages/llm/llm/src/adapter-failure.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
