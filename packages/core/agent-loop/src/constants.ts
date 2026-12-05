/**
 * ======================================================================
 * FICHIER : packages/core/agent-loop/src/constants.ts
 * RÔLE : Valeurs par défaut partagées du planificateur de cycle agent.
 * EN CLAIR : C'est le fichier de constantes du cycle agent. Il définit la valeur par défaut du nombre maximal d'appels d'outils
 * parallèles sûrs par pas d'agent.
 * ENTRÉES : Aucune (export de constantes uniquement).
 * SORTIES : Constante DEFAULT_MAX_PARALLEL_TOOL_CALLS.
 * DÉPEND DE : aucune
 * UTILISÉ PAR : agent.ts, index.ts, autres modules du cycle agent
 * SI TU MODIFIES : Ne pas changer DEFAULT_MAX_PARALLEL_TOOL_CALLS sans évaluer l'impact sur les performances.
 * NE TOUCHE PAS : La valeur 10 est le défaut pour les appels parallèles sûrs par pas.
 * COMMENT TESTER : pnpm run typecheck
 * PLAN : Phase 5 (cycle agent)
 * ======================================================================
 */
/** Shared agent-loop scheduler defaults.
 * @module dsh-agent-loop/constants
 */

/** Default maximum in-flight parallel-safe calls per agent step. */
export const DEFAULT_MAX_PARALLEL_TOOL_CALLS = 10
