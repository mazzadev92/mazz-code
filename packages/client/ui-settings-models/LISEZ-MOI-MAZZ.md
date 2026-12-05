# @deepseek-ai/dsh-client-ui-settings-models

## RÔLE EN UNE PHRASE
Models settings and shared product-onboarding dialogs over existing settings and credential joins

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/apiKey.ts` | Code source du module |
| `src/client/ApiKeyInput.tsx` | Code source du module |
| `src/client/CustomProviderCard.tsx` | Code source du module |
| `src/client/DeepSeekModelsEditor.tsx` | Code source du module |
| `src/client/DeepSeekOnboardingDialog.module.css` | Code source du module |
| `src/client/DeepSeekOnboardingDialog.tsx` | Code source du module |
| `src/client/EditorFooter.tsx` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/MazzEngineSection.module.css` | Code source du module |
| `src/client/MazzEngineSection.tsx` | Code source du module |
| `src/client/ModelInputTypes.tsx` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-settings-models/package.json` |
| Modifier le comportement principal | `packages/client/ui-settings-models/src/client/apiKey.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
