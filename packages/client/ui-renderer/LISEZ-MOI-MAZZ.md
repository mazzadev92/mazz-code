# @deepseek-ai/dsh-client-ui-renderer

## RÔLE EN UNE PHRASE
Browser UI renderer: React slot bindings, ctx.uiRenderer, and the assembled application root

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/app.tsx` | Code source du module |
| `src/client/bind.ts` | Code source du module |
| `src/client/bindings.tsx` | Code source du module |
| `src/client/errors.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/registry.ts` | Code source du module |
| `src/client/renderer.ts` | Code source du module |
| `src/client/scoped-slots.tsx` | Code source du module |
| `src/client/styles/document-styles.ts` | Code source du module |
| `src/client/use-sync-external-store.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-renderer/package.json` |
| Modifier le comportement principal | `packages/client/ui-renderer/src/client/app.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
