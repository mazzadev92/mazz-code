# Parcours P0 — Sécuriser l'état de départ

Ce parcours correspond à la **Phase 0** du plan de construction (`08_PLAN_DE_CONSTRUCTION.md`).

---

## Fiche P0.1 — Vérifier Git et créer un point de sauvegarde
- **Objectif** : Sauvegarder l'état du dépôt avant toute modification.
- **Pourquoi** : Si une modification casse quelque chose, tu pourras toujours revenir exactement à ce point de départ.
- **Fichiers exacts** : Aucun fichier modifié, opération Git globale dans `D:\MAZZ AEI CODE\mazz-code`.
- **Avant** : Branche `main` (ou modifications en cours).
- **Après** : Un commit d'inventaire propre et une branche dédiée.
- **Étapes dans VS Code** :
  1. Ouvre le terminal intégré (`Ctrl+ù` ou menu `Terminal > Nouveau terminal`).
  2. Vérifie que tu es dans `D:\MAZZ AEI CODE\mazz-code`.
  3. Tape `git status` : vérifie qu'aucun fichier `.env` ou `.key` n'apparaît.
  4. Si des fichiers sont modifiés, tape :
     ```powershell
     git add -A
     git commit -m "chore: snapshot before MAZZ CODE rebuild"
     ```
- **Commande de test** : `git status`
- **Résultat attendu** : `nothing to commit, working tree clean`.
- **Comment annuler** : `git reset --soft HEAD~1` (annule le commit en gardant les fichiers).
- **Piège fréquent** : Ne jamais ajouter de fichier `.env` ou `.key` dans `git add`.

---

## Fiche P0.2 — Créer la branche de travail
- **Objectif** : Travailler sur une branche séparée sans jamais toucher à `main`.
- **Pourquoi** : `main` reste ta roue de secours intacte.
- **Étapes dans VS Code** :
  1. Dans le terminal : `git switch -c feat/mazz-code-v1` (ou reste sur `docs/annotated` si tu continues l'annotation).
- **Commande de test** : `git branch --show-current`
- **Résultat attendu** : Affiche le nom de ta branche.
- **Comment annuler** : `git switch main`
- **Piège fréquent** : Travailler directement sur `main`.

---

## Fiche P0.3 — Libérer les ports 3080 et 7070
- **Objectif** : S'assurer qu'aucun ancien serveur ne bloque les ports de test.
- **Pourquoi** : Deux programmes ne peuvent pas écouter sur le même numéro de port en même temps.
- **Étapes dans VS Code** :
  1. Dans le terminal PowerShell :
     ```powershell
     Get-NetTCPConnection -LocalPort 3080,7070 -ErrorAction SilentlyContinue | Select-Object LocalPort,OwningProcess
     ```
  2. Si rien ne s'affiche, les ports sont libres.
- **Résultat attendu** : Aucune ligne affichée (ports libres).
- **Comment annuler** : Non applicable (lecture seule).
- **Piège fréquent** : Tuer un processus système Windows sans vérifier son nom avec `Get-Process -Id <PID>`.
