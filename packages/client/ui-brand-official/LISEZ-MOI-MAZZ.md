# @deepseek-ai/dsh-client-ui-brand-official

## RÔLE EN UNE PHRASE
MAZZ Code brand identity and 3D ÆNGENIUM home studio emblem

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/Brand.module.css` | Code source du module |
| `src/client/Brand.tsx` | Code source du module |
| `src/client/hero3d-renderer.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/MazzHero3D.module.css` | Code source du module |
| `src/client/MazzHero3D.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-brand-official/package.json` |
| Modifier le comportement principal | `packages/client/ui-brand-official/src/client/Brand.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
