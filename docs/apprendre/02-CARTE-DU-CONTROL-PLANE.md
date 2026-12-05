# 02 — Carte du Control Plane (`services/mazz_control`)

Le **Control Plane** est le serveur Python FastAPI qui tourne sur `http://127.0.0.1:7070`. C'est le « chef de cuisine » : il reçoit les demandes d'IA, choisit le bon moteur (local, GPU distant ou API), gère les quotas et protège les clés secrètes.

---

## 1. Routes FastAPI actuelles

### Point d'entrée principal (`services/mazz_control/app.py`)
| Méthode | Route | Rôle |
| :--- | :--- | :--- |
| `GET` | `/` | Tableau de bord HTML du Control Plane |
| `GET` | `/api/quota` | Résumé du quota actif |
| `GET` | `/api/quotas` | Liste complète des quotas enregistrés |
| `GET` | `/api/session/status` | État réel de la session et du moteur local |
| `POST` | `/api/desktop/shutdown` | Arrêt propre déclenché par l'app Desktop |
| `GET` | `/v1/models` | Liste des modèles au format OpenAI |
| `POST` | `/v1/chat/completions` | Inférence texte/code compatible OpenAI (avec streaming SSE et repli local) |

### Bibliothèque, modèles et sessions (`services/mazz_control/routes_library.py`)
| Méthode | Route | Rôle |
| :--- | :--- | :--- |
| `GET` | `/api/library` | Liste des modèles locaux et publics |
| `GET` | `/api/models` | Liste des modèles disponibles |
| `GET` | `/api/models/public` | Catalogue public Hugging Face |
| `POST` | `/api/models/download` | Lance le téléchargement d'un modèle |
| `GET` | `/api/models/downloads` | État des téléchargements en cours |
| `DELETE` | `/api/models/downloads/{download_id}` | Annule un téléchargement |
| `POST` | `/api/models/upload-local` | Enregistre un GGUF local |
| `POST` | `/api/models/delete` | Supprime un modèle local |
| `POST` | `/api/models/upload-hf` | Envoie un modèle vers Hugging Face |
| `POST` | `/api/models/swap` | Change le modèle actif dans `llama-server` |
| `POST` | `/api/models/select-active` | Sélectionne le modèle actif |
| `POST` | `/api/runtime/stop` | Arrête le moteur local |
| `GET` | `/api/backends` | Liste des backends configurés |
| `POST` | `/api/backends` | Ajoute un backend |
| `DELETE` | `/api/backends/{backend_id}` | Supprime un backend |
| `POST` | `/api/backends/scan-lan` | Scanne le réseau local pour trouver des moteurs |
| `POST` | `/api/run` | Exécute un modèle |
| `POST` | `/api/session/start` | Démarre une session suivie |
| `POST` | `/api/session/stop` | Termine une session suivie |

### Compatibilité Anthropic & Modalités (`routes_anthropic.py`, `routes_images.py`, `routes_videos.py`, `routes_3d.py`)
| Méthode | Route | Fichier | Rôle |
| :--- | :--- | :--- | :--- |
| `POST` | `/v1/messages` | `routes_anthropic.py` | API compatible Anthropic |
| `POST` | `/v1/messages/count_tokens` | `routes_anthropic.py` | Comptage de jetons |
| `POST` | `/v1/images/generations` | `routes_images.py` | Génération d'images |
| `POST` | `/v1/videos/generations` | `routes_videos.py` | Génération de vidéos |
| `POST` | `/v1/3d/generations` | `routes_3d.py` | Génération 3D |

### Calcul distant (`services/mazz_control/compute/routes.py`)
| Méthode | Route | Rôle |
| :--- | :--- | :--- |
| `GET` | `/compute/providers` | Liste des fournisseurs GPU (Kaggle, Modal, etc.) |
| `POST` | `/compute/providers/{provider_id}/configure` | Configure un fournisseur |
| `POST` | `/compute/providers/{provider_id}/stop` | Arrête un fournisseur |
| `GET` | `/compute/sources` | Sources de modèles disponibles pour l'envoi |
| `POST` | `/compute/send` | Envoie et déploie un modèle sur un GPU distant |
| `GET` | `/compute/jobs` | Liste des jobs distants |
| `GET` | `/compute/jobs/{job_id}` | Détail d'un job |
| `GET` | `/compute/serving` | Instances actuellement en ligne |
| `GET` | `/compute/catalog` | Catalogue de scripts/recettes GPU |
| `GET` | `/compute/services` | Services distants disponibles |
| `GET` | `/compute/logs` | Liste des journaux de calcul |
| `GET` | `/compute/logs/{name}` | Lecture d'un journal |

---

## 2. Modules internes (`core/` et `compute/`)

### `services/mazz_control/core/`
| Module | Rôle |
| :--- | :--- |
| `backends.py` | Gestion des backends distants et locaux |
| `breaker.py` | Disjoncteur (circuit breaker) : évite d'insister sur un serveur en panne |
| `downloads.py` | Téléchargement de modèles avec suivi |
| `gguf_meta.py` | Lecture des métadonnées d'un fichier `.gguf` |
| `hf_sync.py` | Synchronisation avec Hugging Face |
| `job_object.py` | Gestion des processus Windows (Job Objects) pour éviter les zombies |
| `library.py` | Inventaire de la bibliothèque de modèles |
| `local_runtime.py` | Pilotage de `llama-server` local |
| `paths.py` | Résolution des chemins dans `%USERPROFILE%\.mazz\` |
| `public_models.py` | Catalogue des modèles publics |
| `quotas.py` / `quota_db.py` | Suivi et base SQLite des quotas |
| `secret_file.py` | Protection des fichiers secrets (ACL Windows / DPAPI) |

### `services/mazz_control/compute/`
- `providers.py`, `jobs.py`, `catalog.py`, `service.py`, `services.py`, `serverscript.py`, `gpu_server_body.py`, `hf.py`, `logs.py`, `modal_trellis.py`, `services.yaml`.

---

## 3. Registre unifié SQLite prévu par le plan (Phase 2 — `05 §3`)

En Phase 2 du plan de construction, toutes les sources éparpillées doivent converger vers un **registre SQLite unique** (`services/mazz_control/registry/`) exposé sous `/api/registry/*` :

| Table SQLite prévue | Rôle |
| :--- | :--- |
| `providers` | Fournisseurs (API, local, GPU distant, moteur natif), sans jamais stocker de clé |
| `models` | Modèles logiques (famille, modalité, capacités) |
| `variants` | Fichiers/quantisations d'un modèle, dédupliqués par `(model_id, format, quant, file_name)` |
| `deployments` | Instances actives (locales ou distantes), PID, URL, métriques |
| `artifacts` | Fichiers produits (images, vidéos, audio, 3D, documents) avec hash SHA-256 |
| `jobs` | Tâches longues (upload, deploy, generate, train) |
| `quota_windows` | Fenêtres de quotas détaillées (minute, jour, semaine, mois) |
