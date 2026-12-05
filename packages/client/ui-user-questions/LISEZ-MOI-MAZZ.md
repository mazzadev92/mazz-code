# @deepseek-ai/dsh-client-ui-user-questions

## RÔLE EN UNE PHRASE
Web ask_user_question composer takeover and plan-review presentation UI

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/draft-store.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/PlanReviewPanel.module.css` | Code source du module |
| `src/client/PlanReviewPanel.tsx` | Code source du module |
| `src/client/question-reply.ts` | Code source du module |
| `src/client/QuestionComposer.module.css` | Code source du module |
| `src/client/QuestionComposer.tsx` | Code source du module |
| `src/client/QuestionReplyView.module.css` | Code source du module |
| `src/client/QuestionReplyView.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-user-questions/package.json` |
| Modifier le comportement principal | `packages/client/ui-user-questions/src/client/contract/slots.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
