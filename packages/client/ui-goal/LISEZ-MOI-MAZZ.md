# @deepseek-ai/dsh-client-ui-goal

## RÔLE EN UNE PHRASE
Session goal surface: GoalBar docked above the composer, read from the goal session projection

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/activation-source.ts` | Code source du module |
| `src/client/goal-command-input.ts` | Code source du module |
| `src/client/GoalBar.module.css` | Code source du module |
| `src/client/GoalBar.tsx` | Code source du module |
| `src/client/GoalCommandInputView.module.css` | Code source du module |
| `src/client/GoalCommandInputView.tsx` | Code source du module |
| `src/client/GoalCommandReference.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/slots.ts` | Code source du module |
| `src/client/user-text-rules.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-goal/package.json` |
| Modifier le comportement principal | `packages/client/ui-goal/src/client/activation-source.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
