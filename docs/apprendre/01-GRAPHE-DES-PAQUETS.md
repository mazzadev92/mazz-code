# 01 — Graphe des paquets (généré automatiquement)

Généré par `scripts/annotation/dep-graph.mjs` à partir de **388** `package.json` du monorepo (**1862** dépendances internes).

## Vue par couche

| Couche | Nombre de paquets | Rôle principal |
| :--- | ---: | :--- |
| **apps** | 6 | Points d'entrée exécutables (CLI, Desktop Electron, Web) |
| **bundle** | 6 | Assemblage de plugins pour former un produit |
| **api** | 9 | Contrôleurs et passerelle interne |
| **core** | 10 | Boucle agentique, outils, sessions, prompt système |
| **host** | 11 | Serveur web, hôte local, runtime |
| **llm** | 9 | Adaptateurs de modèles et fournisseurs IA |
| **client** | 74 | Interface utilisateur React, thème et plugins UI |
| **autres** | 263 | Utilitaires partagés, fichiers, terminal, MCP, sandbox, etc. |

## Diagramme Mermaid (couches `apps`, `bundle`, `api`, `core`, `host`, `llm`)

> Note : la couche `client` et `autres` contiennent de nombreux paquets ; les graphes détaillés par couche sont listés ci-dessous pour rester lisibles.

```mermaid
flowchart LR
  subgraph apps
    _deepseek_ai_dsh["cli"]
    _deepseek_ai_dsh_desktop["desktop"]
    _deepseek_ai_dsh_desktop_host["desktop-host"]
    _deepseek_ai_dsh_desktop_publisher["desktop-publisher"]
    _deepseek_ai_dsh_plugin_market_generator["plugin-market-generator"]
    _deepseek_ai_dsh_web_frontend["web"]
  end
  subgraph bundle
    _deepseek_ai_dsh_acp_app["acp-app"]
    _deepseek_ai_dsh_base["base"]
    _deepseek_ai_dsh_headless["headless"]
    _deepseek_ai_dsh_sdk_app["sdk-app"]
    _deepseek_ai_dsh_sdk_minimal["sdk-minimal"]
    _deepseek_ai_dsh_web_app["web-app"]
  end
  subgraph api
    _deepseek_ai_dsh_api_gateway["gateway"]
    _deepseek_ai_dsh_api_job_controller["job-controller"]
    _deepseek_ai_dsh_api_remote_access["remote-access"]
    _deepseek_ai_dsh_api_remotes["remotes"]
    _deepseek_ai_dsh_api_session_controller["session-controller"]
    _deepseek_ai_dsh_api_settings_controller["settings-controller"]
    _deepseek_ai_dsh_api_terminal_controller["terminal-controller"]
    _deepseek_ai_dsh_api_workspace_controller["workspace-controller"]
    _deepseek_ai_dsh_api_workspace_files["workspace-files"]
  end
  subgraph core
    _deepseek_ai_dsh_agent["agent"]
    _deepseek_ai_dsh_agent_default_model["agent-default-model"]
    _deepseek_ai_dsh_agent_loop["agent-loop"]
    _deepseek_ai_dsh_agent_tool_presentation["agent-tool-presentation"]
    _deepseek_ai_dsh_scope["scope"]
    _deepseek_ai_dsh_session["session"]
    _deepseek_ai_dsh_system_prompt["system-prompt"]
    _deepseek_ai_dsh_tool_executor_native["tool-executor-native"]
    _deepseek_ai_dsh_tool_executor_ptc["tool-executor-ptc"]
    _deepseek_ai_dsh_tools["tools"]
  end
  subgraph host
    _deepseek_ai_dsh_host_authentication_desktop["authentication-desktop"]
    _deepseek_ai_dsh_host_authentication_token["authentication-token"]
    _deepseek_ai_dsh_host_directory_picker["directory-picker"]
    _deepseek_ai_dsh_host_directory_picker_auto["directory-picker-auto"]
    _deepseek_ai_dsh_host_directory_picker_browse["directory-picker-browse"]
    _deepseek_ai_dsh_host_directory_picker_native["directory-picker-native"]
    _deepseek_ai_dsh_host_frontend_static["frontend-static"]
    _deepseek_ai_dsh_host_open_in_app["open-in-app"]
    _deepseek_ai_dsh_host_plugin_inventory["plugin-inventory"]
    _deepseek_ai_dsh_host_product_telemetry_otel["product-telemetry-otel"]
    _deepseek_ai_dsh_host_webserver["webserver"]
  end
  subgraph llm
    _deepseek_ai_dsh_deepseek_llm_api_extensions["deepseek-llm-api-extensions"]
    _deepseek_ai_dsh_llm["llm"]
    _deepseek_ai_dsh_llm_deepseek["llm-deepseek"]
    _deepseek_ai_dsh_llm_deepseek_account["llm-deepseek-account"]
    _deepseek_ai_dsh_llm_deepseek_api_key["llm-deepseek-api-key"]
    _deepseek_ai_dsh_llm_pi_ai["llm-pi-ai"]
    _deepseek_ai_dsh_llm_retry["llm-retry"]
    _deepseek_ai_dsh_plugin_package_inventory_deepseek["plugin-package-inventory-deepseek"]
    _deepseek_ai_dsh_token_meter["token-meter"]
  end
  _deepseek_ai_dsh --> _deepseek_ai_dsh_acp_app
  _deepseek_ai_dsh --> _deepseek_ai_dsh_agent_tool_presentation
  _deepseek_ai_dsh --> _deepseek_ai_dsh_base
  _deepseek_ai_dsh --> _deepseek_ai_dsh_headless
  _deepseek_ai_dsh --> _deepseek_ai_dsh_sdk_app
  _deepseek_ai_dsh --> _deepseek_ai_dsh_sdk_minimal
  _deepseek_ai_dsh --> _deepseek_ai_dsh_token_meter
  _deepseek_ai_dsh --> _deepseek_ai_dsh_web_app
  _deepseek_ai_dsh_desktop --> _deepseek_ai_dsh_api_gateway
  _deepseek_ai_dsh_desktop_host --> _deepseek_ai_dsh
  _deepseek_ai_dsh_desktop_host --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_desktop_host --> _deepseek_ai_dsh_host_webserver
  _deepseek_ai_dsh_desktop_host --> _deepseek_ai_dsh_host_authentication_desktop
  _deepseek_ai_dsh_api_remotes --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_agent_default_model
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_api_gateway
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_api_session_controller --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_api_settings_controller --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_api_workspace_controller --> _deepseek_ai_dsh_api_gateway
  _deepseek_ai_dsh_api_workspace_controller --> _deepseek_ai_dsh_host_directory_picker
  _deepseek_ai_dsh_api_workspace_controller --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_agent_default_model
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_agent_loop
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_api_gateway
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_api_remote_access
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_deepseek_llm_api_extensions
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_llm_deepseek_account
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_llm_deepseek_api_key
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_llm_pi_ai
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_llm_retry
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_plugin_package_inventory_deepseek
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_system_prompt
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_token_meter
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_tool_executor_native
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_tool_executor_ptc
  _deepseek_ai_dsh_base --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_headless --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_headless --> _deepseek_ai_dsh_agent_default_model
  _deepseek_ai_dsh_headless --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_headless --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_agent_loop
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_deepseek_llm_api_extensions
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_llm_deepseek_api_key
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_llm_retry
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_plugin_package_inventory_deepseek
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_sdk_app
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_system_prompt
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_token_meter
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_tool_executor_native
  _deepseek_ai_dsh_sdk_minimal --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_authentication_token
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_agent_tool_presentation
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_job_controller
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_remotes
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_session_controller
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_settings_controller
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_terminal_controller
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_workspace_controller
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_api_workspace_files
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_directory_picker_auto
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_directory_picker_browse
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_directory_picker_native
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_frontend_static
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_open_in_app
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_plugin_inventory
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_product_telemetry_otel
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_host_webserver
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_tool_executor_ptc
  _deepseek_ai_dsh_web_app --> _deepseek_ai_dsh_web_frontend
  _deepseek_ai_dsh_agent --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_agent --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_agent --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_agent --> _deepseek_ai_dsh_system_prompt
  _deepseek_ai_dsh_agent_default_model --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_agent_default_model --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_system_prompt
  _deepseek_ai_dsh_agent_loop --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_agent_tool_presentation --> _deepseek_ai_dsh_tool_executor_native
  _deepseek_ai_dsh_agent_tool_presentation --> _deepseek_ai_dsh_tool_executor_ptc
  _deepseek_ai_dsh_agent_tool_presentation --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_session --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_session --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_system_prompt --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_system_prompt --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_tool_executor_native --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_tool_executor_ptc --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_tool_executor_ptc --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_tool_executor_ptc --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_tool_executor_ptc --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_tool_executor_ptc --> _deepseek_ai_dsh_tools
  _deepseek_ai_dsh_tools --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_tools --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_tools --> _deepseek_ai_dsh_scope
  _deepseek_ai_dsh_tools --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_tools --> _deepseek_ai_dsh_system_prompt
  _deepseek_ai_dsh_host_authentication_token --> _deepseek_ai_dsh_host_webserver
  _deepseek_ai_dsh_host_directory_picker_auto --> _deepseek_ai_dsh_host_directory_picker_browse
  _deepseek_ai_dsh_host_directory_picker_auto --> _deepseek_ai_dsh_host_directory_picker_native
  _deepseek_ai_dsh_host_directory_picker_auto --> _deepseek_ai_dsh_host_webserver
  _deepseek_ai_dsh_host_directory_picker_browse --> _deepseek_ai_dsh_host_directory_picker
  _deepseek_ai_dsh_host_directory_picker_native --> _deepseek_ai_dsh_host_directory_picker
  _deepseek_ai_dsh_host_frontend_static --> _deepseek_ai_dsh_host_webserver
  _deepseek_ai_dsh_llm_deepseek --> _deepseek_ai_dsh_deepseek_llm_api_extensions
  _deepseek_ai_dsh_llm_deepseek --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_llm_deepseek_account --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_llm_deepseek_account --> _deepseek_ai_dsh_llm_deepseek
  _deepseek_ai_dsh_llm_deepseek_api_key --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_llm_deepseek_api_key --> _deepseek_ai_dsh_llm_deepseek
  _deepseek_ai_dsh_llm_pi_ai --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_llm_retry --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_llm_retry --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_llm_retry --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_plugin_package_inventory_deepseek --> _deepseek_ai_dsh_agent
  _deepseek_ai_dsh_plugin_package_inventory_deepseek --> _deepseek_ai_dsh_deepseek_llm_api_extensions
  _deepseek_ai_dsh_plugin_package_inventory_deepseek --> _deepseek_ai_dsh_session
  _deepseek_ai_dsh_token_meter --> _deepseek_ai_dsh_llm
  _deepseek_ai_dsh_token_meter --> _deepseek_ai_dsh_llm_retry
  _deepseek_ai_dsh_token_meter --> _deepseek_ai_dsh_session
```

## Inventaire complet des paquets et dépendances internes

### Couche `apps` (6)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh` | `apps/cli` | `@deepseek-ai/dsh-acp-app`, `@deepseek-ai/dsh-agent-instructions`, `@deepseek-ai/dsh-agent-preset`, `@deepseek-ai/dsh-agent-tool-presentation`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-base`, `@deepseek-ai/dsh-client-ui-agent-preset`, `@deepseek-ai/dsh-client-ui-cordis`, `@deepseek-ai/dsh-cmdline`, `@deepseek-ai/dsh-command-compact`, `@deepseek-ai/dsh-command-goal`, `@deepseek-ai/dsh-compaction-basic`, `@deepseek-ai/dsh-compaction-tool-result-pruner`, `@deepseek-ai/dsh-cordis-client-runner`, `@deepseek-ai/dsh-cua-bundle`, `@deepseek-ai/dsh-cua-mcp`, `@deepseek-ai/dsh-deepseek-chat-import`, `@deepseek-ai/dsh-experimental-auto-review`, `@deepseek-ai/dsh-experimental-badge-skill-bundle`, `@deepseek-ai/dsh-experimental-cot-translation-bundle`, `@deepseek-ai/dsh-experimental-forge-bundle`, `@deepseek-ai/dsh-experimental-inspector-profile`, `@deepseek-ai/dsh-experimental-liveshare`, `@deepseek-ai/dsh-experimental-plugin-market-bundle`, `@deepseek-ai/dsh-experimental-ralph-bundle`, `@deepseek-ai/dsh-experimental-session-search`, `@deepseek-ai/dsh-experimental-session-titles-bundle`, `@deepseek-ai/dsh-experimental-terminal-bundle`, `@deepseek-ai/dsh-experimental-tool-worktree`, `@deepseek-ai/dsh-experimental-voice-input-bundle`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-goal-round-driver`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-headless`, `@deepseek-ai/dsh-hmr`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-http-proxy`, `@deepseek-ai/dsh-jobs-local`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-mcp-resources`, `@deepseek-ai/dsh-official-bundles`, `@deepseek-ai/dsh-persona`, `@deepseek-ai/dsh-personalized-recommendations`, `@deepseek-ai/dsh-plan-mode`, `@deepseek-ai/dsh-plugin-manager`, `@deepseek-ai/dsh-pwsh-local`, `@deepseek-ai/dsh-pwsh-sandbox`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-sdk-app`, `@deepseek-ai/dsh-sdk-minimal`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-reference`, `@deepseek-ai/dsh-skill-filesystem`, `@deepseek-ai/dsh-skill-office`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-terminal-bash`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-time-context`, `@deepseek-ai/dsh-timeline`, `@deepseek-ai/dsh-tmux-context`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-tool-ask-user`, `@deepseek-ai/dsh-tool-bash-persistent`, `@deepseek-ai/dsh-tool-bash`, `@deepseek-ai/dsh-tool-cordis`, `@deepseek-ai/dsh-tool-fs-search`, `@deepseek-ai/dsh-tool-fs`, `@deepseek-ai/dsh-tool-goal`, `@deepseek-ai/dsh-tool-jobs`, `@deepseek-ai/dsh-tool-present`, `@deepseek-ai/dsh-tool-pwsh-persistent`, `@deepseek-ai/dsh-tool-pwsh`, `@deepseek-ai/dsh-tool-schedule`, `@deepseek-ai/dsh-tool-skill`, `@deepseek-ai/dsh-tool-str-replace-editor`, `@deepseek-ai/dsh-tool-subagent-control`, `@deepseek-ai/dsh-tool-subagent`, `@deepseek-ai/dsh-tool-todo`, `@deepseek-ai/dsh-tool-web`, `@deepseek-ai/dsh-tool-workflow`, `@deepseek-ai/dsh-tool-workspace-dependencies`, `@deepseek-ai/dsh-web-app`, `@deepseek-ai/dsh-workflow-ptc` |
| `@deepseek-ai/dsh-desktop` | `apps/desktop` | `@deepseek-ai/dsh-api-gateway`, `@deepseek-ai/dsh-error` |
| `@deepseek-ai/dsh-desktop-host` | `apps/desktop-host` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-host-authentication-desktop`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-plugin-manager`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-workspace`, `@deepseek-ai/dsh` |
| `@deepseek-ai/dsh-desktop-publisher` | `apps/desktop-publisher` | *(aucune)* |
| `@deepseek-ai/dsh-plugin-market-generator` | `apps/plugin-market-generator` | `@deepseek-ai/dsh-plugin-market-index` |
| `@deepseek-ai/dsh-web-frontend` | `apps/web` | `@deepseek-ai/dsh-message-quotes` |

### Couche `bundle` (6)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-acp-app` | `packages/bundle/acp-app` | `@deepseek-ai/dsh-acp`, `@deepseek-ai/dsh-cmdline` |
| `@deepseek-ai/dsh-base` | `packages/bundle/base` | `@deepseek-ai/dsh-agent-default-model`, `@deepseek-ai/dsh-agent-instructions`, `@deepseek-ai/dsh-agent-loop`, `@deepseek-ai/dsh-agent-team`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-api-gateway`, `@deepseek-ai/dsh-api-remote-access`, `@deepseek-ai/dsh-attachment-local`, `@deepseek-ai/dsh-authorization`, `@deepseek-ai/dsh-bash-sandbox`, `@deepseek-ai/dsh-command-compact`, `@deepseek-ai/dsh-command-feedback`, `@deepseek-ai/dsh-command-goal`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-compaction-basic`, `@deepseek-ai/dsh-compaction-image-offload`, `@deepseek-ai/dsh-compaction-tool-result-pruner`, `@deepseek-ai/dsh-config-editor`, `@deepseek-ai/dsh-credentials-local`, `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-fs-observation-policy`, `@deepseek-ai/dsh-fs-sandbox`, `@deepseek-ai/dsh-goal-round-driver`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-hmr`, `@deepseek-ai/dsh-jobs-local`, `@deepseek-ai/dsh-llm-deepseek-account`, `@deepseek-ai/dsh-llm-deepseek-api-key`, `@deepseek-ai/dsh-llm-pi-ai`, `@deepseek-ai/dsh-llm-retry`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-mcp-resources`, `@deepseek-ai/dsh-otel`, `@deepseek-ai/dsh-permission-presets`, `@deepseek-ai/dsh-plan-mode`, `@deepseek-ai/dsh-plugin-manager`, `@deepseek-ai/dsh-plugin-package-inventory-deepseek`, `@deepseek-ai/dsh-ptc-runtime-node`, `@deepseek-ai/dsh-pwsh-sandbox`, `@deepseek-ai/dsh-repeat-tool-reminder`, `@deepseek-ai/dsh-sandbox-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-session-checkpoint-policy`, `@deepseek-ai/dsh-session-log-deepseek`, `@deepseek-ai/dsh-session-persistence-jsonl`, `@deepseek-ai/dsh-session-projection-cache`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-query-sqlite`, `@deepseek-ai/dsh-session-telemetry-otel`, `@deepseek-ai/dsh-session-title-first-prompt-llm`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-shell-env`, `@deepseek-ai/dsh-skill-filesystem`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-spill-local`, `@deepseek-ai/dsh-spill-policy`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-storage-json`, `@deepseek-ai/dsh-storage`, `@deepseek-ai/dsh-subagent-fork-in-process`, `@deepseek-ai/dsh-subagent-spawn-in-process`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-tool-agent-team`, `@deepseek-ai/dsh-tool-bash`, `@deepseek-ai/dsh-tool-call-timeout-policy`, `@deepseek-ai/dsh-tool-executor-native`, `@deepseek-ai/dsh-tool-executor-ptc`, `@deepseek-ai/dsh-tool-fs-search`, `@deepseek-ai/dsh-tool-fs`, `@deepseek-ai/dsh-tool-goal`, `@deepseek-ai/dsh-tool-jobs`, `@deepseek-ai/dsh-tool-present`, `@deepseek-ai/dsh-tool-pwsh`, `@deepseek-ai/dsh-tool-skill`, `@deepseek-ai/dsh-tool-subagent-control`, `@deepseek-ai/dsh-tool-subagent`, `@deepseek-ai/dsh-tool-todo`, `@deepseek-ai/dsh-tool-web`, `@deepseek-ai/dsh-tool-workflow`, `@deepseek-ai/dsh-tool-working-directory`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-loader`, `@deepseek-ai/dsh-typert-registry`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-user-questions`, `@deepseek-ai/dsh-web-deepseek-api`, `@deepseek-ai/dsh-web-fetch-http`, `@deepseek-ai/dsh-web-search-deepseek`, `@deepseek-ai/dsh-web`, `@deepseek-ai/dsh-workflow-ptc`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-headless` | `packages/bundle/headless` | `@deepseek-ai/dsh-agent-default-model`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-cmdline`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-permission-presets`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-sdk-app` | `packages/bundle/sdk-app` | `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-file-upload`, `@deepseek-ai/dsh-cmdline`, `@deepseek-ai/dsh-deliverable-file-references`, `@deepseek-ai/dsh-file-reference-local`, `@deepseek-ai/dsh-office-kit`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-sdk-jsonrpc-server`, `@deepseek-ai/dsh-skill-office`, `@deepseek-ai/dsh-time-context`, `@deepseek-ai/dsh-tool-ask-user`, `@deepseek-ai/dsh-tool-office`, `@deepseek-ai/dsh-tool-present`, `@deepseek-ai/dsh-tool-schedule`, `@deepseek-ai/dsh-tool-workspace-dependencies`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-sdk-minimal` | `packages/bundle/sdk-minimal` | `@deepseek-ai/dsh-agent-loop`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment-local`, `@deepseek-ai/dsh-compaction-basic`, `@deepseek-ai/dsh-compaction-image-offload`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-jobs-local`, `@deepseek-ai/dsh-llm-deepseek-api-key`, `@deepseek-ai/dsh-llm-retry`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-mcp-resources`, `@deepseek-ai/dsh-plugin-package-inventory-deepseek`, `@deepseek-ai/dsh-sandbox-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sdk-app`, `@deepseek-ai/dsh-sdk-jsonrpc-server`, `@deepseek-ai/dsh-session-checkpoint-policy`, `@deepseek-ai/dsh-session-log-deepseek`, `@deepseek-ai/dsh-session-persistence-jsonl`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-terminal-bash`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-tool-bash-persistent`, `@deepseek-ai/dsh-tool-executor-native`, `@deepseek-ai/dsh-tool-fs`, `@deepseek-ai/dsh-tool-pwsh-persistent`, `@deepseek-ai/dsh-tool-working-directory`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-web-app` | `packages/bundle/web-app` | `@deepseek-ai/dsh-agent-instructions`, `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent-preset`, `@deepseek-ai/dsh-agent-tool-presentation`, `@deepseek-ai/dsh-api-job-controller`, `@deepseek-ai/dsh-api-remotes`, `@deepseek-ai/dsh-api-session-controller`, `@deepseek-ai/dsh-api-settings-controller`, `@deepseek-ai/dsh-api-terminal-controller`, `@deepseek-ai/dsh-api-workspace-controller`, `@deepseek-ai/dsh-api-workspace-files`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-file-upload`, `@deepseek-ai/dsh-client-hmr`, `@deepseek-ai/dsh-client-locale`, `@deepseek-ai/dsh-client-modules`, `@deepseek-ai/dsh-client-product-analytics`, `@deepseek-ai/dsh-client-resources`, `@deepseek-ai/dsh-client-shortcuts`, `@deepseek-ai/dsh-client-ui-account-notifications`, `@deepseek-ai/dsh-client-ui-agent-preset`, `@deepseek-ai/dsh-client-ui-agent-team`, `@deepseek-ai/dsh-client-ui-approval`, `@deepseek-ai/dsh-client-ui-attachment`, `@deepseek-ai/dsh-client-ui-brand-official`, `@deepseek-ai/dsh-client-ui-chat`, `@deepseek-ai/dsh-client-ui-commands`, `@deepseek-ai/dsh-client-ui-context-menu`, `@deepseek-ai/dsh-client-ui-conversation`, `@deepseek-ai/dsh-client-ui-cordis`, `@deepseek-ai/dsh-client-ui-deliverables`, `@deepseek-ai/dsh-client-ui-directory-picker-browse`, `@deepseek-ai/dsh-client-ui-directory-picker-native`, `@deepseek-ai/dsh-client-ui-entry-customization`, `@deepseek-ai/dsh-client-ui-file-actions`, `@deepseek-ai/dsh-client-ui-file-drag`, `@deepseek-ai/dsh-client-ui-goal`, `@deepseek-ai/dsh-client-ui-input-trigger`, `@deepseek-ai/dsh-client-ui-jobs`, `@deepseek-ai/dsh-client-ui-layout`, `@deepseek-ai/dsh-client-ui-message-feedback`, `@deepseek-ai/dsh-client-ui-model-selection`, `@deepseek-ai/dsh-client-ui-open-in-app`, `@deepseek-ai/dsh-client-ui-permission-presets`, `@deepseek-ai/dsh-client-ui-plan`, `@deepseek-ai/dsh-client-ui-plugin-manager`, `@deepseek-ai/dsh-client-ui-reference`, `@deepseek-ai/dsh-client-ui-renderer`, `@deepseek-ai/dsh-client-ui-schedule`, `@deepseek-ai/dsh-client-ui-secret-mask`, `@deepseek-ai/dsh-client-ui-session-status`, `@deepseek-ai/dsh-client-ui-session`, `@deepseek-ai/dsh-client-ui-settings-account`, `@deepseek-ai/dsh-client-ui-settings-agent-loop`, `@deepseek-ai/dsh-client-ui-settings-general`, `@deepseek-ai/dsh-client-ui-settings-models`, `@deepseek-ai/dsh-client-ui-settings-plugin-inventory`, `@deepseek-ai/dsh-client-ui-settings-plugins`, `@deepseek-ai/dsh-client-ui-settings-session-log`, `@deepseek-ai/dsh-client-ui-settings-shell`, `@deepseek-ai/dsh-client-ui-settings-subagent`, `@deepseek-ai/dsh-client-ui-settings-web-search`, `@deepseek-ai/dsh-client-ui-settings`, `@deepseek-ai/dsh-client-ui-shortcuts`, `@deepseek-ai/dsh-client-ui-sidebar-browser`, `@deepseek-ai/dsh-client-ui-sidebar-documentpreview`, `@deepseek-ai/dsh-client-ui-sidebar-files`, `@deepseek-ai/dsh-client-ui-sidebar-right`, `@deepseek-ai/dsh-client-ui-sidebar-terminal`, `@deepseek-ai/dsh-client-ui-sidebar`, `@deepseek-ai/dsh-client-ui-skill`, `@deepseek-ai/dsh-client-ui-subagent`, `@deepseek-ai/dsh-client-ui-theme`, `@deepseek-ai/dsh-client-ui-tool`, `@deepseek-ai/dsh-client-ui-trajectory`, `@deepseek-ai/dsh-client-ui-user-questions`, `@deepseek-ai/dsh-client-ui-workflow-run`, `@deepseek-ai/dsh-client-ui-workspace`, `@deepseek-ai/dsh-cmdline`, `@deepseek-ai/dsh-command-compact`, `@deepseek-ai/dsh-command-goal`, `@deepseek-ai/dsh-compaction-basic`, `@deepseek-ai/dsh-compaction-tool-result-pruner`, `@deepseek-ai/dsh-cordis-client-runner`, `@deepseek-ai/dsh-cordis-host-runner`, `@deepseek-ai/dsh-deliverable-file-references`, `@deepseek-ai/dsh-file-reference-local`, `@deepseek-ai/dsh-file-reference`, `@deepseek-ai/dsh-harness-dev-context`, `@deepseek-ai/dsh-host-authentication-token`, `@deepseek-ai/dsh-host-directory-picker-auto`, `@deepseek-ai/dsh-host-directory-picker-browse`, `@deepseek-ai/dsh-host-directory-picker-native`, `@deepseek-ai/dsh-host-frontend-static`, `@deepseek-ai/dsh-host-open-in-app`, `@deepseek-ai/dsh-host-plugin-inventory`, `@deepseek-ai/dsh-host-product-telemetry-otel`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-mcp-manager`, `@deepseek-ai/dsh-message-feedback`, `@deepseek-ai/dsh-message-quotes`, `@deepseek-ai/dsh-office-kit`, `@deepseek-ai/dsh-persona`, `@deepseek-ai/dsh-plan-mode`, `@deepseek-ai/dsh-plugin-manager`, `@deepseek-ai/dsh-plugin-market`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-session-log-export`, `@deepseek-ai/dsh-session-reference`, `@deepseek-ai/dsh-session-stats`, `@deepseek-ai/dsh-session-turn-outline`, `@deepseek-ai/dsh-shell-env`, `@deepseek-ai/dsh-skill-filesystem`, `@deepseek-ai/dsh-skill-office`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-terminal-bash`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-time-context`, `@deepseek-ai/dsh-tool-ask-user`, `@deepseek-ai/dsh-tool-bash-persistent`, `@deepseek-ai/dsh-tool-bash`, `@deepseek-ai/dsh-tool-cordis`, `@deepseek-ai/dsh-tool-executor-ptc`, `@deepseek-ai/dsh-tool-fs-search`, `@deepseek-ai/dsh-tool-fs`, `@deepseek-ai/dsh-tool-goal`, `@deepseek-ai/dsh-tool-jobs`, `@deepseek-ai/dsh-tool-office`, `@deepseek-ai/dsh-tool-present`, `@deepseek-ai/dsh-tool-pwsh-persistent`, `@deepseek-ai/dsh-tool-pwsh`, `@deepseek-ai/dsh-tool-schedule`, `@deepseek-ai/dsh-tool-skill`, `@deepseek-ai/dsh-tool-subagent-control`, `@deepseek-ai/dsh-tool-subagent`, `@deepseek-ai/dsh-tool-todo`, `@deepseek-ai/dsh-tool-web`, `@deepseek-ai/dsh-tool-workflow`, `@deepseek-ai/dsh-tool-workspace-dependencies`, `@deepseek-ai/dsh-web-frontend`, `@deepseek-ai/dsh-workflow-ptc`, `@deepseek-ai/dsh-workspace-changes`, `@deepseek-ai/dsh-workspace` |

### Couche `api` (9)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-api-gateway` | `packages/api/gateway` | `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-api-job-controller` | `packages/api/job-controller` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-api-remote-access` | `packages/api/remote-access` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-api-remotes` | `packages/api/remotes` | `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-api-session-controller` | `packages/api/session-controller` | `@deepseek-ai/dsh-agent-default-model`, `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-api-gateway`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-file-upload`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-file-reference`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection-cache`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-typert-registry`, `@deepseek-ai/dsh-util-time`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-util-workspace-path`, `@deepseek-ai/dsh-working-directory`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-api-settings-controller` | `packages/api/settings-controller` | `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-api-terminal-controller` | `packages/api/terminal-controller` | `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-lazy-require`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-api-workspace-controller` | `packages/api/workspace-controller` | `@deepseek-ai/dsh-api-gateway`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-host-directory-picker`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-api-workspace-files` | `packages/api/workspace-files` | `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-ripgrep` |

### Couche `core` (10)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-agent` | `packages/core/agent` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-agent-default-model` | `packages/core/agent-default-model` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-config-editor`, `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-agent-loop` | `packages/core/agent-loop` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-agent-tool-presentation` | `packages/core/agent-tool-presentation` | `@deepseek-ai/dsh-tool-executor-native`, `@deepseek-ai/dsh-tool-executor-ptc`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-scope` | `packages/core/scope` | *(aucune)* |
| `@deepseek-ai/dsh-session` | `packages/core/session` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-system-prompt` | `packages/core/system-prompt` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope` |
| `@deepseek-ai/dsh-tool-executor-native` | `packages/core/tool-executor-native` | `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-executor-ptc` | `packages/core/tool-executor-ptc` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-ptc-runtime`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tools` | `packages/core/tools` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-values` |

### Couche `host` (11)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-host-authentication-desktop` | `packages/host/authentication-desktop` | `@deepseek-ai/dsh-client-connection` |
| `@deepseek-ai/dsh-host-authentication-token` | `packages/host/authentication-token` | `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-host-webserver` |
| `@deepseek-ai/dsh-host-directory-picker` | `packages/host/directory-picker` | *(aucune)* |
| `@deepseek-ai/dsh-host-directory-picker-auto` | `packages/host/directory-picker-auto` | `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-ui-directory-picker-browse`, `@deepseek-ai/dsh-client-ui-directory-picker-native`, `@deepseek-ai/dsh-host-directory-picker-browse`, `@deepseek-ai/dsh-host-directory-picker-native`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-launch-environment` |
| `@deepseek-ai/dsh-host-directory-picker-browse` | `packages/host/directory-picker-browse` | `@deepseek-ai/dsh-host-directory-picker` |
| `@deepseek-ai/dsh-host-directory-picker-native` | `packages/host/directory-picker-native` | `@deepseek-ai/dsh-host-directory-picker`, `@deepseek-ai/dsh-native-command` |
| `@deepseek-ai/dsh-host-frontend-static` | `packages/host/frontend-static` | `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-host-webserver` |
| `@deepseek-ai/dsh-host-open-in-app` | `packages/host/open-in-app` | `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-subprocess` |
| `@deepseek-ai/dsh-host-plugin-inventory` | `packages/host/plugin-inventory` | `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-host-product-telemetry-otel` | `packages/host/product-telemetry-otel` | `@deepseek-ai/dsh-otel` |
| `@deepseek-ai/dsh-host-webserver` | `packages/host/webserver` | *(aucune)* |

### Couche `llm` (9)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-deepseek-llm-api-extensions` | `packages/llm/deepseek-llm-api-extensions` | *(aucune)* |
| `@deepseek-ai/dsh-llm` | `packages/llm/llm` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-crypto`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-llm-deepseek` | `packages/llm/llm-deepseek` | `@deepseek-ai/dsh-anonymous-user-id`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-llm-deepseek-account` | `packages/llm/llm-deepseek-account` | `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm-deepseek`, `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-llm-deepseek-api-key` | `packages/llm/llm-deepseek-api-key` | `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm-deepseek`, `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-llm-pi-ai` | `packages/llm/llm-pi-ai` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-authorization`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-llm-retry` | `packages/llm/llm-retry` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-plugin-package-inventory-deepseek` | `packages/llm/plugin-package-inventory-deepseek` | `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-token-meter` | `packages/llm/token-meter` | `@deepseek-ai/dsh-compaction-image-offload`, `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-llm-retry`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |

### Couche `client` (74)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-client-connection` | `packages/client/connection` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-scope` |
| `@deepseek-ai/dsh-client-file-upload` | `packages/client/file-upload` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-hmr` | `packages/client/hmr` | *(aucune)* |
| `@deepseek-ai/dsh-client-locale` | `packages/client/locale` | *(aucune)* |
| `@deepseek-ai/dsh-client-modules` | `packages/client/modules` | *(aucune)* |
| `@deepseek-ai/dsh-client-product-analytics` | `packages/client/product-analytics` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-resources` | `packages/client/resources` | *(aucune)* |
| `@deepseek-ai/dsh-client-script-realm` | `packages/client/script-realm` | *(aucune)* |
| `@deepseek-ai/dsh-client-script-realm-iframe` | `packages/client/script-realm-iframe` | *(aucune)* |
| `@deepseek-ai/dsh-client-shortcuts` | `packages/client/shortcuts` | `@deepseek-ai/dsh-util-crypto`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-client-store` | `packages/client/store` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-account-notifications` | `packages/client/ui-account-notifications` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-agent-preset` | `packages/client/ui-agent-preset` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-agent-team` | `packages/client/ui-agent-team` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-approval` | `packages/client/ui-approval` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-attachment` | `packages/client/ui-attachment` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-brand-official` | `packages/client/ui-brand-official` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-chat` | `packages/client/ui-chat` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-commands` | `packages/client/ui-commands` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-context-menu` | `packages/client/ui-context-menu` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-conversation` | `packages/client/ui-conversation` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-deliverables` | `packages/client/ui-deliverables` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-ui-directory-picker-browse` | `packages/client/ui-directory-picker-browse` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-directory-picker-native` | `packages/client/ui-directory-picker-native` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-dockkit` | `packages/client/ui-dockkit` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-entry-customization` | `packages/client/ui-entry-customization` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-file-actions` | `packages/client/ui-file-actions` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-file-drag` | `packages/client/ui-file-drag` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-goal` | `packages/client/ui-goal` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-input-trigger` | `packages/client/ui-input-trigger` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-jobs` | `packages/client/ui-jobs` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-layout` | `packages/client/ui-layout` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-message-feedback` | `packages/client/ui-message-feedback` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-model-selection` | `packages/client/ui-model-selection` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-open-in-app` | `packages/client/ui-open-in-app` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-permission-presets` | `packages/client/ui-permission-presets` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-plan` | `packages/client/ui-plan` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-plugin-manager` | `packages/client/ui-plugin-manager` | `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-ui-plugin-market` | `packages/client/ui-plugin-market` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-primitives` | `packages/client/ui-primitives` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-reference` | `packages/client/ui-reference` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-renderer` | `packages/client/ui-renderer` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-schedule` | `packages/client/ui-schedule` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-secret-mask` | `packages/client/ui-secret-mask` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-session` | `packages/client/ui-session` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-session-status` | `packages/client/ui-session-status` | `@deepseek-ai/dsh-deque`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-ui-settings` | `packages/client/ui-settings` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-account` | `packages/client/ui-settings-account` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-agent-loop` | `packages/client/ui-settings-agent-loop` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-general` | `packages/client/ui-settings-general` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-models` | `packages/client/ui-settings-models` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-plugin-inventory` | `packages/client/ui-settings-plugin-inventory` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-plugins` | `packages/client/ui-settings-plugins` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-session-log` | `packages/client/ui-settings-session-log` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-shell` | `packages/client/ui-settings-shell` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-subagent` | `packages/client/ui-settings-subagent` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-settings-web-search` | `packages/client/ui-settings-web-search` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-shortcuts` | `packages/client/ui-shortcuts` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar` | `packages/client/ui-sidebar` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar-browser` | `packages/client/ui-sidebar-browser` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` | `packages/client/ui-sidebar-documentpreview` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar-files` | `packages/client/ui-sidebar-files` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar-right` | `packages/client/ui-sidebar-right` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-sidebar-terminal` | `packages/client/ui-sidebar-terminal` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-skill` | `packages/client/ui-skill` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-slots` | `packages/client/ui-slots` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-subagent` | `packages/client/ui-subagent` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-theme` | `packages/client/ui-theme` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-tool` | `packages/client/ui-tool` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-trajectory` | `packages/client/ui-trajectory` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-ui-user-questions` | `packages/client/ui-user-questions` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-workflow-run` | `packages/client/ui-workflow-run` | *(aucune)* |
| `@deepseek-ai/dsh-client-ui-workspace` | `packages/client/ui-workspace` | *(aucune)* |
| `@deepseek-ai/dsh-client-web` | `packages/client/web` | *(aucune)* |

### Couche `autres` (263)

| Paquet | Dossier | Dépendances internes |
| :--- | :--- | :--- |
| `@deepseek-ai/dsh-acp` | `packages/acp/acp` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-user-approval` |
| `@deepseek-ai/dsh-attachment` | `packages/attachment/attachment` | `@deepseek-ai/dsh-error` |
| `@deepseek-ai/dsh-attachment-local` | `packages/attachment/attachment-local` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-lazy-require` |
| `@deepseek-ai/dsh-app-boot` | `packages/boot/app-boot` | `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-official-bundles`, `@deepseek-ai/dsh-package-manifest` |
| `@deepseek-ai/dsh-cmdline` | `packages/boot/cmdline` | *(aucune)* |
| `@deepseek-ai/dsh-config-editor` | `packages/boot/config-editor` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-hmr` |
| `@deepseek-ai/dsh-hmr` | `packages/boot/hmr` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-cmdline` |
| `@deepseek-ai/dsh-plugin-manager` | `packages/boot/plugin-manager` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-hmr`, `@deepseek-ai/dsh-host-plugin-inventory`, `@deepseek-ai/dsh-official-bundles`, `@deepseek-ai/dsh-plugin-detail`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-plugin-market` | `packages/boot/plugin-market` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-package-manifest`, `@deepseek-ai/dsh-plugin-detail`, `@deepseek-ai/dsh-plugin-manager`, `@deepseek-ai/dsh-plugin-market-index`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-browser-use` | `packages/browser-use/browser-use` | *(aucune)* |
| `@deepseek-ai/dsh-command-compact` | `packages/compaction/command-compact` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-compaction` |
| `@deepseek-ai/dsh-compaction` | `packages/compaction/compaction` | `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-compaction-basic` | `packages/compaction/compaction-basic` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-compaction-tool-result-pruner`, `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-compaction-image-offload` | `packages/compaction/compaction-image-offload` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-compaction-tool-result-pruner` | `packages/compaction/compaction-tool-result-pruner` | `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-computer-use` | `packages/computer-use/computer-use` | *(aucune)* |
| `@deepseek-ai/dsh-agent-instructions` | `packages/context/agent-instructions` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-file-reference` | `packages/context/file-reference` | `@deepseek-ai/dsh-agent` |
| `@deepseek-ai/dsh-file-reference-local` | `packages/context/file-reference-local` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-file-reference`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-harness-dev-context` | `packages/context/harness-dev-context` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-session-reference` | `packages/context/session-reference` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-session-projection-cache`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-spill`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-text-search`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-time-context` | `packages/context/time-context` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-time`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-tmux-context` | `packages/context/tmux-context` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-shell` |
| `@deepseek-ai/dsh-authorization` | `packages/credentials/authorization` | `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-credentials` | `packages/credentials/credentials` | `@deepseek-ai/dsh-brand` |
| `@deepseek-ai/dsh-credentials-local` | `packages/credentials/credentials-local` | `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-launch-environment` |
| `@deepseek-ai/dsh-deepseek-account` | `packages/credentials/deepseek-account` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-authorization`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-deliverable-file-references` | `packages/deliverables/deliverable-file-references` | `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-tool-present` | `packages/deliverables/tool-present` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-workspace-changes` | `packages/deliverables/workspace-changes` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-office-kit` | `packages/document/office-kit` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-tool-office` | `packages/document/tool-office` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-office-kit`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-action-cards` | `packages/experimental/action-cards` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-experimental-api-speech-to-text` | `packages/experimental/api-speech-to-text` | `@deepseek-ai/dsh-experimental-speech-to-text`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-experimental-auto-review` | `packages/experimental/auto-review` | `@deepseek-ai/dsh-agent-instructions`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-permission-presets`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-badge-skill-bundle` | `packages/experimental/badge-skill-bundle` | `@deepseek-ai/dsh-skill-badge` |
| `@deepseek-ai/dsh-experimental-browser-use-chrome-devtools-mcp` | `packages/experimental/browser-use-chrome-devtools-mcp` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-browser-use`, `@deepseek-ai/dsh-experimental-browser-use-runtime`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-browser-use-playwright-mcp` | `packages/experimental/browser-use-playwright-mcp` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-browser-use`, `@deepseek-ai/dsh-experimental-browser-use-runtime`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-browser-use-runtime` | `packages/experimental/browser-use-runtime` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-browser-use`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-browser-use-stagehand-native` | `packages/experimental/browser-use-stagehand-native` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-browser-use`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-experimental-browser-use-runtime`, `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-claude-code-mods` | `packages/experimental/claude-code-mods` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-user-questions`, `@deepseek-ai/dsh-util-crypto`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-client-ui-action-cards` | `packages/experimental/client-ui-action-cards` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-client-ui-claude-code-mods` | `packages/experimental/client-ui-claude-code-mods` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-client-ui-cot-translation` | `packages/experimental/client-ui-cot-translation` | `@deepseek-ai/dsh-experimental-translator`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-client-ui-creation-recommendations` | `packages/experimental/client-ui-creation-recommendations` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-client-ui-forge` | `packages/experimental/client-ui-forge` | `@deepseek-ai/dsh-experimental-forge`, `@deepseek-ai/dsh-experimental-worktree`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-client-ui-plugin-recommendations` | `packages/experimental/client-ui-plugin-recommendations` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-client-ui-stats` | `packages/experimental/client-ui-stats` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-client-ui-voice-input` | `packages/experimental/client-ui-voice-input` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-computer-use-cua-driver-mcp` | `packages/experimental/computer-use-cua-driver-mcp` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-mcp-client` |
| `@deepseek-ai/dsh-experimental-computer-use-cua-driver-native` | `packages/experimental/computer-use-cua-driver-native` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-experimental-cot-translation-bundle` | `packages/experimental/cot-translation-bundle` | `@deepseek-ai/dsh-experimental-client-ui-cot-translation`, `@deepseek-ai/dsh-experimental-translator` |
| `@deepseek-ai/dsh-creation-recommendations` | `packages/experimental/creation-recommendations` | `@deepseek-ai/dsh-action-cards`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-client-ui-action-cards`, `@deepseek-ai/dsh-client-ui-creation-recommendations`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-cua` | `packages/experimental/cua` | `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-ptc-runtime-node`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-tool-executor-ptc`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-cua-bundle` | `packages/experimental/cua-bundle` | `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-cua` |
| `@deepseek-ai/dsh-cua-macos` | `packages/experimental/cua-macos` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-cua`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-cua-mcp` | `packages/experimental/cua-mcp` | `@deepseek-ai/dsh-agent-loop`, `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent-preset`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-attachment-local`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-cmdline`, `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-cua`, `@deepseek-ai/dsh-fs-sandbox`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-session-persistence-jsonl`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-storage-json`, `@deepseek-ai/dsh-storage`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tool-executor-native`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-user-questions`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-cua-windows` | `packages/experimental/cua-windows` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-computer-use`, `@deepseek-ai/dsh-cua`, `@deepseek-ai/dsh-native-command`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-deepseek-chat-import` | `packages/experimental/deepseek-chat-import` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tool-web`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-experimental-forge` | `packages/experimental/forge` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-experimental-forge-bundle` | `packages/experimental/forge-bundle` | `@deepseek-ai/dsh-experimental-client-ui-forge`, `@deepseek-ai/dsh-experimental-forge-github`, `@deepseek-ai/dsh-experimental-forge-session`, `@deepseek-ai/dsh-experimental-forge`, `@deepseek-ai/dsh-experimental-tool-worktree`, `@deepseek-ai/dsh-experimental-worktree` |
| `@deepseek-ai/dsh-experimental-forge-github` | `packages/experimental/forge-github` | `@deepseek-ai/dsh-experimental-forge`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-forge-session` | `packages/experimental/forge-session` | `@deepseek-ai/dsh-experimental-forge`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-shell-env`, `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-hook-protocol` | `packages/experimental/hook-protocol` | `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-shell` |
| `@deepseek-ai/dsh-hooks-claude-code` | `packages/experimental/hooks-claude-code` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-hook-protocol`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-hooks-codex` | `packages/experimental/hooks-codex` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-hook-protocol`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-inspector` | `packages/experimental/inspector` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-util-crypto` |
| `@deepseek-ai/dsh-experimental-inspector-profile` | `packages/experimental/inspector-profile` | `@deepseek-ai/dsh-experimental-client-ui-stats`, `@deepseek-ai/dsh-experimental-inspector`, `@deepseek-ai/dsh-experimental-session-inspector` |
| `@deepseek-ai/dsh-experimental-liveshare` | `packages/experimental/liveshare` | `@deepseek-ai/dsh-atomic-write`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-experimental-liveshare-protocol`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-http-proxy`, `@deepseek-ai/dsh-official-bundles`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-liveshare-protocol` | `packages/experimental/liveshare-protocol` | `@deepseek-ai/dsh-brand` |
| `@deepseek-ai/dsh-personalized-recommendations` | `packages/experimental/personalized-recommendations` | `@deepseek-ai/dsh-action-cards`, `@deepseek-ai/dsh-client-ui-action-cards`, `@deepseek-ai/dsh-client-ui-creation-recommendations`, `@deepseek-ai/dsh-client-ui-plugin-recommendations`, `@deepseek-ai/dsh-creation-recommendations`, `@deepseek-ai/dsh-plugin-recommendations` |
| `@deepseek-ai/dsh-experimental-plugin-market-bundle` | `packages/experimental/plugin-market-bundle` | `@deepseek-ai/dsh-client-ui-plugin-market`, `@deepseek-ai/dsh-plugin-market` |
| `@deepseek-ai/dsh-plugin-recommendations` | `packages/experimental/plugin-recommendations` | `@deepseek-ai/dsh-action-cards`, `@deepseek-ai/dsh-client-ui-action-cards`, `@deepseek-ai/dsh-client-ui-plugin-recommendations`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-experimental-ralph-bundle` | `packages/experimental/ralph-bundle` | `@deepseek-ai/dsh-tool-ralph`, `@deepseek-ai/dsh-workflow-ptc` |
| `@deepseek-ai/dsh-experimental-session-inspector` | `packages/experimental/session-inspector` | *(aucune)* |
| `@deepseek-ai/dsh-experimental-session-search` | `packages/experimental/session-search` | `@deepseek-ai/dsh-session-query-sqlite`, `@deepseek-ai/dsh-tool-session-query` |
| `@deepseek-ai/dsh-session-title-all-prompts-llm` | `packages/experimental/session-title-all-prompts-llm` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-title-llm`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-session-titles-bundle` | `packages/experimental/session-titles-bundle` | `@deepseek-ai/dsh-session-title-all-prompts-llm` |
| `@deepseek-ai/dsh-skill-badge` | `packages/experimental/skill-badge` | `@deepseek-ai/dsh-skill` |
| `@deepseek-ai/dsh-experimental-speech-to-text` | `packages/experimental/speech-to-text` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-settings` |
| `@deepseek-ai/dsh-experimental-speech-to-text-sensevoice` | `packages/experimental/speech-to-text-sensevoice` | `@deepseek-ai/dsh-experimental-speech-to-text`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-experimental-subagent-oar` | `packages/experimental/subagent-oar` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-terminal-bundle` | `packages/experimental/terminal-bundle` | `@deepseek-ai/dsh-terminal-panel`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-tool-terminal` |
| `@deepseek-ai/dsh-terminal-panel` | `packages/experimental/terminal-panel` | `@deepseek-ai/dsh-api-terminal-controller`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-timeline` | `packages/experimental/timeline` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-crypto` |
| `@deepseek-ai/dsh-tool-ralph` | `packages/experimental/tool-ralph` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-workflow` |
| `@deepseek-ai/dsh-tool-session-query` | `packages/experimental/tool-session-query` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-experimental-tool-subagent-oar` | `packages/experimental/tool-subagent-oar` | `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-terminal` | `packages/experimental/tool-terminal` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-experimental-tool-worktree` | `packages/experimental/tool-worktree` | `@deepseek-ai/dsh-experimental-worktree`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-experimental-translator` | `packages/experimental/translator` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-experimental-voice-input-bundle` | `packages/experimental/voice-input-bundle` | `@deepseek-ai/dsh-experimental-api-speech-to-text`, `@deepseek-ai/dsh-experimental-client-ui-voice-input`, `@deepseek-ai/dsh-experimental-speech-to-text-sensevoice`, `@deepseek-ai/dsh-experimental-speech-to-text` |
| `@deepseek-ai/dsh-webhook` | `packages/experimental/webhook` | `@deepseek-ai/dsh-agent-default-model`, `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-permission-presets`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-webhook-github` | `packages/experimental/webhook-github` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-webhook` |
| `@deepseek-ai/dsh-experimental-webworker-packer` | `packages/experimental/webworker-packer` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-experimental-webworker-runtime`, `@deepseek-ai/dsh-official-bundles`, `@deepseek-ai/dsh-session-format-catalog`, `@deepseek-ai/dsh-session-format-v3-to-v4`, `@deepseek-ai/dsh-session-format` |
| `@deepseek-ai/dsh-experimental-webworker-runtime` | `packages/experimental/webworker-runtime` | `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-modules`, `@deepseek-ai/dsh-client-web`, `@deepseek-ai/dsh-host-webserver`, `@deepseek-ai/dsh-util-crypto` |
| `@deepseek-ai/dsh-experimental-worktree` | `packages/experimental/worktree` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session-projection-cache`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-working-directory`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-cordis-client-runner` | `packages/extensions/cordis-client-runner` | *(aucune)* |
| `@deepseek-ai/dsh-cordis-host-runner` | `packages/extensions/cordis-host-runner` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-tool-cordis` | `packages/extensions/tool-cordis` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-cordis-host-runner`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-client-ui-cordis` | `packages/extensions/ui-cordis` | *(aucune)* |
| `@deepseek-ai/dsh-command-feedback` | `packages/feedback/command-feedback` | `@deepseek-ai/dsh-anonymous-user-id`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-message-feedback` | `packages/feedback/message-feedback` | `@deepseek-ai/dsh-command-feedback`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-fs` | `packages/fs/fs` | `@deepseek-ai/dsh-fs-patch`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox` |
| `@deepseek-ai/dsh-fs-local` | `packages/fs/fs-local` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-fs-patch`, `@deepseek-ai/dsh-fs` |
| `@deepseek-ai/dsh-fs-observation-policy` | `packages/fs/fs-observation-policy` | `@deepseek-ai/dsh-fs` |
| `@deepseek-ai/dsh-fs-patch` | `packages/fs/fs-patch` | *(aucune)* |
| `@deepseek-ai/dsh-fs-sandbox` | `packages/fs/fs-sandbox` | `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox` |
| `@deepseek-ai/dsh-tool-fs` | `packages/fs/tool-fs` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs-patch`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-code-language`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-fs-search` | `packages/fs/tool-fs-search` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-spill`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-ripgrep`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-str-replace-editor` | `packages/fs/tool-str-replace-editor` | `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-command-goal` | `packages/goal/command-goal` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-goal` | `packages/goal/goal` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-goal-round-driver` | `packages/goal/goal-round-driver` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent` |
| `@deepseek-ai/dsh-tool-goal` | `packages/goal/tool-goal` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-repeat-tool-reminder` | `packages/guard/repeat-tool-reminder` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-call-timeout-policy` | `packages/guard/timeout-policy` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-anonymous-user-id` | `packages/identity/anonymous-user-id` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-home-paths` |
| `@deepseek-ai/dsh-commands` | `packages/interaction/commands` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-crypto` |
| `@deepseek-ai/dsh-permission-presets` | `packages/interaction/permission-presets` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-user-approval` |
| `@deepseek-ai/dsh-tool-ask-user` | `packages/interaction/tool-ask-user` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-user-approval` | `packages/interaction/user-approval` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-user-questions` | `packages/interaction/user-questions` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-jobs` | `packages/jobs/jobs` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-jobs-local` | `packages/jobs/jobs-local` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-tool-jobs` | `packages/jobs/tool-jobs` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-lsp` | `packages/lsp/lsp` | `@deepseek-ai/dsh-llm` |
| `@deepseek-ai/dsh-lsp-stdio` | `packages/lsp/lsp-stdio` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-lsp`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-tool-lsp` | `packages/lsp/tool-lsp` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-lsp`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-mcp-client` | `packages/mcp/mcp-client` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-mcp-resources`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-mcp-manager` | `packages/mcp/mcp-manager` | `@deepseek-ai/dsh-mcp-client`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-mcp-resources` | `packages/mcp/mcp-resources` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-plan-mode` | `packages/plan/plan-mode` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-agent-preset` | `packages/preset/agent-preset` | `@deepseek-ai/dsh-agent-preset-registry` |
| `@deepseek-ai/dsh-agent-preset-registry` | `packages/preset/agent-preset-registry` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-settings`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-persona` | `packages/preset/persona` | `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-ptc-runtime` | `packages/ptc-runtime/ptc-runtime` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-sandbox` |
| `@deepseek-ai/dsh-ptc-runtime-node` | `packages/ptc-runtime/ptc-runtime-node` | `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-ptc-runtime`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-sandbox` | `packages/sandbox/sandbox` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-sandbox-local` | `packages/sandbox/sandbox-local` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-windows-acl`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-sandbox-policy` | `packages/sandbox/sandbox-policy` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-sandbox-windows-acl` | `packages/sandbox/sandbox-windows-acl` | `@deepseek-ai/dsh-lazy-require`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-win32-process` |
| `@deepseek-ai/dsh-schedule` | `packages/schedule/schedule` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-api-session-controller`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-time`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-tool-schedule` | `packages/schedule/tool-schedule` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-sdk-client` | `packages/sdk/client` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sdk-protocol`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh` |
| `@deepseek-ai/dsh-sdk-protocol` | `packages/sdk/protocol` | `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-user-questions` |
| `@deepseek-ai/dsh-sdk-jsonrpc-server` | `packages/sdk/server` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-commands`, `@deepseek-ai/dsh-goal`, `@deepseek-ai/dsh-llm-deepseek-api-key`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-schedule`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-sdk-protocol`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-user-questions`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-session-log-export` | `packages/session-query/session-log-export` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-query` | `packages/session-query/session-query` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-format-catalog`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection-cache`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tool-todo` |
| `@deepseek-ai/dsh-session-query-sqlite` | `packages/session-query/session-query-sqlite` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-message-quotes` | `packages/session/message-quotes` | *(aucune)* |
| `@deepseek-ai/dsh-session-checkpoint-policy` | `packages/session/session-checkpoint-policy` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-session-format` | `packages/session/session-format` | `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-format-catalog` | `packages/session/session-format-catalog` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-compaction-image-offload`, `@deepseek-ai/dsh-session-format-v0-to-v1`, `@deepseek-ai/dsh-session-format-v1-to-v2`, `@deepseek-ai/dsh-session-format-v2-to-v3`, `@deepseek-ai/dsh-session-format-v3-to-v4`, `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-format-v0-to-v1` | `packages/session/session-format-v0-to-v1` | `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-util-time`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-format-v1-to-v2` | `packages/session/session-format-v1-to-v2` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-format-v0-to-v1`, `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-format-v2-to-v3` | `packages/session/session-format-v2-to-v3` | `@deepseek-ai/dsh-session-format-v0-to-v1`, `@deepseek-ai/dsh-session-format-v1-to-v2`, `@deepseek-ai/dsh-session-format` |
| `@deepseek-ai/dsh-session-format-v3-to-v4` | `packages/session/session-format-v3-to-v4` | `@deepseek-ai/dsh-session-format-v2-to-v3`, `@deepseek-ai/dsh-session-format` |
| `@deepseek-ai/dsh-session-log-deepseek` | `packages/session/session-log-deepseek` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-persistence` | `packages/session/session-persistence` | `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-persistence-jsonl` | `packages/session/session-persistence-jsonl` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-format-catalog`, `@deepseek-ai/dsh-session-format-v3-to-v4`, `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-projection` | `packages/session/session-projection` | `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-projection-cache` | `packages/session/session-projection-cache` | `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-stats` | `packages/session/session-stats` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-telemetry` | `packages/session/session-telemetry` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-telemetry-otel` | `packages/session/session-telemetry-otel` | `@deepseek-ai/dsh-anonymous-user-id`, `@deepseek-ai/dsh-command-feedback`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-message-feedback`, `@deepseek-ai/dsh-otel`, `@deepseek-ai/dsh-session-telemetry`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-session-title` | `packages/session/session-title` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-title-first-prompt-llm` | `packages/session/session-title-first-prompt-llm` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-title-llm`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-title-llm` | `packages/session/session-title-llm` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-title`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-session-turn-outline` | `packages/session/session-turn-outline` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-tool-working-directory` | `packages/session/tool-working-directory` | `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-working-directory` | `packages/session/working-directory` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt` |
| `@deepseek-ai/dsh-settings` | `packages/settings/settings` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-config-editor`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-bash-local` | `packages/shell/bash-local` | `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-bash-sandbox` | `packages/shell/bash-sandbox` | `@deepseek-ai/dsh-bash-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-shell` |
| `@deepseek-ai/dsh-pwsh-local` | `packages/shell/pwsh-local` | `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-pwsh-sandbox` | `packages/shell/pwsh-sandbox` | `@deepseek-ai/dsh-pwsh-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-shell` |
| `@deepseek-ai/dsh-shell` | `packages/shell/shell` | `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-subprocess` |
| `@deepseek-ai/dsh-shell-env` | `packages/shell/shell-env` | `@deepseek-ai/dsh-app-boot`, `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-bash` | `packages/shell/tool-bash` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-shell-env`, `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-bash-persistent` | `packages/shell/tool-bash-persistent` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-pwsh` | `packages/shell/tool-pwsh` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-shell-env`, `@deepseek-ai/dsh-shell`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-pwsh-persistent` | `packages/shell/tool-pwsh-persistent` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-skill` | `packages/skill/skill` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-skill-filesystem` | `packages/skill/skill-filesystem` | `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-home-paths`, `@deepseek-ai/dsh-skill` |
| `@deepseek-ai/dsh-skill-office` | `packages/skill/skill-office` | `@deepseek-ai/dsh-skill` |
| `@deepseek-ai/dsh-tool-skill` | `packages/skill/tool-skill` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-tool-workspace-dependencies` | `packages/skill/tool-workspace-dependencies` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-spill` | `packages/spill/spill` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-spill-local` | `packages/spill/spill-local` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-spill` |
| `@deepseek-ai/dsh-spill-policy` | `packages/spill/spill-policy` | `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-spill`, `@deepseek-ai/dsh-token-meter`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-fs-ssh` | `packages/ssh/fs-ssh` | `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-ssh` |
| `@deepseek-ai/dsh-sandbox-ssh` | `packages/ssh/sandbox-ssh` | `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-ssh` |
| `@deepseek-ai/dsh-ssh` | `packages/ssh/ssh` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-fs-sandbox`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-sandbox-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-ssh-helper-runtime` | `packages/ssh/ssh-helper-runtime` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-fs-sandbox`, `@deepseek-ai/dsh-fs`, `@deepseek-ai/dsh-http-proxy`, `@deepseek-ai/dsh-lazy-require`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-ptc-runtime-node`, `@deepseek-ai/dsh-ptc-runtime`, `@deepseek-ai/dsh-sandbox-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox-windows-acl`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-ssh`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-util-crypto`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-win32-process` |
| `@deepseek-ai/dsh-subprocess-ssh` | `packages/ssh/subprocess-ssh` | `@deepseek-ai/dsh-ssh`, `@deepseek-ai/dsh-subprocess-local`, `@deepseek-ai/dsh-subprocess` |
| `@deepseek-ai/dsh-storage` | `packages/storage/storage` | *(aucune)* |
| `@deepseek-ai/dsh-storage-domain` | `packages/storage/storage-domain` | `@deepseek-ai/dsh-storage` |
| `@deepseek-ai/dsh-storage-json` | `packages/storage/storage-json` | `@deepseek-ai/dsh-storage` |
| `@deepseek-ai/dsh-storage-sqlite` | `packages/storage/storage-sqlite` | `@deepseek-ai/dsh-storage` |
| `@deepseek-ai/dsh-subagent` | `packages/subagent/subagent` | `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-chunked-list`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-permission-presets`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-scope`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session-query`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-typert-protocol`, `@deepseek-ai/dsh-user-approval`, `@deepseek-ai/dsh-util-time`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-working-directory`, `@deepseek-ai/dsh-workspace` |
| `@deepseek-ai/dsh-subagent-acp` | `packages/subagent/subagent-acp` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout` |
| `@deepseek-ai/dsh-subagent-claude-code` | `packages/subagent/subagent-claude-code` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tool-subagent` |
| `@deepseek-ai/dsh-subagent-codex` | `packages/subagent/subagent-codex` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sdk-protocol`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-tool-subagent` |
| `@deepseek-ai/dsh-subagent-dsh-sdk` | `packages/subagent/subagent-dsh-sdk` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-sdk-client`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-subprocess` |
| `@deepseek-ai/dsh-subagent-fork-in-process` | `packages/subagent/subagent-fork-in-process` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent` |
| `@deepseek-ai/dsh-subagent-spawn-in-process` | `packages/subagent/subagent-spawn-in-process` | `@deepseek-ai/dsh-subagent` |
| `@deepseek-ai/dsh-tool-subagent` | `packages/subagent/tool-subagent` | `@deepseek-ai/dsh-agent-preset-registry`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-subagent-control` | `packages/subagent/tool-subagent-control` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-subprocess` | `packages/subprocess/subprocess` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-http-proxy` |
| `@deepseek-ai/dsh-subprocess-local` | `packages/subprocess/subprocess-local` | `@deepseek-ai/dsh-lazy-require`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-win32-process` |
| `@deepseek-ai/dsh-win32-process` | `packages/subprocess/win32-process` | `@deepseek-ai/dsh-error`, `@deepseek-ai/dsh-lazy-require` |
| `@deepseek-ai/dsh-agent-team` | `packages/team/agent-team` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-tool-agent-team` | `packages/team/tool-agent-team` | `@deepseek-ai/dsh-agent-team`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-otel` | `packages/telemetry/otel` | `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-terminal` | `packages/terminal/terminal` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error` |
| `@deepseek-ai/dsh-terminal-bash` | `packages/terminal/terminal-bash` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-lazy-require`, `@deepseek-ai/dsh-pwsh-local`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subprocess`, `@deepseek-ai/dsh-terminal`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-agent-loop-testkit` | `packages/test-support/agent-loop-testkit` | `@deepseek-ai/dsh-agent-loop`, `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-fs-local`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tool-executor-native`, `@deepseek-ai/dsh-tool-executor-ptc`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-client-test-runtime` | `packages/test-support/client-runtime` | `@deepseek-ai/dsh-api-gateway`, `@deepseek-ai/dsh-api-session-controller`, `@deepseek-ai/dsh-api-workspace-controller`, `@deepseek-ai/dsh-attachment`, `@deepseek-ai/dsh-client-connection`, `@deepseek-ai/dsh-client-hmr`, `@deepseek-ai/dsh-client-modules`, `@deepseek-ai/dsh-client-store`, `@deepseek-ai/dsh-client-ui-chat`, `@deepseek-ai/dsh-client-ui-context-menu`, `@deepseek-ai/dsh-client-ui-conversation`, `@deepseek-ai/dsh-client-ui-renderer`, `@deepseek-ai/dsh-client-ui-session-status`, `@deepseek-ai/dsh-client-ui-session`, `@deepseek-ai/dsh-client-ui-settings`, `@deepseek-ai/dsh-client-ui-slots`, `@deepseek-ai/dsh-client-web`, `@deepseek-ai/dsh-remote-mock`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-llm-mock-server` | `packages/test-support/llm-mock-server` | *(aucune)* |
| `@deepseek-ai/dsh-llm-replay` | `packages/test-support/llm-replay` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-compaction`, `@deepseek-ai/dsh-deepseek-llm-api-extensions`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session-format-catalog`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-util-values` |
| `@deepseek-ai/dsh-loader-smoke` | `packages/test-support/loader-smoke` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-http-proxy`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-remote-mock` | `packages/test-support/remote-mock` | `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-session-snapshot` | `packages/test-support/session-snapshot` | `@deepseek-ai/dsh-http-proxy`, `@deepseek-ai/dsh-llm-replay`, `@deepseek-ai/dsh-loader-smoke`, `@deepseek-ai/dsh-session-format`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-tool-testkit` | `packages/test-support/tool-testkit` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-tool-todo` | `packages/todo/tool-todo` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-session-projection`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-tools` |
| `@deepseek-ai/dsh-typert-generator` | `packages/typert/generator` | *(aucune)* |
| `@deepseek-ai/dsh-typert-loader` | `packages/typert/loader` | `@deepseek-ai/dsh-typert-registry` |
| `@deepseek-ai/dsh-typert-protocol` | `packages/typert/protocol` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-error` |
| `@deepseek-ai/dsh-typert-registry` | `packages/typert/registry` | *(aucune)* |
| `@deepseek-ai/dsh-atomic-write` | `packages/util/atomic-write` | `@deepseek-ai/dsh-error` |
| `@deepseek-ai/dsh-brand` | `packages/util/brand` | *(aucune)* |
| `@deepseek-ai/dsh-chunked-list` | `packages/util/chunked-list` | *(aucune)* |
| `@deepseek-ai/dsh-util-code-language` | `packages/util/code-language` | *(aucune)* |
| `@deepseek-ai/dsh-util-crypto` | `packages/util/crypto` | *(aucune)* |
| `@deepseek-ai/dsh-deque` | `packages/util/deque` | *(aucune)* |
| `@deepseek-ai/dsh-error` | `packages/util/error` | *(aucune)* |
| `@deepseek-ai/dsh-util-file-drag` | `packages/util/file-drag` | *(aucune)* |
| `@deepseek-ai/dsh-home-paths` | `packages/util/home-paths` | *(aucune)* |
| `@deepseek-ai/dsh-http-proxy` | `packages/util/http-proxy` | *(aucune)* |
| `@deepseek-ai/dsh-launch-environment` | `packages/util/launch-environment` | *(aucune)* |
| `@deepseek-ai/dsh-lazy-require` | `packages/util/lazy-require` | *(aucune)* |
| `@deepseek-ai/dsh-native-command` | `packages/util/native-command` | *(aucune)* |
| `@deepseek-ai/dsh-official-bundles` | `packages/util/official-bundles` | `@deepseek-ai/dsh-package-manifest` |
| `@deepseek-ai/dsh-output-retention` | `packages/util/output-retention` | *(aucune)* |
| `@deepseek-ai/dsh-package-manifest` | `packages/util/package-manifest` | *(aucune)* |
| `@deepseek-ai/dsh-plugin-detail` | `packages/util/plugin-detail` | *(aucune)* |
| `@deepseek-ai/dsh-plugin-market-index` | `packages/util/plugin-market-index` | `@deepseek-ai/dsh-package-manifest` |
| `@deepseek-ai/dsh-util-ripgrep` | `packages/util/ripgrep` | `@deepseek-ai/dsh-subprocess` |
| `@deepseek-ai/dsh-util-text-search` | `packages/util/text-search` | `@deepseek-ai/dsh-package-manifest` |
| `@deepseek-ai/dsh-util-time` | `packages/util/time` | *(aucune)* |
| `@deepseek-ai/dsh-timeout` | `packages/util/timeout` | *(aucune)* |
| `@deepseek-ai/dsh-util-values` | `packages/util/values` | *(aucune)* |
| `@deepseek-ai/dsh-util-workspace-path` | `packages/util/workspace-path` | *(aucune)* |
| `@deepseek-ai/dsh-tool-web` | `packages/web/tool-web` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-output-retention`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-web` |
| `@deepseek-ai/dsh-web` | `packages/web/web` | `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-package-manifest`, `@deepseek-ai/dsh-typert-protocol` |
| `@deepseek-ai/dsh-web-deepseek-api` | `packages/web/web-deepseek-api` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm-deepseek-account`, `@deepseek-ai/dsh-llm-deepseek-api-key`, `@deepseek-ai/dsh-llm-deepseek`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-web` |
| `@deepseek-ai/dsh-web-fetch-http` | `packages/web/web-fetch-http` | `@deepseek-ai/dsh-timeout`, `@deepseek-ai/dsh-web` |
| `@deepseek-ai/dsh-web-search-deepseek` | `packages/web/web-search-deepseek` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-deepseek-account`, `@deepseek-ai/dsh-launch-environment`, `@deepseek-ai/dsh-llm-deepseek`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-web` |
| `@deepseek-ai/dsh-tool-workflow` | `packages/workflow/tool-workflow` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-jobs`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-system-prompt`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-workflow` |
| `@deepseek-ai/dsh-workflow` | `packages/workflow/workflow` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-session` |
| `@deepseek-ai/dsh-workflow-ptc` | `packages/workflow/workflow-ptc` | `@deepseek-ai/dsh-agent`, `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-llm`, `@deepseek-ai/dsh-ptc-runtime`, `@deepseek-ai/dsh-sandbox-policy`, `@deepseek-ai/dsh-sandbox`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-subagent`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-util-values`, `@deepseek-ai/dsh-workflow`, `@deepseek-ai/dsh-working-directory` |
| `@deepseek-ai/dsh-workspace` | `packages/workspace/workspace` | `@deepseek-ai/dsh-brand`, `@deepseek-ai/dsh-session-persistence`, `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-storage`, `@deepseek-ai/dsh-typert-protocol` |
