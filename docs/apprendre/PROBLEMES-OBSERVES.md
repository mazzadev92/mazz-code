# Problèmes observés — MAZZ CODE

Ce fichier recense les problèmes connus découverts pendant l'annotation et les tests. Il est mis à jour à chaque phase.

---

## Problèmes bloquants (à corriger avant publication)

| # | Problème | Fichier concerné | Gravité | Statut |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `update-settings.ts` n'est pas encore annoté (en cours) | `apps/desktop/src/update-settings.ts` | Basse | Corrigé (Lot 12) |
| 2 | `SidebarRoot.module.css` n'était pas annoté (en cours) | `packages/client/ui-sidebar/src/client/SidebarRoot.module.css` | Basse | Corrigé (Lot 12) |

---

## Problèmes mineurs (cosmétique / documentation)

| # | Problème | Fichier concerné | Gravité | Statut |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Certains fichiers Python de `mazz_control` utilisent CRLF (fin de ligne Windows) | `services/mazz_control/*.py` | Très faible | Détecté par Git (warning seulement) |
| 2 | Les marqueurs `MAZZ-TODO` pointent vers des phases du plan qui n'existent pas encore toutes | Plusieurs fichiers | Très faible | Ouvert (dépend de l'avancement du plan) |

---

## Problèmes connus hérités (non corrigés, documentés uniquement)

| # | Problème | Emplacement | Note |
| :--- | :--- | :--- | :--- |
| 1 | Certains imports utilisent `@deepseek-ai/` (identifiant hérité du produit d'origine) | Plusieurs fichiers TypeScript | Remplacement prévu Phase 1 (identité) |
| 2 | `FishLogo` apparaît comme identifiant de marque hérité | `packages/client/ui-brand-official/` | Remplacement prévu Phase 4.4 (Marqueur P4.4) |

---

## Comment signaler un nouveau problème

1. Ouvre `docs/apprendre/PROBLEMES-OBSERVES.md`.
2. Ajoute une ligne dans le tableau approprié avec : numéro, description, fichier, gravité, statut.
3. Commit avec le message `docs(problems): <description courte>`.
