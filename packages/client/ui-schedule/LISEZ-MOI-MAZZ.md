# @deepseek-ai/dsh-client-ui-schedule

## RÔLE EN UNE PHRASE
Host task management page and Session reminder catalog

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/CalendarIcon.tsx` | Code source du module |
| `src/client/catalog-source.ts` | Code source du module |
| `src/client/CatalogFeedback.tsx` | Code source du module |
| `src/client/clear-ended.ts` | Code source du module |
| `src/client/ClockPicker.module.css` | Code source du module |
| `src/client/ClockPicker.tsx` | Code source du module |
| `src/client/DatePicker.module.css` | Code source du module |
| `src/client/DatePicker.tsx` | Code source du module |
| `src/client/definition.ts` | Code source du module |
| `src/client/DeleteToast.tsx` | Code source du module |
| `src/client/DeliveryHistory.tsx` | Code source du module |
| `src/client/editor-store.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-schedule/package.json` |
| Modifier le comportement principal | `packages/client/ui-schedule/src/client/CalendarIcon.tsx` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
