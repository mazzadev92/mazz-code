# Glossaire pour débutant — MAZZ CODE

Ce glossaire explique tous les termes techniques du projet **sans aucun prérequis en programmation**. Chaque terme suit le même format : une définition courte, une analogie de la vie courante, et l'endroit exact où on le retrouve dans le projet.

---

### Branche (Git)
- **Définition** : Une copie parallèle du projet qui permet de travailler sur des modifications sans toucher à la version principale (`main`). Si quelque chose casse, la branche `main` reste intacte.
- **Analogie** : C'est comme faire une photocopie d'un document officiel pour écrire des notes au crayon dessus avant de recopier au propre.
- **Où on le voit ici** : Nous travaillons sur la branche `docs/annotated` ; la branche principale s'appelle `main`.

### Commit (Git)
- **Définition** : Un « point de sauvegarde » horodaté et nommé dans l'historique du projet. On peut revenir à n'importe quel commit passé en une commande.
- **Analogie** : Une sauvegarde nommée dans un jeu vidéo avant d'entrer dans un donjon difficile.
- **Où on le voit ici** : Chaque lot d'annotations produit un commit du type `docs(annot): lot 1 - identité`.

### Composant (React)
- **Définition** : Une brique d'interface réutilisable (un bouton, une barre latérale, une fenêtre de réglages) qui sait comment s'afficher et réagir aux clics. On assemble des composants pour construire toute l'application.
- **Analogie** : Des briques Lego spécialisées (une porte, une fenêtre, un mur) qu'on emboîte pour construire une maison.
- **Où on le voit ici** : Tous les fichiers `.tsx` dans `packages/client/` (par exemple `SettingsRoot.tsx` dans `ui-settings-general`).

### Electron
- **Définition** : Un outil qui permet de transformer un site web (HTML, CSS, JavaScript) en une vraie application de bureau Windows (.exe) avec sa propre fenêtre, ses menus et son icône.
- **Analogie** : Une coque de voiture autour d'un moteur web, pour qu'il roule sur le bureau Windows sans ouvrir Chrome.
- **Où on le voit ici** : Dans le dossier `apps/desktop/`, notamment `apps/desktop/src/main.ts` et `electron-builder.config.mjs`.

### FastAPI
- **Définition** : Un outil Python très rapide qui sert à créer un serveur web local répondant à des requêtes (des URL comme `/api/registry/models`). Il vérifie automatiquement que les données reçues et envoyées ont le bon format.
- **Analogie** : Un guichet d'accueil automatisé : tu poses une question au bon guichet, il vérifie ton formulaire et te donne la réponse.
- **Où on le voit ici** : Dans `services/mazz_control/app.py` et tous les fichiers `routes_*.py`.

### GGUF
- **Définition** : Un format de fichier unique qui contient un modèle d'intelligence artificielle prêt à être exécuté sur un ordinateur personnel (CPU ou GPU). Il regroupe les « poids » (la mémoire du modèle) et sa configuration.
- **Analogie** : Une cartouche de console de jeu : tout le jeu est dedans, prêt à être lu par la console (`llama.cpp`).
- **Où on le voit ici** : Les modèles locaux gérés par `services/mazz_control/` (par exemple dans `%USERPROFILE%\.mazz\`).

### Git
- **Définition** : Le logiciel qui enregistre l'historique complet de toutes les modifications faites sur les fichiers du projet. Il permet d'annuler une erreur, de comparer deux versions et de travailler sur des branches séparées.
- **Analogie** : Le « Contrôle + Z » géant et indestructible de tout le dossier du projet.
- **Où on le voit ici** : Le dossier caché `.git/` à la racine et les commandes `git status`, `git switch`, `git restore`.

### IPC (Inter-Process Communication)
- **Définition** : Le canal de messagerie interne entre le « processus principal » d'Electron (qui a accès aux fichiers du PC) et le « processus de rendu » (qui affiche les boutons à l'écran). Pour des raisons de sécurité, l'écran ne touche jamais directement le disque dur : il passe par l'IPC.
- **Analogie** : L'interphone entre la salle de restaurant (l'écran) et la cuisine (le système Windows).
- **Où on le voit ici** : `apps/desktop/src/ipc.ts` et `apps/desktop/src/platform-ipc.ts`.

### JavaScript (JS)
- **Définition** : Le langage de programmation natif des navigateurs web, utilisé aussi côté serveur grâce à Node.js. Il rend les pages interactives et orchestre les actions.
- **Analogie** : L'électricité dans une maison : le HTML est les murs, le CSS est la peinture, le JavaScript fait fonctionner les interrupteurs.
- **Où on le voit ici** : Les fichiers `.mjs` et `.js` (par exemple `apps/desktop/electron-builder.config.mjs` et `scripts/annotation/*.mjs`).

### Lint (Oxlint)
- **Définition** : Une vérification automatique qui lit le code sans l'exécuter pour repérer les erreurs de style, les variables oubliées ou les mauvaises pratiques. Ici, le projet utilise **Oxlint** (très rapide), et non ESLint.
- **Analogie** : Un correcteur orthographique et grammatical qui relit un manuscrit avant l'impression.
- **Où on le voit ici** : Configuration dans `.oxlintrc.json`, lancé avec `pnpm run lint`.

### llama.cpp
- **Définition** : Un moteur écrit en C++ qui permet de faire tourner des modèles d'IA au format GGUF directement sur un ordinateur standard (même sans grosse carte graphique). Il expose souvent un serveur local (`llama-server`).
- **Analogie** : Le lecteur DVD qui sait lire les disques GGUF.
- **Où on le voit ici** : Piloté par `services/mazz_control/core/local_runtime.py` et `app.py`.

### Module CSS
- **Définition** : Un fichier de style (`.css` ou `.module.css`) dont les noms de classes sont automatiquement isolés pour un seul composant. Ainsi, modifier la couleur d'un bouton dans un module ne casse pas un autre bouton ailleurs.
- **Analogie** : Des pots de peinture étiquetés « Cuisine uniquement » pour ne pas repeindre le salon par accident.
- **Où on le voit ici** : Les fichiers `.css` dans `packages/client/ui-*/src/`.

### Monorepo
- **Définition** : Un seul dépôt Git qui contient plusieurs applications et bibliothèques rangées dans des sous-dossiers, au lieu d'un dépôt séparé par outil. Cela permet de partager facilement du code entre la version bureau, la version web et le terminal.
- **Analogie** : Un immeuble de bureaux où chaque service a son étage (`apps/`, `packages/`, `services/`), mais tout le monde partage la même adresse.
- **Où on le voit ici** : Toute la structure de `D:\MAZZ AEI CODE\mazz-code`, configurée dans `pnpm-workspace.yaml` et `package.json`.

### Plugin Cordis
- **Définition** : La brique de base de ce projet : presque chaque fonctionnalité est un module indépendant (« plugin ») géré par le système **Cordis**. Un plugin déclare ce qu'il offre, ce dont il a besoin pour démarrer, et peut être activé ou désactivé proprement.
- **Analogie** : Des applications sur un téléphone : tu peux installer ou désactiver la calculatrice sans casser l'appareil photo.
- **Où on le voit ici** : `packages/bundle/web-app/src/index.ts` (qui liste les plugins chargés) et la majorité des dossiers `packages/`.

### pnpm
- **Définition** : Le gestionnaire de paquets utilisé par le projet pour installer les bibliothèques externes et lancer les scripts de vérification (`pnpm test`, `pnpm run lint`). Il est plus rapide et économe en disque que `npm`.
- **Analogie** : Le magasinier qui va chercher tous les outils externes dont le projet a besoin et les range proprement dans `node_modules/`.
- **Où on le voit ici** : `package.json` (`packageManager: "pnpm@11.28.5"`) et `pnpm-workspace.yaml`.

### Processus principal / Processus de rendu (Electron)
- **Définition** : Dans Electron, l'application est coupée en deux : le **processus principal** (coulisses, gère les fenêtres, les fichiers, les mises à jour) et le **processus de rendu** (scène, affiche l'interface React).
- **Analogie** : Le projectionniste en cabine (principal) et l'écran de cinéma (rendu).
- **Où on le voit ici** : `apps/desktop/src/main.ts` (principal) vs `packages/client/` (rendu).

### Provider (Fournisseur)
- **Définition** : Un service ou un moteur capable de répondre à une demande d'intelligence artificielle (local sur ton PC, GPU distant sur Kaggle/Modal, ou API cloud comme Groq/OpenRouter).
- **Analogie** : Un fournisseur d'électricité : que le courant vienne d'un panneau solaire sur ton toit (local) ou du réseau national (API), ta prise murale fonctionne pareil.
- **Où on le voit ici** : `packages/llm/` côté Node et `services/mazz_control/core/backends.py` côté Python.

### Quantisation (IQ4_XS, Q4_K_M, etc.)
- **Définition** : Une technique de compression qui réduit la taille mémoire d'un modèle d'IA (en arrondissant ses nombres internes) pour qu'il tienne dans la RAM ou la carte graphique d'un PC normal. Plus c'est compressé, plus c'est léger et rapide, avec une légère perte de précision.
- **Analogie** : Compresser une photo RAW de 50 Mo en JPEG de 3 Mo : elle prend beaucoup moins de place tout en restant très lisible.
- **Où on le voit ici** : Dans les noms de modèles GGUF mentionnés dans `services/mazz_control/` (ex. `IQ4_XS`).

### React
- **Définition** : La bibliothèque qui dessine l'interface graphique à l'écran et met à jour uniquement ce qui change quand tu cliques ou quand l'IA répond. Elle utilise du JSX/TSX (un mélange de TypeScript et de balises visuelles).
- **Analogie** : Un tableau d'affichage dynamique à la gare : quand un train a du retard, seule la ligne concernée change, pas tout le panneau.
- **Où on le voit ici** : Tous les paquets `packages/client/ui-*`.

### Route (API / FastAPI)
- **Définition** : Une adresse précise sur un serveur (par exemple `/v1/chat/completions` ou `/api/registry/models`) associée à une fonction qui traite la demande.
- **Analogie** : Un numéro de poste téléphonique interne : le `/1` mène au standard, le `/2` mène au SAV.
- **Où on le voit ici** : `services/mazz_control/app.py` et `routes_*.py`.

### SQLite
- **Définition** : Une base de données complète contenue dans un seul fichier sur le disque dur, sans serveur à installer. Elle stocke des tableaux structurés (quotas, registre de modèles, sessions).
- **Analogie** : Un classeur Excel ultra-rapide et fiable stocké dans un fichier `.db` ou `.sqlite`.
- **Où on le voit ici** : `services/mazz_control/core/quota_db.py` (et le futur registre prévu en phase 2 du plan).

### SSE (Server-Sent Events)
- **Définition** : Une connexion ouverte où le serveur envoie des morceaux de texte au fur et à mesure qu'ils sont produits, au lieu d'attendre la fin complète de la réponse. C'est ce qui fait apparaître la réponse de l'IA mot par mot.
- **Analogie** : Un téléscripteur ou des sous-titres en direct plutôt qu'une lettre reçue par la poste une fois finie.
- **Où on le voit ici** : `StreamingResponse` dans `services/mazz_control/app.py` et le client web.

### Token de design (`--dsw-*` / `--mazz-*`)
- **Définition** : Une variable CSS qui donne un nom clair à une couleur, une police ou un arrondi (par exemple `--mazz-bg-primary` au lieu de `#0B0F14`). Changer la valeur du token à un seul endroit met à jour toute l'application.
- **Analogie** : Un nuancier officiel d'architecte : on écrit « Bleu Nuit Marque » sur tous les plans ; si on change la nuance du pot « Bleu Nuit Marque », toute la maison suit.
- **Où on le voit ici** : `packages/client/ui-theme/src/styles/*.css`.

### Typecheck (Vérification des types)
- **Définition** : Une analyse automatique lancée par TypeScript qui vérifie que chaque fonction reçoit bien le bon type de données (un texte là où on attend un texte, un nombre là où on attend un nombre) avant même de lancer l'application.
- **Analogie** : Vérifier qu'on n'essaie pas de brancher une prise USB dans une prise secteur avant d'allumer le courant.
- **Où on le voit ici** : Lancé avec `pnpm run typecheck`.

### TypeScript (TS / TSX)
- **Définition** : Du JavaScript enrichi avec des « étiquettes de type » (texte, nombre, liste, objet précis) pour éviter les bugs bêtes. Les fichiers `.tsx` contiennent en plus du code visuel React.
- **Analogie** : Des boîtes transparentes avec une étiquette « Vis de 4 mm uniquement » au lieu de boîtes anonymes.
- **Où on le voit ici** : La grande majorité des fichiers dans `apps/` et `packages/`.

### Vitest
- **Définition** : L'outil qui exécute les tests automatisés du projet pour vérifier que les fonctions continuent de donner le bon résultat après une modification.
- **Analogie** : Une checklist de contrôle qualité en usine qui teste chaque bouton avant d'emballer le produit.
- **Où on le voit ici** : Les fichiers `*.test.ts` et les configs `vitest*.config.ts`, lancés avec `pnpm test`.

### Workspace (pnpm / VS Code)
- **Définition** : Dans **pnpm**, c'est le regroupement de tous les sous-projets du monorepo pour qu'ils se reconnaissent entre eux. Dans **VS Code**, c'est le fichier `.code-workspace` qui ouvre plusieurs dossiers d'un coup (ici le code modifiable + les dossiers de référence en lecture seule).
- **Analogie** : Un plan de travail d'atelier où tous tes tiroirs (dossiers) sont déjà ouverts à portée de main.
- **Où on le voit ici** : `pnpm-workspace.yaml` et `D:\MAZZ AEI CODE\MAZZ-CODE.code-workspace`.
