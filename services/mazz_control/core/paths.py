# ======================================================================
# FICHIER : services/mazz_control/core/paths.py
# RÔLE : Résolution des chemins — chemins canoniques pour les données de MAZZ Control.
# EN CLAIR : C'est le résolveur de chemins. Il définit les chemins canoniques pour toutes les données de MAZZ Control (modèles,# cache, logs, configuration).
# ENTRÉES : Identificateurs de ressource, environnements.
# SORTIES : Fonctions de résolution de chemin, constantes de répertoire.
# DÉPEND DE : aucune (module autonome)
# UTILISÉ PAR : tous les modules de mazz_control
# SI TU MODIFIES : Les chemins doivent être résolus de manière cohérente sur toutes les plateformes.
# NE TOUCHE PAS : Aucun chemin codé en dur ne doit contenir de secrets.
# COMMENT TESTER : pnpm run typecheck (via Python)
# PLAN : Phase 2 (Control Plane)
# ======================================================================
"""Racine unique des donnees utilisateur MAZZ (mode portable : MAZZ_HOME).

Aucun effet de bord : pas de mkdir ici, les ecrivains creent leurs dossiers.
"""
import os


def mazz_home() -> str:
    """MAZZ_HOME (absolu, ~ developpe) s'il est defini et non vide, sinon ~/.mazz."""
    env = os.environ.get("MAZZ_HOME", "").strip()
    if env:
        return os.path.abspath(os.path.expanduser(env))
    return os.path.expanduser(os.path.join("~", ".mazz"))


def mazz_path(*parts: str) -> str:
    return os.path.join(mazz_home(), *parts)
