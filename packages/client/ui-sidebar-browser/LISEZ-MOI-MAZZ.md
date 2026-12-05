# @deepseek-ai/dsh-client-ui-sidebar-browser

## RÔLE EN UNE PHRASE
Sandboxed Web browser tabs for the right Sidebar

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/browser/BrowserController.ts` | Code source du module |
| `src/client/browser/BrowserFrame.ts` | Code source du module |
| `src/client/browser/BrowserNavigation.ts` | Code source du module |
| `src/client/browser/BrowserPage.ts` | Code source du module |
| `src/client/browser/BrowserPersistence.ts` | Code source du module |
| `src/client/browser/IframeImpl.ts` | Code source du module |
| `src/client/browser/store.ts` | Code source du module |
| `src/client/browser/url.ts` | Code source du module |
| `src/client/definition.tsx` | Code source du module |
| `src/client/electron/ElectronWebViewImpl.ts` | Code source du module |
| `src/client/electron/ElectronWebviewPresentation.ts` | Code source du module |
| `src/client/electron/pages.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-sidebar-browser/package.json` |
| Modifier le comportement principal | `packages/client/ui-sidebar-browser/src/client/browser/BrowserController.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
