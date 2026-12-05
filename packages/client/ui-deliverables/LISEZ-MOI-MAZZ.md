# @deepseek-ai/dsh-client-ui-deliverables

## RÔLE EN UNE PHRASE
Changed-files card with per-file comparison tabs, delivery cards, and clickable final-response file references for Web

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/changes.ts` | Code source du module |
| `src/client/ChangedFiles.module.css` | Code source du module |
| `src/client/ChangedFiles.tsx` | Code source du module |
| `src/client/changes-diff.ts` | Code source du module |
| `src/client/changes-summary.ts` | Code source du module |
| `src/client/Deliverables.module.css` | Code source du module |
| `src/client/Deliverables.tsx` | Code source du module |
| `src/client/file-actions.ts` | Code source du module |
| `src/client/FileDiff.module.css` | Code source du module |
| `src/client/FileDiff.tsx` | Code source du module |
| `src/client/host-read-store.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-deliverables/package.json` |
| Modifier le comportement principal | `packages/client/ui-deliverables/src/changes.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
