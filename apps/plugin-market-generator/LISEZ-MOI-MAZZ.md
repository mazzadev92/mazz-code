# @deepseek-ai/dsh-plugin-market-generator

## RÔLE EN UNE PHRASE
Reference generator of plugin market index files from a list of npm packages and Git repositories

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/bin.ts` | Code source du module |
| `src/cli.ts` | Code source du module |
| `src/fetchers.ts` | Code source du module |
| `src/files.ts` | Code source du module |
| `src/generate.ts` | Code source du module |
| `src/metadata.ts` | Code source du module |
| `src/metrics.ts` | Code source du module |
| `src/packages.ts` | Code source du module |
| `src/sources.ts` | Code source du module |

## DÉPEND DE
- `@deepseek-ai/dsh-plugin-market-index`

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/plugin-market-generator/package.json` |
| Modifier le comportement principal | `apps/plugin-market-generator/src/bin.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
