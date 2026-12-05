# @deepseek-ai/dsh-host-directory-picker-auto

## RÔLE EN UNE PHRASE
Adaptive chooser of the directory-picker seam: resolves the host situation at boot and mounts the native or browse backend for the DeepSeek Harness web GUI host

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/probe.ts` | Code source du module |
| `src/resolve.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-client-connection`
- `@deepseek-ai/dsh-client-ui-directory-picker-browse`
- `@deepseek-ai/dsh-client-ui-directory-picker-native`
- `@deepseek-ai/dsh-host-directory-picker-browse`
- `@deepseek-ai/dsh-host-directory-picker-native`
- `@deepseek-ai/dsh-host-webserver`
- `@deepseek-ai/dsh-launch-environment`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/directory-picker-auto/package.json` |
| Modifier le comportement principal | `packages/host/directory-picker-auto/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
