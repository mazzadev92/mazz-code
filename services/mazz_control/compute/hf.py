# ======================================================================
# FICHIER : services/mazz_control/compute/hf.py
# RÔLE : Intégration Hugging Face — téléchargement et chargement de modèles.
# EN CLAIR : C'est l'intégration Hugging Face. Elle gère le téléchargement et le chargement des modèles depuis le Hub Hugging# Face, avec mise en cache et authentification.
# ENTRÉES : Noms de modèles Hugging Face, jetons d'authentification.
# SORTIES : Fonctions de téléchargement, de chargement et de mise en cache.
# DÉPEND DE : huggingface_hub, transformers, core/secret_file.py
# UTILISÉ PAR : catalog.py, gpu_server_body.py, providers.py
# SI TU MODIFIES : Ne jamais écrire de jeton HF dans les logs ou les réponses.
# NE TOUCHE PAS : Le jeton HF est résolu via secret_file.py, jamais en dur.
# COMMENT TESTER : pytest services/mazz_control/tests -q
# PLAN : Phase 2 (Control Plane)
# ======================================================================
"""Hugging Face side of a model transfer: list files, check a file exists, upload a local GGUF with progress."""
from __future__ import annotations

import io
import os
from typing import Callable, Optional

from core.hf_sync import default_repo, ensure_repo, get_hf_token


def _api(token: Optional[str] = None):
    from huggingface_hub import HfApi
    return HfApi(token=token or get_hf_token())


def list_files(repo: Optional[str] = None, suffixes: tuple[str, ...] = (".gguf",)) -> list[dict]:
    """Files of `repo` ending in one of `suffixes`, with sizes. Raises on an unknown or inaccessible repo."""
    repo = repo or default_repo()
    out = []
    for entry in _api().list_repo_tree(repo_id=repo, recursive=True, repo_type="model"):
        path = getattr(entry, "path", "")
        if path.lower().endswith(suffixes):
            out.append({"file": path, "size_bytes": getattr(entry, "size", None) or 0})
    return sorted(out, key=lambda f: f["file"])


def ensure_announce_repo(repo: Optional[str] = None) -> str:
    """Creates the private transport repo that receives `_backends/*.json` before a deployment.

    A fresh account has no `mazz-cloud` repo yet: without this call the remote GPU uploads its
    announcement into a missing repo (404) and the job waits until the timeout.
    """
    repo = repo or default_repo()
    ensure_repo(_api(), repo)
    return repo


def file_size(repo: str, file: str) -> Optional[int]:
    """Size in bytes of `file` in `repo`, or None when it does not exist."""
    try:
        infos = _api().get_paths_info(repo_id=repo, paths=[file], repo_type="model")
    except Exception:
        return None
    return getattr(infos[0], "size", None) if infos else None


class _ProgressFile(io.BufferedReader):
    """Binary file that reports how much has been read: huggingface_hub (isinstance BufferedIOBase) hashes it, then uploads it."""

    def __init__(self, path: str, callback: Callable[[float], None]):
        super().__init__(io.FileIO(path, "rb"))
        self._size = os.path.getsize(path)
        self._read = 0
        self._callback = callback

    def read(self, n: Optional[int] = -1) -> bytes:
        data = super().read(n)
        self._read += len(data)
        # Two passes over the file (hash, then upload): halve so the bar never reaches 100 % early.
        self._callback(min(0.99, self._read / (2 * self._size or 1)))
        return data

    def __len__(self) -> int:
        return self._size


def upload(path: str, remote_name: str, repo: Optional[str] = None, callback: Callable[[float], None] = lambda _p: None) -> dict:
    """Uploads a local file to `repo` (skipped when a file of the same size is already there)."""
    repo = repo or default_repo()
    size = os.path.getsize(path)
    if file_size(repo, remote_name) == size:
        callback(1.0)
        return {"status": "skipped", "repo": repo, "file": remote_name, "size_bytes": size}
    ensure_repo(_api(), repo)
    handle = _ProgressFile(path, callback)
    try:
        _api().upload_file(path_or_fileobj=handle, path_in_repo=remote_name, repo_id=repo, repo_type="model",
                           commit_message=f"MAZZ: {remote_name}")
    finally:
        handle.close()
    callback(1.0)
    return {"status": "uploaded", "repo": repo, "file": remote_name, "size_bytes": size}


def withdraw(backend_id: str, repo: Optional[str] = None) -> bool:
    """Deletes the `_backends/<id>.json` announcement (a stale one would make a new deployment look ready at once)."""
    try:
        _api().delete_file(path_in_repo=f"_backends/{backend_id}.json", repo_id=repo or default_repo(), repo_type="model",
                           commit_message=f"MAZZ: retire {backend_id}")
        return True
    except Exception:  # noqa: BLE001 - nothing announced (404) or HF unreachable: nothing to withdraw
        return False
