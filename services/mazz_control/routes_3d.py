# ======================================================================
# FICHIER : services/mazz_control/routes_3d.py
# RÔLE : Routes API 3D — endpoints pour le rendu et la génération 3D.
# EN CLAIR : C'est le registre des routes API 3D. Il définit les endpoints pour le rendu 3D, la génération de scènes et la# gestion des ressources 3D.
# ENTRÉES : Requêtes HTTP 3D, paramètres de scène, données de rendu.
# SORTIES : Router FastAPI pour les endpoints 3D.
# DÉPEND DE : fastapi, compute/gpu_server_body.py, core/backends.py
# UTILISÉ PAR : app.py, clients Web 3D
# SI TU MODIFIES : Les routes 3D doivent valider toutes les entrées avant exécution.
# NE TOUCHE PAS : Aucune donnée de scène ne doit être exposée sans authentification.
# COMMENT TESTER : pytest services/mazz_control/tests -q
# PLAN : Phase 2 (Control Plane)
# ======================================================================
"""POST /v1/3d/generations: relays the request to a remote 3D backend (engine triposr on Kaggle/Colab).
Auth is the gateway's /v1 guard; the backend's own key is added in routes_images.relay and never returned."""
from fastapi import APIRouter, Request

from routes_images import relay

router = APIRouter()
TIMEOUT_S = 300.0  # generation takes minutes


@router.post("/v1/3d/generations")
async def threed_generations(request: Request):
    return await relay(request, "/v1/3d/generations", "3d", TIMEOUT_S, "Aucun modele 3D en ligne : envoyez-en un depuis Calcul GPU.", "3D")
