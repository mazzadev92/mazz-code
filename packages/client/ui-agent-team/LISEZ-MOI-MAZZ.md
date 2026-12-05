# @deepseek-ai/dsh-client-ui-agent-team

## RÔLE EN UNE PHRASE
Web shared task board for a subagent tree

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/mount.ts` | Code source du module |
| `src/client/TeamBoard.module.css` | Code source du module |
| `src/client/TeamBoard.tsx` | Code source du module |
| `src/client/TeamCommandRow.module.css` | Code source du module |
| `src/client/TeamCommandRow.tsx` | Code source du module |
| `src/client/TeamDisableConfirmation.module.css` | Code source du module |
| `src/client/TeamDisableConfirmation.tsx` | Code source du module |
| `src/client/TeamModeToggle.module.css` | Code source du module |
| `src/client/TeamModeToggle.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-agent-team/package.json` |
| Modifier le comportement principal | `packages/client/ui-agent-team/src/client/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
