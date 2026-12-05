# @deepseek-ai/dsh-client-ui-model-selection

## RÔLE EN UNE PHRASE
Model selection over the shared model catalog, Session projection, and session.selectModel

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/catalog.ts` | Code source du module |
| `src/client/directory.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/ModelSelect.module.css` | Code source du module |
| `src/client/ModelSelect.tsx` | Code source du module |
| `src/client/provider-order.ts` | Code source du module |
| `src/client/service.ts` | Code source du module |
| `src/client/slots.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-model-selection/package.json` |
| Modifier le comportement principal | `packages/client/ui-model-selection/src/client/catalog.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
