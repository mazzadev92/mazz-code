# @deepseek-ai/dsh-client-ui-theme

## RÔLE EN UNE PHRASE
Theme plugin: Host bootstrap for the pre-plugin palette; ThemeRuntime for light/dark/system state and icon replacements; --dsw-* token styles and Appearance settings row

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/boot-theme.ts` | Code source du module |
| `src/client/AppearanceRow.module.css` | Code source du module |
| `src/client/AppearanceRow.tsx` | Code source du module |
| `src/client/FontFamilyRow.module.css` | Code source du module |
| `src/client/FontFamilyRow.tsx` | Code source du module |
| `src/client/FontSettingsGroup.module.css` | Code source du module |
| `src/client/FontSettingsGroup.tsx` | Code source du module |
| `src/client/FontSizeRow.module.css` | Code source du module |
| `src/client/FontSizeRow.tsx` | Code source du module |
| `src/client/icon-sprite.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-theme/package.json` |
| Modifier le comportement principal | `packages/client/ui-theme/src/boot-theme.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
