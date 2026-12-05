# @deepseek-ai/dsh-acp-app

## RÔLE EN UNE PHRASE
The dsh ACP profile bundle: automation-only JSON-RPC stdio and process lifecycle over dsh-base

## À QUOI ÇA SERT (analogie)
C'est la liste de courses complète qui assemble les bons plugins pour former l'application.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-acp`
- `@deepseek-ai/dsh-cmdline`

## UTILISÉ PAR
- `@deepseek-ai/dsh`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/bundle/acp-app/package.json` |
| Modifier le comportement principal | `packages/bundle/acp-app/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
