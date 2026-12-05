# @deepseek-ai/dsh-client-ui-secret-mask

## RÔLE EN UNE PHRASE
Web display masking for recognized credentials in sent user text

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/credential-formats.ts` | Code source du module |
| `src/client/credential-masks.ts` | Code source du module |
| `src/client/credential-scanner.ts` | Code source du module |
| `src/client/format-tables.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |
| `src/client/secret-rule.ts` | Code source du module |
| `src/client/SecretText.module.css` | Code source du module |
| `src/client/SecretText.tsx` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-secret-mask/package.json` |
| Modifier le comportement principal | `packages/client/ui-secret-mask/src/client/credential-formats.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
