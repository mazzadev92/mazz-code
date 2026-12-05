# @deepseek-ai/dsh-client-ui-dockkit

## RÔLE EN UNE PHRASE
Docking layout kit: split-tree engine with invertible operations, and the React components that render and drive it (zero cordis)

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/components/dockkit.module.css` | Code source du module |
| `src/components/DockSurface.tsx` | Code source du module |
| `src/components/FloatLayer.tsx` | Code source du module |
| `src/components/measure.ts` | Code source du module |
| `src/components/PaneTree.tsx` | Code source du module |
| `src/components/pointer.ts` | Code source du module |
| `src/components/render.ts` | Code source du module |
| `src/components/TabBody.tsx` | Code source du module |
| `src/components/TabLayout.tsx` | Code source du module |
| `src/components/TabMenu.tsx` | Code source du module |
| `src/components/TabPanel.tsx` | Code source du module |
| `src/components/TabTitle.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-dockkit/package.json` |
| Modifier le comportement principal | `packages/client/ui-dockkit/src/components/dockkit.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
