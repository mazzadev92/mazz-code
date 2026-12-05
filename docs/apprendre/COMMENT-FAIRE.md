# Comment faire — Recettes pas à pas (sans savoir coder)

Chaque recette indique **quel fichier ouvrir**, **quoi modifier**, **comment tester** et **comment annuler** en cas d'erreur.

> **Règle d'or avant chaque modification** : vérifie que tu es bien sur ta branche de travail (`git status` dans le terminal VS Code) et que tu as sauvegardé ton travail précédent.

---

### 1. Lancer l'application en mode Web (pour tester)
1. Dans VS Code, appuie sur `Ctrl+Shift+P`, tape `Tasks: Run Task` et choisis **« Lancer l'interface web »** (ou lance dans le terminal) :
   ```powershell
   node --import tsx/esm apps/cli/src/bin.ts web --port 3080 --no-open
   ```
2. Ouvre ton navigateur sur `http://127.0.0.1:3080`.
3. Pour arrêter le serveur : clique dans le terminal et appuie sur `Ctrl+C`.

### 2. Lancer le Control Plane Python (port 7070)
1. Dans VS Code, lance la tâche **« Lancer le Control Plane »**, ou dans le terminal :
   ```powershell
   .\services\mazz_control\.venv\Scripts\python.exe services\mazz_control\app.py
   ```
2. Ouvre `http://127.0.0.1:7070` pour voir le tableau de bord.

### 3. Changer un texte de l'interface
1. Cherche le texte exact dans VS Code avec `Ctrl+Shift+F` (Recherche globale).
2. Regarde les résultats dans `packages/client/` (souvent dans un dossier `locale/` ou un fichier `.tsx`).
3. Modifie **uniquement** le texte entre guillemets (ne supprime jamais les guillemets ni les accolades `{...}`).
4. Sauvegarde (`Ctrl+S`), puis lance la tâche **« Vérifier les types »** (`pnpm run typecheck`).

### 4. Changer une couleur ou une police (Design System)
1. Ouvre `packages/client/ui-theme/src/styles/` (c'est là que vivent les tokens CSS `--dsw-*` et `--mazz-*`).
2. Repère la variable de couleur (exemple : `#0B0F14` ou `#10B981`) et remplace-la par le nouveau code hexadécimal de la DA (`C:\Users\geekt\Desktop\MAZZ CODE PLAN\04_DA_MAZZ_AENGENIUM.md`).
3. Sauvegarde et recharge la page web (`F5`) pour voir le résultat.

### 5. Changer le titre de la fenêtre Desktop
1. Ouvre `apps/desktop/src/main.ts` (pour le titre Electron) et `packages/client/ui-layout/src/client/DocumentTitle.tsx` (pour le titre dynamique de l'onglet/fenêtre).
2. Repère les marqueurs `MAZZ-TODO[P1.5]`.
3. Remplace le texte du titre par `MAZZ CODE`.
4. Vérifie avec `pnpm run typecheck`.

### 6. Renommer la commande CLI (`dsh` -> `mazz`)
1. Ouvre `apps/cli/package.json` (section `"bin"`) et `apps/cli/src/bin.ts`.
2. Suis la fiche détaillée dans `docs/apprendre/PARCOURS/P1-IDENTITE.md`.
3. Régénère et vérifie l'aide : `pnpm run gen-cli-help` puis `pnpm run verify-cli-help`.

### 7. Ajouter un libellé de langue (traduction)
1. Ouvre le dossier `locale/` du paquet concerné (ex. `packages/client/ui-sidebar/src/client/locales.ts` ou fichiers JSON de locale).
2. Copie une ligne existante, garde exactement la même clé à gauche et change le texte à droite.
3. Lance `pnpm run typecheck` pour vérifier qu'aucune virgule ou clé ne manque.

### 8. Lancer les vérifications automatiques (Tests, Lint, Types)
- Vérifier les types : `pnpm run typecheck`
- Vérifier la propreté du code : `pnpm run lint`
- Lancer les tests : `pnpm test`
- Vérifier qu'on n'a modifié que des commentaires : `node scripts/annotation/verify-comments-only.mjs`

### 9. Lire une erreur
1. Lis toujours la **première erreur** affichée (les suivantes sont souvent des conséquences en cascade).
2. Repère le chemin du fichier et le numéro de ligne (ex. `apps/cli/src/bin.ts:42`).
3. Consulte `docs/apprendre/LIRE-UNE-ERREUR.md` pour les 15 erreurs les plus fréquentes.

### 10. Annuler un changement (sans paniquer)
- **Annuler les modifications d'un seul fichier** (pas encore commité) :
  ```powershell
  git restore chemin/du/fichier.ts
  ```
- **Annuler TOUTES les modifications non commitées** :
  ```powershell
  git restore .
  ```
- **Revenir sur la branche principale** (après avoir annulé ou commité) :
  ```powershell
  git switch main
  ```

### 11. Sauvegarder ton travail (Faire un commit Git)
1. Vérifie ce qui a changé :
   ```powershell
   git status
   ```
2. Ajoute les fichiers voulus (vérifie qu'aucun fichier `.env` ou `.key` n'apparaît) :
   ```powershell
   git add chemin/du/fichier.ts
   ```
3. Crée le point de sauvegarde avec un message clair :
   ```powershell
   git commit -m "feat: description courte de ce que tu as changé"
   ```
