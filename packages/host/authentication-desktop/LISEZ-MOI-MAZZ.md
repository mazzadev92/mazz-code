# @deepseek-ai/dsh-host-authentication-desktop

## RÔLE EN UNE PHRASE
Desktop private-channel authentication provider

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-client-connection`

## UTILISÉ PAR
- `@deepseek-ai/dsh-desktop-host`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/authentication-desktop/package.json` |
| Modifier le comportement principal | `packages/host/authentication-desktop/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
