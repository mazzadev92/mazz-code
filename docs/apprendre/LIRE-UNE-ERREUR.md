# Lire une erreur — Les 15 erreurs les plus fréquentes

Quand une commande échoue dans le terminal, ne panique pas : lis toujours **les 3 dernières lignes** et la **première ligne rouge** (qui contient le nom du fichier et le numéro de ligne).

---

### 1. `EADDRINUSE: address already in use :::3080` (ou `7070`)
- **Cause** : Un serveur web ou le Control Plane tourne déjà sur ce port (souvent une ancienne fenêtre restée ouverte).
- **Solution** : Ferme l'autre terminal, ou cherche et arrête le processus dans PowerShell :
  ```powershell
  Get-NetTCPConnection -LocalPort 3080,7070 -ErrorAction SilentlyContinue | Select-Object LocalPort, OwningProcess
  Stop-Process -Id <NUMÉRO_PID>
  ```

### 2. `Cannot find module '...'` (Node.js / TypeScript)
- **Cause** : Les dépendances ne sont pas installées, ou les bibliothèques internes (`build:lib`) n'ont pas encore été compilées.
- **Solution** : Lance dans l'ordre :
  ```powershell
  pnpm install
  pnpm run build:lib
  ```

### 3. `error TS2307` / `error TS2322` (Erreur TypeScript lors de `pnpm run typecheck`)
- **Cause** : Un fichier a été modifié de manière incompatible (par exemple un nom de variable changé d'un côté mais pas de l'autre, ou un guillemet oublié).
- **Solution** : Regarde le chemin et le numéro de ligne affichés (`fichier.ts(42,10)`). Si tu viens juste de faire une modification et que tu ne comprends pas l'erreur, annule ton dernier changement :
  ```powershell
  git restore <chemin/du/fichier>
  ```

### 4. `pnpm : Le terme « pnpm » n'est pas reconnu...`
- **Cause** : `pnpm` n'est pas installé ou pas dans le `PATH` Windows.
- **Solution** : Active Corepack dans PowerShell (en administrateur si besoin) :
  ```powershell
  corepack enable
  corepack prepare pnpm@11.28.5 --activate
  ```

### 5. `Unsupported engine: wanted {"node":">=24.9.0"}`
- **Cause** : Ta version de Node.js est trop ancienne.
- **Solution** : Vérifie avec `node -v`, puis installe Node.js 24.9+ depuis https://nodejs.org/.

### 6. `ModuleNotFoundError: No module named 'fastapi'` (Python)
- **Cause** : Tu utilises le Python global de Windows au lieu de l'environnement virtuel `.venv` du Control Plane.
- **Solution** : Utilise toujours le Python du `.venv` :
  ```powershell
  .\services\mazz_control\.venv\Scripts\python.exe services\mazz_control\app.py
  ```

### 7. `SyntaxError: unterminated string literal` (Python ou JS)
- **Cause** : Un guillemet (`"` ou `'`) a été supprimé ou ajouté par erreur, ou un commentaire a été inséré à l'intérieur d'un texte entre guillemets.
- **Solution** : Ouvre le fichier à la ligne indiquée dans l'erreur et vérifie les guillemets, ou annule avec `git restore <fichier>`.

### 8. `oxlint` signale une erreur après une modification
- **Cause** : Une règle de propreté du code n'est pas respectée (par exemple une accolade cassée ou une variable inutilisée).
- **Solution** : Lis la règle indiquée par Oxlint. Si tu ne faisais qu'ajouter des commentaires, vérifie que tu n'as pas cassé une ligne de code autour.

### 9. `Vitest` échoue sur un test (`FAIL ...`)
- **Cause** : Soit un test était déjà en échec avant ton intervention (vérifie dans `docs/apprendre/ETAT-DE-BASE.md`), soit ta modification a changé un comportement ou un texte attendu par le test.
- **Solution** : Compare avec `ETAT-DE-BASE.md`. Si c'est un **nouvel** échec, relis la différence attendue vs reçue (`Expected` / `Received`) ou annule avec `git restore`.

### 10. `verify-comments-only.mjs` échoue (`Diff hors commentaires`)
- **Cause** : Tu as modifié une ligne de code réelle (même un seul caractère, un point-virgule ou une virgule) alors que tu voulais uniquement commenter.
- **Solution** : Regarde les lignes `Avant :` / `Après :` affichées par le script et corrige le fichier (ou `git restore <fichier>`).

### 11. `fatal: not a git repository`
- **Cause** : Ton terminal n'est pas dans `D:\MAZZ AEI CODE\mazz-code` (tu es probablement dans `D:\MAZZ AEI CODE` ou `C:\Users\...`).
- **Solution** : Place-toi dans le bon dossier :
  ```powershell
  cd "D:\MAZZ AEI CODE\mazz-code"
  ```

### 12. `error: Your local changes to the following files would be overwritten by checkout`
- **Cause** : Tu essaies de changer de branche Git alors que des fichiers sont modifiés et non enregistrés.
- **Solution** : Soit tu fais un commit de ton travail (`git add ...` puis `git commit -m "..."`), soit tu annules tes modifications en cours (`git restore .`).

### 13. `401 Unauthorized` ou `403 Forbidden` sur `http://127.0.0.1:7070/api/...`
- **Cause** : Les routes qui modifient le Control Plane exigent la clé locale `control.key` dans l'en-tête `X-Mazz-Key`.
- **Solution** : Utilise l'interface web du Control Plane (`http://127.0.0.1:7070`) plutôt qu'un appel brut sans clé.

### 14. `503 Service Unavailable` (`mazz_local_busy`)
- **Cause** : Le serveur local `llama-server` traite déjà une requête et la file d'attente (3 requêtes max) est pleine.
- **Solution** : Attends quelques secondes que la génération en cours se termine et réessaie.

### 15. `ENOENT: no such file or directory`
- **Cause** : Un script ou une commande cherche un fichier à un chemin qui n'existe pas (souvent parce qu'il faut d'abord exécuter `pnpm run build:lib` ou que le terminal est dans le mauvais dossier).
- **Solution** : Vérifie le chemin affiché dans l'erreur et assure-toi d'être dans `D:\MAZZ AEI CODE\mazz-code`.
