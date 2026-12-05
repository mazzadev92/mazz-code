# @deepseek-ai/dsh-desktop-host

## RÔLE EN UNE PHRASE
Private Node-mode host process for the Electron desktop application

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/authentication.ts` | Code source du module |
| `src/cli.ts` | Code source du module |
| `src/fatal-diagnostic.ts` | Code source du module |
| `src/file-drag.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/operation-diagnostics.ts` | Code source du module |
| `src/platform-session.ts` | Code source du module |
| `src/quit-inspection.ts` | Code source du module |
| `src/update-tasks.ts` | Code source du module |
| `src/windows-cli-signals.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh`
- `@deepseek-ai/dsh-agent`
- `@deepseek-ai/dsh-app-boot`
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-host-authentication-desktop`
- `@deepseek-ai/dsh-host-webserver`
- `@deepseek-ai/dsh-jobs`
- `@deepseek-ai/dsh-plugin-manager`
- `@deepseek-ai/dsh-schedule`
- `@deepseek-ai/dsh-workspace`

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/desktop-host/package.json` |
| Modifier le comportement principal | `apps/desktop-host/src/authentication.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
