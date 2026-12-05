# @deepseek-ai/dsh-client-ui-session-status

## RÔLE EN UNE PHRASE
Client Session status table over Host reading records: running state, the effective pending interaction, and read or unread reminders shared by clients of one Host

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/acknowledge.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/model.ts` | Code source du module |
| `src/client/read.ts` | Code source du module |
| `src/client/status.ts` | Code source du module |
| `src/feed.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/spec.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-session-status/package.json` |
| Modifier le comportement principal | `packages/client/ui-session-status/src/client/acknowledge.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
