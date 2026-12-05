# @deepseek-ai/dsh-client-ui-shortcuts

## RÔLE EN UNE PHRASE
Keyboard shortcut reference, recording, and local preference editing

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/Editor.tsx` | Code source du module |
| `src/client/feedback.ts` | Code source du module |
| `src/client/fixed.ts` | Code source du module |
| `src/client/Icons.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/Reference.module.css` | Code source du module |
| `src/client/Reference.tsx` | Code source du module |
| `src/client/store.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-shortcuts/package.json` |
| Modifier le comportement principal | `packages/client/ui-shortcuts/src/client/Editor.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
