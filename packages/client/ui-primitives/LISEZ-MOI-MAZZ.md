# @deepseek-ai/dsh-client-ui-primitives

## RÔLE EN UNE PHRASE
Pure React atoms for the dsh web UI: controls, icons, markdown, and JSON inspectors (zero cordis)

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/AnimatedRows.module.css` | Code source du module |
| `src/AnimatedRows.tsx` | Code source du module |
| `src/ansi.ts` | Code source du module |
| `src/BrandWordmark.tsx` | Code source du module |
| `src/Button.module.css` | Code source du module |
| `src/Button.tsx` | Code source du module |
| `src/Checkbox.module.css` | Code source du module |
| `src/Checkbox.tsx` | Code source du module |
| `src/clipboard.ts` | Code source du module |
| `src/code-file-icon-artwork.ts` | Code source du module |
| `src/code-file-types.ts` | Code source du module |
| `src/code-highlighting.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-primitives/package.json` |
| Modifier le comportement principal | `packages/client/ui-primitives/src/AnimatedRows.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
