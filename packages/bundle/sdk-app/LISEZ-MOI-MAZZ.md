# @deepseek-ai/dsh-sdk-app

## RÔLE EN UNE PHRASE
The dsh SDK profile bundle: stdio JSON-RPC serving and process lifecycle over dsh-base

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-client-file-upload`
- `@deepseek-ai/dsh-cmdline`
- `@deepseek-ai/dsh-deliverable-file-references`
- `@deepseek-ai/dsh-file-reference-local`
- `@deepseek-ai/dsh-office-kit`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-sdk-jsonrpc-server`
- `@deepseek-ai/dsh-skill-office`
- `@deepseek-ai/dsh-time-context`
- `@deepseek-ai/dsh-tool-ask-user`
- `@deepseek-ai/dsh-tool-office`
- `@deepseek-ai/dsh-tool-present`
- `@deepseek-ai/dsh-tool-schedule`
- `@deepseek-ai/dsh-tool-workspace-dependencies`
- `@deepseek-ai/dsh-workspace`

## UTILISÉ PAR
- `@deepseek-ai/dsh`
- `@deepseek-ai/dsh-sdk-minimal`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/sdk-app/package.json` |
| Modifier le comportement principal | `packages/bundle/sdk-app/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
