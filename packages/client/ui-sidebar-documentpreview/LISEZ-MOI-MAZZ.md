# @deepseek-ai/dsh-client-ui-sidebar-documentpreview

## RÔLE EN UNE PHRASE
Extensible Sidebar previews for Office documents, spreadsheets, Markdown, code, images, PDF, HTML, and plain text

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/code/CodeBody.module.css` | Code source du module |
| `src/client/code/CodeBody.tsx` | Code source du module |
| `src/client/code/index.ts` | Code source du module |
| `src/client/code/locales.ts` | Code source du module |
| `src/client/definition.ts` | Code source du module |
| `src/client/document/contract.ts` | Code source du module |
| `src/client/document/registry.ts` | Code source du module |
| `src/client/document/resource-group.ts` | Code source du module |
| `src/client/document/suffix.ts` | Code source du module |
| `src/client/document/tab-lifetime.ts` | Code source du module |
| `src/client/document/unviewable.ts` | Code source du module |
| `src/client/excel/asset-imports.d.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar-documentpreview/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar-documentpreview/src/client/code/CodeBody.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
