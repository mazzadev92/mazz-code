# @deepseek-ai/dsh-host-product-telemetry-otel

## RÔLE EN UNE PHRASE
Explicit product usage events exported through OpenTelemetry HTTP logs

## À QUOI ÇA SERT (analogie)
C'est le moteur en coulisses qui fait tourner le serveur et les processus locaux.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/index.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-otel`

## UTILISÉ PAR
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/host/product-telemetry-otel/package.json` |
| Modifier le comportement principal | `packages/host/product-telemetry-otel/src/index.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
