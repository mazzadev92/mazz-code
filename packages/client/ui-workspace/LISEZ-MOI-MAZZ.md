# @deepseek-ai/dsh-client-ui-workspace

## RÔLE EN UNE PHRASE
Workspace picker plugin: one WorkspacePicker registered into the sidebar and empty-state workspace slots

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/contract/toast.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/navigation.ts` | Code source du module |
| `src/client/path-suffix.ts` | Code source du module |
| `src/client/pin-order.ts` | Code source du module |
| `src/client/rows/Rows.module.css` | Code source du module |
| `src/client/rows/Rows.tsx` | Code source du module |
| `src/client/rows/WorkspaceBrowser.module.css` | Code source du module |
| `src/client/rows/WorkspaceBrowser.tsx` | Code source du module |
| `src/client/rows/WorkspaceDialogs.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-workspace/package.json` |
| Modifier le comportement principal | `packages/client/ui-workspace/src/client/contract/slots.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
