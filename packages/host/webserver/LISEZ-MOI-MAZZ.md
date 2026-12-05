# @deepseek-ai/dsh-host-webserver

## RÔLE EN UNE PHRASE
Web route-registration plugin: HTTP and upgrade routes, per-Peer index transform taps, and static dist fallback

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/injections.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-deepseek-account`
- `@deepseek-ai/dsh-desktop-host`
- `@deepseek-ai/dsh-experimental-webworker-runtime`
- `@deepseek-ai/dsh-host-authentication-token`
- `@deepseek-ai/dsh-host-directory-picker-auto`
- `@deepseek-ai/dsh-host-frontend-static`
- `@deepseek-ai/dsh-web-app`
- `@deepseek-ai/dsh-webhook-github`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/webserver/package.json` |
| Modifier le comportement principal | `packages/host/webserver/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
