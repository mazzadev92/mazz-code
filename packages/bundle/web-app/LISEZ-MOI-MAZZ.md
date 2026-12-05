# @deepseek-ai/dsh-web-app

## RÔLE EN UNE PHRASE
The dsh browser-surface bundle: the web patch layer over dsh-base plus the runtime glue plugin (frontend dist serving, bash runtime variables, URL line)

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/mazz-control-proxy.ts` | Code source du module |
| `src/public-url.ts` | Code source du module |
| `src/startup.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-preset`
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-agent-tool-presentation`
- `@deepseek-ai/dsh-api-job-controller`
- `@deepseek-ai/dsh-api-remotes`
- `@deepseek-ai/dsh-api-session-controller`
- `@deepseek-ai/dsh-api-settings-controller`
- `@deepseek-ai/dsh-api-terminal-controller`
- `@deepseek-ai/dsh-api-workspace-controller`
- `@deepseek-ai/dsh-api-workspace-files`
- `@deepseek-ai/dsh-app-boot`
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-client-file-upload`
- `@deepseek-ai/dsh-client-hmr`
- `@deepseek-ai/dsh-client-locale`
- `@deepseek-ai/dsh-client-modules`
- `@deepseek-ai/dsh-client-product-analytics`
- `@deepseek-ai/dsh-client-resources`
- `@deepseek-ai/dsh-client-shortcuts`
- `@deepseek-ai/dsh-client-ui-account-notifications`
- `@deepseek-ai/dsh-client-ui-agent-preset`
- `@deepseek-ai/dsh-client-ui-agent-team`
- `@deepseek-ai/dsh-client-ui-approval`
- `@deepseek-ai/dsh-client-ui-attachment`
- `@deepseek-ai/dsh-client-ui-brand-official`
- `@deepseek-ai/dsh-client-ui-chat`
- `@deepseek-ai/dsh-client-ui-commands`
- `@deepseek-ai/dsh-client-ui-context-menu`
- `@deepseek-ai/dsh-client-ui-conversation`
- `@deepseek-ai/dsh-client-ui-cordis`
- `@deepseek-ai/dsh-client-ui-deliverables`
- `@deepseek-ai/dsh-client-ui-directory-picker-browse`
- `@deepseek-ai/dsh-client-ui-directory-picker-native`
- `@deepseek-ai/dsh-client-ui-entry-customization`
- `@deepseek-ai/dsh-client-ui-file-actions`
- `@deepseek-ai/dsh-client-ui-file-drag`
- `@deepseek-ai/dsh-client-ui-goal`
- `@deepseek-ai/dsh-client-ui-input-trigger`
- `@deepseek-ai/dsh-client-ui-jobs`
- `@deepseek-ai/dsh-client-ui-layout`
- `@deepseek-ai/dsh-client-ui-message-feedback`
- `@deepseek-ai/dsh-client-ui-model-selection`
- `@deepseek-ai/dsh-client-ui-open-in-app`
- `@deepseek-ai/dsh-client-ui-permission-presets`
- `@deepseek-ai/dsh-client-ui-plan`
- `@deepseek-ai/dsh-client-ui-plugin-manager`
- `@deepseek-ai/dsh-client-ui-reference`
- `@deepseek-ai/dsh-client-ui-renderer`
- `@deepseek-ai/dsh-client-ui-schedule`
- `@deepseek-ai/dsh-client-ui-secret-mask`
- `@deepseek-ai/dsh-client-ui-session`
- `@deepseek-ai/dsh-client-ui-session-status`
- `@deepseek-ai/dsh-client-ui-settings`
- `@deepseek-ai/dsh-client-ui-settings-account`
- `@deepseek-ai/dsh-client-ui-settings-agent-loop`
- `@deepseek-ai/dsh-client-ui-settings-general`
- `@deepseek-ai/dsh-client-ui-settings-models`
- `@deepseek-ai/dsh-client-ui-settings-plugin-inventory`
- `@deepseek-ai/dsh-client-ui-settings-plugins`
- `@deepseek-ai/dsh-client-ui-settings-session-log`
- `@deepseek-ai/dsh-client-ui-settings-shell`
- `@deepseek-ai/dsh-client-ui-settings-subagent`
- `@deepseek-ai/dsh-client-ui-settings-web-search`
- `@deepseek-ai/dsh-client-ui-shortcuts`
- `@deepseek-ai/dsh-client-ui-sidebar`
- `@deepseek-ai/dsh-client-ui-sidebar-browser`
- `@deepseek-ai/dsh-client-ui-sidebar-documentpreview`
- `@deepseek-ai/dsh-client-ui-sidebar-files`
- `@deepseek-ai/dsh-client-ui-sidebar-right`
- `@deepseek-ai/dsh-client-ui-sidebar-terminal`
- `@deepseek-ai/dsh-client-ui-skill`
- `@deepseek-ai/dsh-client-ui-subagent`
- `@deepseek-ai/dsh-client-ui-theme`
- `@deepseek-ai/dsh-client-ui-tool`
- `@deepseek-ai/dsh-client-ui-trajectory`
- `@deepseek-ai/dsh-client-ui-user-questions`
- `@deepseek-ai/dsh-client-ui-workflow-run`
- `@deepseek-ai/dsh-client-ui-workspace`
- `@deepseek-ai/dsh-cmdline`
- `@deepseek-ai/dsh-command-compact`
- `@deepseek-ai/dsh-command-goal`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-cordis-client-runner`
- `@deepseek-ai/dsh-cordis-host-runner`
- `@deepseek-ai/dsh-deliverable-file-references`
- `@deepseek-ai/dsh-file-reference`
- `@deepseek-ai/dsh-file-reference-local`
- `@deepseek-ai/dsh-harness-dev-context`
- `@deepseek-ai/dsh-host-authentication-token`
- `@deepseek-ai/dsh-host-directory-picker-auto`
- `@deepseek-ai/dsh-host-directory-picker-browse`
- `@deepseek-ai/dsh-host-directory-picker-native`
- `@deepseek-ai/dsh-host-frontend-static`
- `@deepseek-ai/dsh-host-open-in-app`
- `@deepseek-ai/dsh-host-plugin-inventory`
- `@deepseek-ai/dsh-host-product-telemetry-otel`
- `@deepseek-ai/dsh-host-webserver`
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-mcp-manager`
- `@deepseek-ai/dsh-message-feedback`
- `@deepseek-ai/dsh-message-quotes`
- `@deepseek-ai/dsh-office-kit`
- `@deepseek-ai/dsh-persona`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-manager`
- `@deepseek-ai/dsh-plugin-market`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-session-log-export`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-session-stats`
- `@deepseek-ai/dsh-session-turn-outline`
- `@deepseek-ai/dsh-shell-env`
- `@deepseek-ai/dsh-skill-filesystem`
- `@deepseek-ai/dsh-skill-office`
- `@deepseek-ai/dsh-subprocess`
- `@deepseek-ai/dsh-terminal`
- `@deepseek-ai/dsh-terminal-bash`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-tool-ask-user`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-bash-persistent`
- `@deepseek-ai/dsh-tool-cordis`
- `@deepseek-ai/dsh-tool-executor-ptc`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-office`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-pwsh-persistent`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tool-workspace-dependencies`
- `@deepseek-ai/dsh-web-frontend`
- `@deepseek-ai/dsh-workflow-ptc`
- `@deepseek-ai/dsh-workspace`
- `@deepseek-ai/dsh-workspace-changes`

## UTILISÉ PAR
- `@deepseek-ai/dsh`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/web-app/package.json` |
| Modifier le comportement principal | `packages/bundle/web-app/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
