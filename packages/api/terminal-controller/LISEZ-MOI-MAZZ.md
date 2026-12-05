# @deepseek-ai/dsh-api-terminal-controller

## RÔLE EN UNE PHRASE
Session-owned interactive terminals with shell discovery, screen recovery and typed Remote control

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/agent.ts` | Code source du module |
| `src/client/bindings.ts` | Code source du module |
| `src/client/close-requests.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/inventory.ts` | Code source du module |
| `src/client/model.ts` | Code source du module |
| `src/client/retention.ts` | Code source du module |
| `src/client/roster.ts` | Code source du module |
| `src/client/shell-preference.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/retention.ts` | Code source du module |
| `src/screen.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-deque`
- `@deepseek-ai/dsh-lazy-require`
- `@deepseek-ai/dsh-subprocess`
- `@deepseek-ai/dsh-typert-protocol`
- `@deepseek-ai/dsh-util-values`

## UTILISÉ PAR
- `@deepseek-ai/dsh-terminal-panel`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/terminal-controller/package.json` |
| Modifier le comportement principal | `packages/api/terminal-controller/src/agent.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
