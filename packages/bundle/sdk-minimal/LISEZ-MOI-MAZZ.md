# @deepseek-ai/dsh-sdk-minimal

## RÔLE EN UNE PHRASE
The standalone minimal SDK profile bundle: JSON-RPC, one DeepSeek adapter, persistent shell, and JSONL sessions

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-agent-loop`
- `@deepseek-ai/dsh-attachment-local`
- `@deepseek-ai/dsh-compaction-basic`
- `@deepseek-ai/dsh-compaction-image-offload`
- `@deepseek-ai/dsh-deepseek-llm-api-extensions`
- `@deepseek-ai/dsh-fs-local`
- `@deepseek-ai/dsh-jobs-local`
- `@deepseek-ai/dsh-llm`
- `@deepseek-ai/dsh-llm-deepseek-api-key`
- `@deepseek-ai/dsh-llm-retry`
- `@deepseek-ai/dsh-mcp-resources`
- `@deepseek-ai/dsh-plugin-package-inventory-deepseek`
- `@deepseek-ai/dsh-sandbox-local`
- `@deepseek-ai/dsh-sandbox-policy`
- `@deepseek-ai/dsh-sdk-app`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-session-checkpoint-policy`
- `@deepseek-ai/dsh-session-log-deepseek`
- `@deepseek-ai/dsh-session-persistence-jsonl`
- `@deepseek-ai/dsh-session-projection`
- `@deepseek-ai/dsh-session-title`
- `@deepseek-ai/dsh-subprocess-local`
- `@deepseek-ai/dsh-system-prompt`
- `@deepseek-ai/dsh-terminal`
- `@deepseek-ai/dsh-terminal-bash`
- `@deepseek-ai/dsh-token-meter`
- `@deepseek-ai/dsh-tool-bash-persistent`
- `@deepseek-ai/dsh-tool-executor-native`
- `@deepseek-ai/dsh-tool-fs`
- `@deepseek-ai/dsh-tool-pwsh-persistent`
- `@deepseek-ai/dsh-tool-working-directory`
- `@deepseek-ai/dsh-tools`
- `@deepseek-ai/dsh-working-directory`

## UTILISÉ PAR
- `@deepseek-ai/dsh`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/sdk-minimal/package.json` |
| Modifier le comportement principal | `packages/bundle/sdk-minimal/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
