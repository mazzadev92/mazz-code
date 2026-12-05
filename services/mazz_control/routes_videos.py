# ======================================================================
# FICHIER : services/mazz_control/routes_videos.py
# RÔLE : Routes API de vidéos — endpoints pour la génération et le traitement de vidéos.
# EN CLAIR : C'est le registre des routes API de vidéos. Il définit les endpoints pour la génération de vidéos, le traitement et# la gestion des ressources vidéo.
# ENTRÉES : Requêtes de génération de vidéo, paramètres de modèle, données vidéo.
# SORTIES : Router FastAPI pour les endpoints de vidéos.
# DÉPEND DE : fastapi, compute/gpu_server_body.py, core/backends.py
# UTILISÉ PAR : app.py, clients Web de vidéos
# SI TU MODIFIES : Les vidéos générées ne doivent pas contenir de données sensibles.
# NE TOUCHE PAS : Le traitement vidéo est limité en mémoire et en temps.
# COMMENT TESTER : pytest services/mazz_control/tests -q
# PLAN : Phase 2 (Control Plane)
# ======================================================================
"""POST /v1/videos/generations: relays the request to a remote video backend (engine diffusers_video, Wan 2.1 on Kaggle/Colab).
Auth is the gateway's /v1 guard; the backend's own key is added in routes_images.relay and never returned."""
from fastapi import APIRouter, Request

from routes_images import relay

router = APIRouter()
TIMEOUT_S = 900.0  # generation takes minutes


@router.post("/v1/videos/generations")
async def videos_generations(request: Request):
    return await relay(request, "/v1/videos/generations", "video", TIMEOUT_S, "Aucun modele de video en ligne : envoyez-en un depuis Calcul GPU.", "de video")
