# @deepseek-ai/dsh-client-ui-plan

## RÔLE EN UNE PHRASE
Plan mode controls, persistent transcript plan cards, and sidebar Markdown previews

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/failure-line.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/plan-definition.ts` | Code source du module |
| `src/client/plan-resource.ts` | Code source du module |
| `src/client/plan.ts` | Code source du module |
| `src/client/PlanCard.tsx` | Code source du module |
| `src/client/PlanModeControl.module.css` | Code source du module |
| `src/client/PlanModeControl.tsx` | Code source du module |
| `src/client/PlanPreview.module.css` | Code source du module |
| `src/client/PlanPreview.tsx` | Code source du module |
| `src/client/review-preview.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-plan/package.json` |
| Modifier le comportement principal | `packages/client/ui-plan/src/client/failure-line.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
