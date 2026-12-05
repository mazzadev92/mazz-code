# @deepseek-ai/dsh-client-ui-input-trigger

## RÔLE EN UNE PHRASE
Input trigger pipeline: '/' and '@' detection, candidate menu, pick routing to registered sources

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/contract.ts` | Code source du module |
| `src/client/controller.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/MenuView.module.css` | Code source du module |
| `src/client/MenuView.tsx` | Code source du module |
| `src/client/service.ts` | Code source du module |
| `src/client/slots.ts` | Code source du module |
| `src/core/contract.ts` | Code source du module |
| `src/core/detect.ts` | Code source du module |
| `src/core/menu.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-input-trigger/package.json` |
| Modifier le comportement principal | `packages/client/ui-input-trigger/src/client/contract.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
