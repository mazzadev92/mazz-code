# @deepseek-ai/dsh-client-ui-agent-preset

## RÔLE EN UNE PHRASE
Agent-preset surfaces: the default for later sessions, this session's seat, and the composition editor

## À QUOI ÇA SERT (analogie)
C'est un tiroir ou un écran précis de l'interface visuelle React.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `package.json` | Identité du paquet, dépendances et scripts |
| `src/client/AgentPresetLabel.module.css` | Code source du module |
| `src/client/AgentPresetLabel.tsx` | Code source du module |
| `src/client/AgentPresetSeat.module.css` | Code source du module |
| `src/client/AgentPresetSeat.tsx` | Code source du module |
| `src/client/AgentPresetSection.module.css` | Code source du module |
| `src/client/AgentPresetSection.tsx` | Code source du module |
| `src/client/analytics.ts` | Code source du module |
| `src/client/CreatePluginMenuItem.module.css` | Code source du module |
| `src/client/CreatePluginMenuItem.tsx` | Code source du module |
| `src/client/guide-locales.ts` | Code source du module |
| `src/client/index.ts` | Code source du module |
| `src/client/locales.ts` | Code source du module |

## DÉPEND DE
- *(Aucune dépendance interne au monorepo)*

## UTILISÉ PAR
- `@deepseek-ai/dsh`
- `@deepseek-ai/dsh-web-app`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Comprendre les dépendances | `packages/client/ui-agent-preset/package.json` |
| Modifier le comportement principal | `packages/client/ui-agent-preset/src/client/AgentPresetLabel.module.css` |

## NE TOUCHE PAS SANS COMPRENDRE
- Ne renomme pas le champ `"name"` dans `package.json` sans mettre à jour tous les paquets listés dans **UTILISÉ PAR**.
- Ne supprime pas les exports publics utilisés par d'autres paquets.

## COMMENT TESTER
```powershell
pnpm test
pnpm run typecheck
```
