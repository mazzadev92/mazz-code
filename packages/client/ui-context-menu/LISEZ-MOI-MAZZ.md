# @deepseek-ai/dsh-client-ui-context-menu

## RÔLE EN UNE PHRASE
Typed, plugin-extensible context menus with captured targets and shared Web presentation

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/Button.tsx` | Code source du module |
| `src/client/external-trigger.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/registry.ts` | Code source du module |
| `src/client/store.ts` | Code source du module |
| `src/client/target-key.ts` | Code source du module |
| `src/client/trigger.ts` | Code source du module |
| `src/client/types.ts` | Code source du module |
| `src/client/View.tsx` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-context-menu/package.json` |
| Modifier le comportement principal | `packages/client/ui-context-menu/src/client/Button.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
