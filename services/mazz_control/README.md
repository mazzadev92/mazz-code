# services/mazz_control (MAZZ Control Plane)

## RÔLE EN UNE PHRASE
Passerelle Python FastAPI (port 7070) qui unifie les modèles locaux, les GPU distants, les API externes et les quotas.

## À QUOI ÇA SERT (analogie)
C'est le chef d'orchestre en cuisine : il reçoit les commandes de l'interface et décide quel fourneau (PC local, Kaggle, Modal ou API) prépare la réponse.

## FICHIERS CLÉS

| Fichier | Rôle |
| :--- | :--- |
| `app.py` | Serveur FastAPI principal, routes `/v1/*` et `/api/*` |
| `routes_library.py` | Gestion de la bibliothèque de modèles et des backends |
| `core/` | Logique interne (quotas SQLite, disjoncteur, secrets, llama-server) |
| `compute/` | Envoi et exécution sur GPU distants (Kaggle, Modal) |

## DÉPEND DE
- Python `.venv` (`services/mazz_control/.venv`), FastAPI, httpx, uvicorn, SQLite.

## UTILISÉ PAR
- `packages/bundle/web-app/src/mazz-control-proxy.ts` (relais `/api/mazz-control/*`)
- `apps/desktop/src/backend-controller.ts`

## SI TU VEUX MODIFIER...

| Objectif | Fichier |
| :--- | :--- |
| Changer le port 7070 | `services/mazz_control/app.py` (`MAZZ_PORT`) |
| Ajouter une route API | `services/mazz_control/routes_library.py` ou nouveau `routes_*.py` |

## NE TOUCHE PAS SANS COMPRENDRE
- `core/secret_file.py` et `control.key` : protègent l'accès local contre les sites web malveillants.

## COMMENT TESTER
```powershell
.\services\mazz_control\.venv\Scripts\python.exe -m pytest services/mazz_control/tests -q
```
