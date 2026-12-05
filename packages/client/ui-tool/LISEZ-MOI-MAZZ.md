# @deepseek-ai/dsh-client-ui-tool

## RÔLE EN UNE PHRASE
Client Tool call-tree renderer and keyed per-tool presentation slot

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/apply.ts` | Code source du module |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locale.ts` | Code source du module |
| `src/client/tool/components/AskQuestionCard.module.css` | Code source du module |
| `src/client/tool/components/AskQuestionCard.tsx` | Code source du module |
| `src/client/tool/components/ExitCodeBadge.module.css` | Code source du module |
| `src/client/tool/components/ExitCodeBadge.tsx` | Code source du module |
| `src/client/tool/components/QuestionToolRow.module.css` | Code source du module |
| `src/client/tool/components/QuestionToolRow.tsx` | Code source du module |
| `src/client/tool/components/ToolDetails.module.css` | Code source du module |
| `src/client/tool/components/ToolDetails.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-tool/package.json` |
| Modifier le comportement principal | `packages/client/ui-tool/src/client/apply.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
