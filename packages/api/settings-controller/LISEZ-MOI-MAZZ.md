# @deepseek-ai/dsh-api-settings-controller

## RÔLE EN UNE PHRASE
Remote owner for the configuration surfaces over the settings-domain seams

## À QUOI ÇA SERT (analogie)
C'est le guichet de service qui reçoit les demandes de l'interface et les transmet au moteur.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/credentials.ts` | Code source du module |
| `src/index.ts` | Code source du module |
| `src/types.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-agent-preset-registry`
- `@deepseek-ai/dsh-credentials`
- `@deepseek-ai/dsh-native-command`
- `@deepseek-ai/dsh-session`
- `@deepseek-ai/dsh-settings`
- `@deepseek-ai/dsh-typert-protocol`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/api/settings-controller/package.json` |
| Modifier le comportement principal | `packages/api/settings-controller/src/credentials.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
