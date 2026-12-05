# @deepseek-ai/dsh-client-ui-plugin-market

## RÔLE EN UNE PHRASE
Discover tab of the dsh web Plugins page: browse configured plugin market indexes and install their bundles

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/DiscoverSection.module.css` | Code source du module |
| `src/client/DiscoverSection.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/market-store.ts` | Code source du module |
| `src/client/PluginDetailSection.tsx` | Code source du module |
| `src/client/presentation.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-experimental-plugin-market-bundle`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-plugin-market/package.json` |
| Modifier le comportement principal | `packages/client/ui-plugin-market/src/client/DiscoverSection.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
