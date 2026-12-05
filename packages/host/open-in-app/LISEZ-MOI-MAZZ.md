# @deepseek-ai/dsh-host-open-in-app

## RÔLE EN UNE PHRASE
Host half of open-in-app: resolved application catalog, icons, and the launch endpoint as three webServer routes

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/catalog.ts` | Code source du module |
| `src/icons.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/internals.ts` | Code source du module |
| `src/resolver.ts` | Code source du module |
| `src/shared.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-launch-environment`
- `@deepseek-ai/dsh-native-command`
- `@deepseek-ai/dsh-subprocess`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/open-in-app/package.json` |
| Modifier le comportement principal | `packages/host/open-in-app/src/catalog.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
