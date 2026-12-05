# @deepseek-ai/dsh-host-authentication-token

## RÔLE EN UNE PHRASE
Default token authentication provider and HTTP cookie exchange

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/browser-auth.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-credentials`
- `@deepseek-ai/dsh-host-webserver`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/authentication-token/package.json` |
| Modifier le comportement principal | `packages/host/authentication-token/src/browser-auth.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
