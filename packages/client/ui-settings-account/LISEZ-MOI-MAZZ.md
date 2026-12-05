# @deepseek-ai/dsh-client-ui-settings-account

## RÔLE EN UNE PHRASE
Manage DeepSeek login and open Platform billing pages

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/account-avatar.ts` | Code source du module |
| `src/client/account-refresh.ts` | Code source du module |
| `src/client/account-ui.ts` | Code source du module |
| `src/client/AccountAvatar.module.css` | Code source du module |
| `src/client/AccountAvatar.tsx` | Code source du module |
| `src/client/AccountMenu.module.css` | Code source du module |
| `src/client/AccountMenu.tsx` | Code source du module |
| `src/client/AccountOnboarding.tsx` | Code source du module |
| `src/client/AccountPlatformHost.tsx` | Code source du module |
| `src/client/AccountQuotaNotice.tsx` | Code source du module |
| `src/client/AccountSection.module.css` | Code source du module |
| `src/client/AccountSection.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-settings-account/package.json` |
| Modifier le comportement principal | `packages/client/ui-settings-account/src/client/account-avatar.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
