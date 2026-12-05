# @deepseek-ai/dsh-client-ui-conversation

## RÔLE EN UNE PHRASE
Target-neutral Conversation assembly, shell, composer, queue, and view navigation

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/apply.ts` | Code source du module |
| `src/client/context-occupancy.ts` | Code source du module |
| `src/client/contract/composer-blocks.ts` | Code source du module |
| `src/client/contract/composer-submission.ts` | Code source du module |
| `src/client/contract/context-producer.ts` | Code source du module |
| `src/client/contract/conversation.ts` | Code source du module |
| `src/client/contract/draft-editor.ts` | Code source du module |
| `src/client/contract/groups.ts` | Code source du module |
| `src/client/contract/input.ts` | Code source du module |
| `src/client/contract/records.ts` | Code source du module |
| `src/client/contract/request-inspection.ts` | Code source du module |
| `src/client/contract/slots.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-conversation/package.json` |
| Modifier le comportement principal | `packages/client/ui-conversation/src/client/apply.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
