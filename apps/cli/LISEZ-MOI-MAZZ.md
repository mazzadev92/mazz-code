# @deepseek-ai/dsh

## RÔLE EN UNE PHRASE
MAZZ CODE CLI: profile launch, plugin management, and configuration inspection

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/args.ts` | Code source du module |
| `src/bin.ts` | Code source du module |
| `src/dump-config-schema.ts` | Code source du module |
| `src/dump-config.ts` | Code source du module |
| `src/installed-bin.ts` | Code source du module |
| `src/plugin.ts` | Code source du module |
| `src/process-shutdown.ts` | Code source du module |
| `src/profile-boot.ts` | Code source du module |
| `src/startup-diagnostics.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-acp-app`
- `@deepseek-ai/dsh-agent-instructions`
- `@deepseek-ai/dsh-agent-preset`
- `@deepseek-ai/dsh-agent-tool-presentation`
- `@deepseek-ai/dsh-app-boot`
- `@deepseek-ai/dsh-atomic-write`
- `@deepseek-ai/dsh-base`
- `@deepseek-ai/dsh-client-ui-agent-preset`
- `@deepseek-ai/dsh-client-ui-cordis`
- `@deepseek-ai/dsh-cmdline`
- `@deepseek-ai/dsh-command-compact`
- `@deepseek-ai/dsh-command-goal`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-tool-result-pruner`
- `@deepseek-ai/dsh-cordis-client-runner`
- `@deepseek-ai/dsh-cua-bundle`
- `@deepseek-ai/dsh-cua-mcp`
- `@deepseek-ai/dsh-deepseek-chat-import`
- `@deepseek-ai/dsh-experimental-auto-review`
- `@deepseek-ai/dsh-experimental-badge-skill-bundle`
- `@deepseek-ai/dsh-experimental-cot-translation-bundle`
- `@deepseek-ai/dsh-experimental-forge-bundle`
- `@deepseek-ai/dsh-experimental-inspector-profile`
- `@deepseek-ai/dsh-experimental-liveshare`
- `@deepseek-ai/dsh-experimental-plugin-market-bundle`
- `@deepseek-ai/dsh-experimental-ralph-bundle`
- `@deepseek-ai/dsh-experimental-session-search`
- `@deepseek-ai/dsh-experimental-session-titles-bundle`
- `@deepseek-ai/dsh-experimental-terminal-bundle`
- `@deepseek-ai/dsh-experimental-tool-worktree`
- `@deepseek-ai/dsh-experimental-voice-input-bundle`
- `@deepseek-ai/dsh-fs-local`
- `@deepseek-ai/dsh-goal`
- `@deepseek-ai/dsh-goal-round-driver`
- `@deepseek-ai/dsh-headless`
- `@deepseek-ai/dsh-hmr`
- `@deepseek-ai/dsh-home-paths`
- `@deepseek-ai/dsh-http-proxy`
- `@deepseek-ai/dsh-jobs-local`
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-mcp-client`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-official-bundles`
- `@deepseek-ai/dsh-persona`
- `@deepseek-ai/dsh-personalized-recommendations`
- `@deepseek-ai/dsh-plan-mode`
- `@deepseek-ai/dsh-plugin-manager`
- `@deepseek-ai/dsh-pwsh-local`
- `@deepseek-ai/dsh-pwsh-sandbox`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-app`
- `@deepseek-ai/dsh-sdk-minimal`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-session-reference`
- `@deepseek-ai/dsh-skill`
- `@deepseek-ai/dsh-skill-filesystem`
- `@deepseek-ai/dsh-skill-office`
- `@deepseek-ai/dsh-terminal`
- `@deepseek-ai/dsh-terminal-bash`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-timeline`
- `@deepseek-ai/dsh-tmux-context`
- `@deepseek-ai/dsh-token-meter`
- `@deepseek-ai/dsh-tool-ask-user`
- `@deepseek-ai/dsh-tool-bash`
- `@deepseek-ai/dsh-tool-bash-persistent`
- `@deepseek-ai/dsh-tool-cordis`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-fs-search`
- `@deepseek-ai/dsh-tool-goal`
- `@deepseek-ai/dsh-tool-jobs`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-pwsh`
- `@deepseek-ai/dsh-tool-pwsh-persistent`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-skill`
- `@deepseek-ai/dsh-tool-str-replace-editor`
- `@deepseek-ai/dsh-tool-subagent`
- `@deepseek-ai/dsh-tool-subagent-control`
- `@deepseek-ai/dsh-tool-todo`
- `@deepseek-ai/dsh-tool-web`
- `@deepseek-ai/dsh-tool-workflow`
- `@deepseek-ai/dsh-tool-workspace-dependencies`
- `@deepseek-ai/dsh-web-app`
- `@deepseek-ai/dsh-workflow-ptc`

## UTILISÉ PAR
- `@deepseek-ai/dsh-desktop-host`
- `@deepseek-ai/dsh-sdk-client`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/cli/package.json` |
| Modifier le comportement principal | `apps/cli/src/args.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
