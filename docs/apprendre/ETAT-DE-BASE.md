# État de base du dépôt (Phase C5)

Référence enregistrée sur la branche `docs/annotated` pour prouver que les annotations n'introduisent aucun nouvel échec.

## 1. `pnpm install`
- `node_modules` déjà présent et opérationnel (`Node v24.22.1`, `pnpm 11.28.5`).

## 2. `pnpm run typecheck`
- **Résultat : SUCCÈS** (`5 passed, 0 failed, 0 skipped in 150.66s`, puis confirmé après le Lot 1).
  - `Host Typert` : PASS
  - `host compiler` : PASS
  - `client compiler` : PASS
  - `host aggregate check` : PASS
  - `client aggregate check` : PASS

## 3. `pnpm run lint`
- **Résultat : ÉCHEC technique (`tsgolint` OOM, code 1)**
  - `generate-typert` : a généré 41 artefacts en 53,9 s.
  - `scripts/run-oxlint.ts .` : `tsgolint` a échoué avec `fatal error: runtime: cannot allocate memory` (`exit status: exit code: 2`).

## 4. `pnpm test` (Vitest)
- **Statut : Exécution partielle observée (interrompue par redémarrage serveur)**
  - Suites observées **PASS** : `app-boot` (94), `llm-pi-ai` (59), `ptc-runtime-node` (65), `time-context` (25), `process-exit` (5, 1 skipped), `ui-chat` (183), `tool-executor-ptc` (178), `ui-conversation` (144), `ci-workflow` (74), `compaction-basic` (128), `subagent-codex` (57), `session-query-sqlite` (60), `tool-session-query` (101), `session-controller` (73), `ui-trajectory` (46), `run-gates` (164, 5 skipped), `webserver` (32).
  - Échecs / timeouts préexistants observés sous Windows :
    - `reapplies the descriptor model route and reasoning effort on cold resume`
    - `unloading the manager drains its live activations`
    - `aborts the current turn durably, parks accepted follow-ups, and settles after direct Agent followup`
    - `interrupts only the target while its resident descendant keeps running`
    - `[vitest-pool]: Timeout terminating forks worker for test files packages/experimental/timeline/tests/reports.spec.ts`
  - **Note** : Une exécution complète isolée de `pnpm test` et `python -m pytest services/mazz_control/tests -q` reste à finaliser pour disposer du décompte exact final.

## 5. `node scripts/annotation/verify-comments-only.mjs`
- **Résultat : SUCCÈS** (`[RESULTAT] OK : 8 fichier(s) vérifié(s), seuls des commentaires/docstrings ont changé.`).
