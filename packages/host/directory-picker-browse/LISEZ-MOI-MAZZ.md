# @deepseek-ai/dsh-host-directory-picker-browse

## RÔLE EN UNE PHRASE
In-app browsing backend of the directory-picker seam (listing/creation primitives over the host filesystem)

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-host-directory-picker`

## UTILISÉ PAR
- `@deepseek-ai/dsh-host-directory-picker-auto`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/directory-picker-browse/package.json` |
| Modifier le comportement principal | `packages/host/directory-picker-browse/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
