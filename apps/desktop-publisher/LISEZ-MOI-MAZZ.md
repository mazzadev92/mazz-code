# @deepseek-ai/dsh-desktop-publisher

## RÔLE EN UNE PHRASE
Private Desktop release metadata, rollout and website publisher

## À QUOI ÇA SERT (analogie)
C'est une porte d'entrée du bâtiment : le point de départ que l'utilisateur lance directement.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/cos-operation.ts` | Code source du module |
| `src/desktop-auto-update-environment.mjs` | Code source du module |
| `src/desktop-cos.ts` | Code source du module |
| `src/desktop-publication-failure.ts` | Code source du module |
| `src/desktop-publish-config.ts` | Code source du module |
| `src/desktop-publish-cos.ts` | Code source du module |
| `src/desktop-publish-qualification.mjs` | Code source du module |
| `src/desktop-publish-record.ts` | Code source du module |
| `src/desktop-publish-route.ts` | Code source du module |
| `src/desktop-publish-targets.ts` | Code source du module |
| `src/desktop-publish.ts` | Code source du module |
| `src/desktop-purge-recovery.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- *(Point d'entrée ou chargé dynamiquement par un bundle)*

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `apps/desktop-publisher/package.json` |
| Modifier le comportement principal | `apps/desktop-publisher/src/cos-operation.ts` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
