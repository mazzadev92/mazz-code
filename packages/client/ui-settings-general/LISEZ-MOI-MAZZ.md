# @deepseek-ai/dsh-client-ui-settings-general

## RÔLE EN UNE PHRASE
Settings ownerless-copy and product onboarding plugin: the General section, shell trigger/header chrome content, settings dictionaries, and the versioned welcome notice

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/chrome.module.css` | Code source du module |
| `src/client/chrome.tsx` | Code source du module |
| `src/client/CurrentVersionRow.module.css` | Code source du module |
| `src/client/CurrentVersionRow.tsx` | Code source du module |
| `src/client/desktop-channel-source.ts` | Code source du module |
| `src/client/desktop-update-source.ts` | Code source du module |
| `src/client/DesktopChannelRow.module.css` | Code source du module |
| `src/client/DesktopChannelRow.tsx` | Code source du module |
| `src/client/DesktopUpdateIndicator.module.css` | Code source du module |
| `src/client/DesktopUpdateIndicator.tsx` | Code source du module |
| `src/client/DeveloperToolsRow.module.css` | Code source du module |
| `src/client/DeveloperToolsRow.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-settings-general/package.json` |
| Modifier le comportement principal | `packages/client/ui-settings-general/src/client/chrome.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
