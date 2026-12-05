# @deepseek-ai/dsh-web-frontend

## RÔLE EN UNE PHRASE
Web application entry: vite build over the @deepseek-ai/dsh-client-web shell library; dist/ served by apps/cli's dsh web

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/main.ts` | Code source du module |
| `src/node-module-stub.ts` | Code source du module |
| `src/preview.ts` | Code source du module |
| `src/vite-env.d.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-message-quotes`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/web/package.json` |
| Modifier le comportement principal | `apps/web/src/main.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
