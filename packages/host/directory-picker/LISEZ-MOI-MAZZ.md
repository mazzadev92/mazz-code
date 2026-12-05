# @deepseek-ai/dsh-host-directory-picker

## RÔLE EN UNE PHRASE
Abstract workspace-directory picking seam (ctx.directoryPicker) for the DeepSeek Harness web GUI host

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-api-workspace-controller`
- `@deepseek-ai/dsh-host-directory-picker-browse`
- `@deepseek-ai/dsh-host-directory-picker-native`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/directory-picker/package.json` |
| Modifier le comportement principal | `packages/host/directory-picker/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
