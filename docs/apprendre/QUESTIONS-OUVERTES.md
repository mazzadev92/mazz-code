# Questions ouvertes — MAZZ CODE

Ce fichier recense les questions sans réponse qui nécessitent une décision ou une recherche avant de pouvoir avancer.

---

## Questions sur l'architecture

| # | Question | Contexte | Priorité |
| :--- | :--- | :--- | :--- |
| 1 | Le registre unifié (Phase 2) doit-il remplacer complètement `mazz_control` ou coexister avec lui ? | `services/mazz_control/`, `08_PLAN_DE_CONSTRUCTION.md` Phase 2 | Haute |
| 2 | Quel est le format exact du schéma SQLite pour le registre ? | `services/mazz_control/core/quota_db.py` | Haute |
| 3 | Les packages `llm-deepseek*` doivent-ils être totalement supprimés ou remplacés par des adaptateurs ? | `packages/bundle/web-app/src/index.ts` (Marqueur P3.7) | Haute |
| 4 | L'emblème Bioforge Leaf existe-t-il déjà ou doit-il être créé ? | `packages/client/ui-brand-official/` (Marqueur P4.4) | Moyenne |

---

## Questions sur l'identité (Phase 1)

| # | Question | Contexte | Priorité |
| :--- | :--- | :--- | :--- |
| 5 | Quel doit être le nom exact de l'application : "MAZZ CODE" ou "MAZZ ÆNGENIUM" ? | `apps/desktop/electron-builder.config.mjs` (Marqueur P1.5) | Haute |
| 6 | Quelle licence propriétaire s'applique à MAZZ CODE ? | `LICENSE`, `docs/legal/` (P1.10-P1.11) | Moyenne |

---

## Questions sur le déploiement (Phase 8)

| # | Question | Contexte | Priorité |
| :--- | :--- | :--- | :--- |
| 7 | Quel est le taille cible du package portable (ZIP) ? | `scripts/build/` | Moyenne |
| 8 | Le démarrage < 2 minutes inclut-il le lancement de MAZZ Control (Python) ? | `08_PLAN_DE_CONSTRUCTION.md` Phase 8.5 | Moyenne |

---

## Questions sur les tests (Phase H)

| # | Question | Contexte | Priorité |
| :--- | :--- | :--- | :--- |
| 9 | `pnpm run test` timed out — quel est le temps d'exécution attendu ? | Racine du dépôt | Basse |
| 10 | Les tests de mazz_control (316 passés) couvrent-ils toutes les routes API ? | `services/mazz_control/tests/` | Basse |

---

## Comment ajouter une question

1. Ouvre `docs/apprendre/QUESTIONS-OUVERTES.md`.
2. Ajoute une ligne dans le tableau approprié.
3. Quand la question est résolue, déplace-la vers `PROBLEMES-OBSERVES.md` (si c'est un bug) ou supprime-la (si c'était une incompréhension).
4. Commit avec le message `docs(questions): <description courte>`.
