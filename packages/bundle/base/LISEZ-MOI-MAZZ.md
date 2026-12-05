# @deepseek-ai/dsh-base

## RÔLE EN UNE PHRASE
The shared dsh core as a profile bundle: the first patch layer of base-backed profiles, inserting core rows over the empty profile root

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-default-model`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-agent-team`
- `@deepseek-ai/dsh-api-gateway`
- `@deepseek-ai/dsh-api-remote-access`
- `@deepseek-ai/dsh-attachment-local`
- `@deepseek-ai/dsh-authorization`
- `@deepseek-ai/dsh-bash-sandbox`
- `@deepseek-ai/dsh-command-compact`
- `@deepseek-ai/dsh-command-feedback`
- `@deepseek-ai/dsh-command-goal`
- `@deepseek-ai/dsh-commands`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-config-editor`
- `@deepseek-ai/dsh-credentials-local`
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-deepseek-llm-api-extensions`
- `@deepseek-ai/dsh-fs-local`
- `@deepseek-ai/dsh-fs-observation-policy`
- `@deepseek-ai/dsh-fs-sandbox`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-goal-round-driver`
- `@deepseek-ai/dsh-hmr`
- `@deepseek-ai/dsh-jobs-local`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-llm-deepseek-account`
- `@deepseek-ai/dsh-llm-deepseek-api-key`
- `@deepseek-ai/dsh-llm-pi-ai`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-otel`
- `@deepseek-ai/dsh-permission-presets`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-manager`
- `@deepseek-ai/dsh-plugin-package-inventory-deepseek`
- `@deepseek-ai/dsh-ptc-runtime-node`
- `@deepseek-ai/dsh-pwsh-sandbox`
- `@deepseek-ai/dsh-repeat-tool-reminder`
- `@deepseek-ai/dsh-sandbox-local`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-session-log-deepseek`
- `@deepseek-ai/dsh-session-persistence-jsonl`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-session-projection-cache`
- `@deepseek-ai/dsh-session-query-sqlite`
- `@deepseek-ai/dsh-session-telemetry-otel`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-session-title-first-prompt-llm`
- `@deepseek-ai/dsh-settings`
- `@deepseek-ai/dsh-shell-env`
- `@deepseek-ai/dsh-skill`
- `@deepseek-ai/dsh-skill-filesystem`
- `@deepseek-ai/dsh-spill-local`
- `@deepseek-ai/dsh-spill-policy`
- `@deepseek-ai/dsh-storage`
- `@deepseek-ai/dsh-storage-domain`
- `@deepseek-ai/dsh-storage-json`
- `@deepseek-ai/dsh-subagent`
- `@deepseek-ai/dsh-subagent-fork-in-process`
- `@deepseek-ai/dsh-subagent-spawn-in-process`
- `@deepseek-ai/dsh-subprocess-local`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-token-meter`
- `@deepseek-ai/dsh-tool-agent-team`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-call-timeout-policy`
- `@deepseek-ai/dsh-tool-executor-native`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tool-working-directory`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-typert-loader`
- `@deepseek-ai/dsh-typert-registry`
- `@deepseek-ai/dsh-user-approval`
- `@deepseek-ai/dsh-user-questions`
- `@deepseek-ai/dsh-web`
- `@deepseek-ai/dsh-web-deepseek-api`
- `@deepseek-ai/dsh-web-fetch-http`
- `@deepseek-ai/dsh-web-search-deepseek`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-working-directory`

## UTILISÉ PAR
- `@deepseek-ai/dsh`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/base/package.json` |
| Modifier le comportement principal | `packages/bundle/base/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
