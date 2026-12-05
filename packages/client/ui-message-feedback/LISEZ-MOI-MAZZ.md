# @deepseek-ai/dsh-client-ui-message-feedback

## RÔLE EN UNE PHRASE
The Web feedback surface: per-message Like/Dislike in the assistant-message action strip and the feedback dialog behind both ratings and /feedback, backed by the messageFeedback and sessionFeedback Host Remotes

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/controller.ts` | Code source du module |
| `src/client/dialog.ts` | Code source du module |
| `src/client/FeedbackDialog.module.css` | Code source du module |
| `src/client/FeedbackDialog.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/MessageFeedbackActions.module.css` | Code source du module |
| `src/client/MessageFeedbackActions.tsx` | Code source du module |
| `src/client/slots.ts` | Code source du module |
| `src/client/surface.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-message-feedback/package.json` |
| Modifier le comportement principal | `packages/client/ui-message-feedback/src/client/controller.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
