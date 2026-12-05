# @deepseek-ai/dsh-client-ui-settings

## RÔLE EN UNE PHRASE
Settings domain base plugin: shared configuration forms and the canonical settings slot-type contract

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/config-form-types.ts` | Code source du module |
| `src/client/config-form.ts` | Code source du module |
| `src/client/contract/slots.ts` | Code source du module |
| `src/client/developer-tools.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/schema.ts` | Code source du module |
| `src/client/settings-mirror.ts` | Code source du module |
| `src/css-modules.d.ts` | Code source du module |
| `src/developer-tools-settings.ts` | Code source du module |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh-client-test-runtime`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-settings/package.json` |
| Modifier le comportement principal | `packages/client/ui-settings/src/client/config-form-types.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
