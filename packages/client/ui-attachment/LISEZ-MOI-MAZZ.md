# @deepseek-ai/dsh-client-ui-attachment

## RÔLE EN UNE PHRASE
Dynamic attachment presentation plugin for conversation input, message-image, and trajectory image slots

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/AttachmentRail.module.css` | Code source du module |
| `src/AttachmentRail.tsx` | Code source du module |
| `src/client/ComposerAttachments.module.css` | Code source du module |
| `src/client/ComposerAttachments.tsx` | Code source du module |
| `src/client/drop-events.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/labels.ts` | Code source du module |
| `src/client/MessageImages.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/DropOverlay.module.css` | Code source du module |
| `src/DropOverlay.tsx` | Code source du module |
| `src/FileCard.module.css` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-attachment/package.json` |
| Modifier le comportement principal | `packages/client/ui-attachment/src/AttachmentRail.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
