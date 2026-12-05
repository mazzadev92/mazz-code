# @deepseek-ai/dsh-client-ui-trajectory

## RÔLE EN UNE PHRASE
Trajectory event ledger and timing overview with live tool-result inspection

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/code-program.ts` | Code source du module |
| `src/client/copy-codes.ts` | Code source du module |
| `src/client/duration-store.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/layout.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/string-wrapping-store.ts` | Code source du module |
| `src/client/timeline.ts` | Code source du module |
| `src/client/trajectory-assistant-definition.ts` | Code source du module |
| `src/client/trajectory-compaction-definition.ts` | Code source du module |
| `src/client/trajectory-contract.ts` | Code source du module |
| `src/client/trajectory-definition-common.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-trajectory/package.json` |
| Modifier le comportement principal | `packages/client/ui-trajectory/src/client/code-program.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
