# @deepseek-ai/dsh-desktop

## RÔLE EN UNE PHRASE
MAZZ Code — Electron desktop shell for the local MAZZ runtime and plugins

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/account-backend.ts` | Code source du module |
| `src/backend-controller.ts` | Code source du module |
| `src/background-notice.ts` | Code source du module |
| `src/browser-guests.ts` | Code source du module |
| `src/client/styles.d.ts` | Code source du module |
| `src/client/welcome.tsx` | Code source du module |
| `src/client/WelcomePage.tsx` | Code source du module |
| `src/client-metadata.ts` | Code source du module |
| `src/command-installation.ts` | Code source du module |
| `src/command-management.ts` | Code source du module |
| `src/command-manager-entry.ts` | Code source du module |
| `src/core-package-set.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-api-gateway`
- `@deepseek-ai/dsh-error`

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/desktop/package.json` |
| Modifier le comportement principal | `apps/desktop/src/account-backend.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
