# @deepseek-ai/dsh-client-ui-settings-subagent

## RÔLE EN UNE PHRASE
Settings page of Subagent delegation on the dsh web client's Plugins page: recursion depth, parallel capacity, and the models agents may choose for subagents

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/subagent-card-controller.ts` | Code source du module |
| `src/client/subagent-limits-card-controller.ts` | Code source du module |
| `src/client/subagent-model-selection-card-controller.ts` | Code source du module |
| `src/client/SubagentCard.module.css` | Code source du module |
| `src/client/SubagentCard.tsx` | Code source du module |
| `src/client/SubagentLimitsFields.module.css` | Code source du module |
| `src/client/SubagentLimitsFields.tsx` | Code source du module |
| `src/client/SubagentModelSelectionFields.module.css` | Code source du module |
| `src/client/SubagentModelSelectionFields.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-settings-subagent/package.json` |
| Modifier le comportement principal | `packages/client/ui-settings-subagent/src/client/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
