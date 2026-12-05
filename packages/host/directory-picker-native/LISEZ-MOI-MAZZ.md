# @deepseek-ai/dsh-host-directory-picker-native

## RÔLE EN UNE PHRASE
Native-OS-chooser backend of the directory-picker seam for the DeepSeek Harness web GUI host

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |
| `src/native-picker.ts` | Code source du module |
| `src/win32-dialog-bindings.ts` | Code source du module |
| `src/win32-dialog-host.ts` | Code source du module |
| `src/win32-dialog-logic.ts` | Code source du module |
| `src/win32-dialog-worker.ts` | Code source du module |
| `src/win32-dialog.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-host-directory-picker`
- `@deepseek-ai/dsh-native-command`

## UTILISÉ PAR
- `@deepseek-ai/dsh-host-directory-picker-auto`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/directory-picker-native/package.json` |
| Modifier le comportement principal | `packages/host/directory-picker-native/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
