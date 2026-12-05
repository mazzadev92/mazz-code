# @deepseek-ai/dsh-client-ui-chat

## RÔLE EN UNE PHRASE
Chat Conversation target, node definitions, renderers, and details surface

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/chat-settings.ts` | Code source du module |
| `src/client/apply.ts` | Code source du module |
| `src/client/chat/accessibility.module.css` | Code source du module |
| `src/client/chat/ApprovalCommand.tsx` | Code source du module |
| `src/client/chat/AssistantMarkdown.module.css` | Code source du module |
| `src/client/chat/AssistantMarkdown.tsx` | Code source du module |
| `src/client/chat/AssistantNodeView.tsx` | Code source du module |
| `src/client/chat/ChatFlow.tsx` | Code source du module |
| `src/client/chat/ChatGroupSeat.module.css` | Code source du module |
| `src/client/chat/ChatGroupSeat.tsx` | Code source du module |
| `src/client/chat/ChatNodeSeat.tsx` | Code source du module |
| `src/client/chat/ChatView.module.css` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-chat/package.json` |
| Modifier le comportement principal | `packages/client/ui-chat/src/chat-settings.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
