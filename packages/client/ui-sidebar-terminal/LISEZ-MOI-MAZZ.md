# @deepseek-ai/dsh-client-ui-sidebar-terminal

## RÔLE EN UNE PHRASE
Interactive shell tabs for the right Sidebar

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/AgentTerminalOpener.tsx` | Code source du module |
| `src/client/face.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/LazyTerminalBody.tsx` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/terminal-cursor.ts` | Code source du module |
| `src/client/terminal-theme.ts` | Code source du module |
| `src/client/terminal.module.css` | Code source du module |
| `src/client/terminal.tsx` | Code source du module |
| `src/client/TerminalCleanup.module.css` | Code source du module |
| `src/client/TerminalCleanup.tsx` | Code source du module |
| `src/client/TerminalGuide.module.css` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar-terminal/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar-terminal/src/client/AgentTerminalOpener.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
