# @deepseek-ai/dsh-client-ui-subagent

## RÔLE EN UNE PHRASE
Subagent conversation catalog, continuation routing UI, and '@' reference source

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/sidebar-chat/index.tsx` | Code source du module |
| `src/client/sidebar-chat/SidebarChat.module.css` | Code source du module |
| `src/client/slots.ts` | Code source du module |
| `src/client/SubagentHeaderLineage.module.css` | Code source du module |
| `src/client/SubagentHeaderLineage.tsx` | Code source du module |
| `src/client/SubagentReadOnlyComposer.module.css` | Code source du module |
| `src/client/SubagentReadOnlyComposer.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-subagent/package.json` |
| Modifier le comportement principal | `packages/client/ui-subagent/src/client/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
