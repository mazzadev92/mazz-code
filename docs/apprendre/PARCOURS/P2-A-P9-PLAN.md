# Plan des parcours P2 à P9 (à compléter au fil de l'avancement)

Les fiches détaillées **P0** et **P1** sont prêtes dans ce dossier. Voici le plan détaillé des fiches pour les phases **P2 à P9** du document `08_PLAN_DE_CONSTRUCTION.md` :

| Phase | Fichier / Thème | Fiches prévues | Référence plan |
| :--- | :--- | :--- | :--- |
| **P2** | Control Plane et registre unifié | P2.1 Remplacer `mazz_control` ; P2.2 Schéma SQLite ; P2.3 Migration sources ; P2.4 Déduplication `(repo_id, file_name, quant)` ; P2.5 Routes `/api/registry/*` ; P2.6 Compatibilité ; P2.7 Proxy web ; P2.8 Sécurité `control.key` | `08` Phase 2 + `05 §3` |
| **P3** | Fournisseurs et routage | P3.1 Adaptateur OpenAI-compatible ; P3.2 Adaptateur Anthropic ; P3.3 Profils YAML ; P3.4 Circuit breaker ; P3.5 Routeur ; P3.6 État UI ; P3.7 Retrait `llm-deepseek*` | `08` Phase 3 + `05 §4` |
| **P4** | Coque et Direction Artistique | P4.1 Tokens `--mazz-*` ; P4.2 IBM Plex Mono ; P4.3 Retrait Montserrat ; P4.4 Bioforge Leaf ; P4.5 `MazzHero3D` ; P4.6 Compression GLB ; P4.7–P4.11 Coque 3 volets, D-01, D-02, D-03, états réels | `08` Phase 4 + `03` + `04` |
| **P5** | Écrans principaux | P5.1 Accueil ; P5.2 Session ; P5.3 Sidebar ; P5.4 Dock droit ; P5.5–P5.8 Réglages ; P5.9–P5.15 Modèles, Calcul, Jobs, Palette, Terminal, Fichiers, 3D | `08` Phase 5 + `07` |
| **P6** | Pipelines multimodales & Planner | P6.1 Texte/code ; P6.2 RAG ; P6.3 Science ; P6.4 Image ; P6.5 Audio ; P6.6 3D ; P6.7 Vidéo ; P6.5.1–P6.5.8 Planner `mazz.plan/v1` | `08` Phases 6 & 6.5 + `06` + `14` |
| **P7** | GPU distant & Pool gratuit | P7.1–P7.10 `DeploymentService`, Kaggle, Modal, upload chunké ; P7.5.1–P7.5.7 Pool gratuit et quotas | `08` Phases 7 & 7.5 + `15` |
| **P8** | Packaging, démarrage < 2 min, Mesh/MCP | P8.1–P8.7 Electron Builder NSIS/portable + Ed25519 ; P8.5.1–P8.5.6 Pack 0.6B ; P8.6.1–P8.6.6 Mesh + MCP | `08` Phases 8, 8.5, 8.6 + `16`, `17`, `18`, `20` |
| **P9** | Durcissement, recette et benchmarks | P9.1–P9.10 Sécurité, charge, hors ligne, accessibilité ; P9.5.1–P9.5.6 Benchmarks B1–B6 | `08` Phases 9 & 9.5 + `19` |
