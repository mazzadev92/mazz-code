"""HTTP routes for the public MAZZ fleet: anonymous catalogue, key-protected tokenless download.

Run: C:\\Python314\\python.exe -m pytest tests -q
"""
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import app as gateway  # noqa: E402,F401  (imported first: routes_library imports app)
import routes_library  # noqa: E402
from core import downloads, public_models  # noqa: E402
from test_gateway import KEY, env  # noqa: F401  (pytest fixture)


@pytest.fixture()
def manager(monkeypatch):
    fresh = downloads.DownloadManager()
    monkeypatch.setattr(routes_library, "_downloads", fresh)
    public_models.reset_cache()
    yield fresh
    public_models.reset_cache()


def test_publicModelsRoute_returnsCatalogAndLocalState(env, manager, monkeypatch):
    # Arrange
    client, _, _ = env
    monkeypatch.setattr(public_models, "list_public", lambda repo=None, token=None: ([{
        "filename": "Mazz-Technos-Base-4B.Q4_K_M.gguf", "repo_path": "Mazz-Technos-Base-4B.Q4_K_M.gguf",
        "name": "Base 4B", "description": "polyvalent", "params": "4B", "quant": "Q4_K_M", "kind": "text",
        "tier": 1, "license": "Apache-2.0", "size_bytes": 1024, "download_url": "https://example.invalid/x.gguf",
    }], None))
    # Act
    reply = client.get("/api/models/public")
    # Assert
    model = reply.json()["models"][0]
    assert reply.status_code == 200 and model["name"] == "Base 4B" and model["downloaded"] is False
    assert "fits_local" in model and reply.json()["license"] == "Apache-2.0"


def test_downloadRoute_requiresTheControlKeyAndRejectsUnsafeNames(env, manager):
    # Arrange
    client, _, _ = env
    # Act
    anonymous = client.post("/api/models/download", json={"filename": "Mazz-Technos-Base-4B.Q4_K_M.gguf"})
    unsafe = client.post("/api/models/download", json={"filename": "../../secret.gguf"}, headers=KEY)
    # Assert
    assert anonymous.status_code == 401 and unsafe.status_code == 400
    assert "invalide" in unsafe.json()["error"].lower()


def test_downloadsRoute_listsJobsAndCancelUnknownReturns404(env, manager):
    # Arrange
    client, _, _ = env
    # Act
    listed = client.get("/api/models/downloads")
    missing = client.delete("/api/models/downloads/inconnu", headers=KEY)
    # Assert
    assert listed.status_code == 200 and listed.json() == {"downloads": []}
    assert missing.status_code == 404


def test_publicModelsRoute_supportsCustomHuggingFaceRepo(env, manager, monkeypatch):
    # Arrange
    client, _, _ = env
    monkeypatch.setattr(public_models, "list_public", lambda repo=None, token=None: ([{
        "filename": "Custom-Model-7B.Q4_K_M.gguf", "repo_path": "Custom-Model-7B.Q4_K_M.gguf",
        "name": "Custom Model", "description": "test", "params": "7B", "quant": "Q4_K_M", "kind": "text",
        "tier": 1, "license": "Open / Hugging Face", "size_bytes": 2048, "download_url": "https://example.invalid/custom.gguf",
    }], None))
    # Act
    reply = client.get("/api/models/public?repo=community/custom-repo")
    # Assert
    assert reply.status_code == 200
    assert reply.json()["repo"] == "community/custom-repo"
    assert reply.json()["models"][0]["filename"] == "Custom-Model-7B.Q4_K_M.gguf"
    assert reply.json()["personal"] is False


def test_personalRepo_requiresTheSavedHuggingFaceToken(env, manager, monkeypatch):
    # Arrange
    client, _, _ = env
    monkeypatch.setattr(routes_library, "get_hf_token", lambda: None)
    # Act
    reply = client.get("/api/models/public?repo=someone/private-models&personal=1")
    # Assert
    assert reply.status_code == 400
    assert "jeton Hugging Face" in reply.json()["error"]


def test_personalRepo_usesTheTokenOnlyForThatRepo(env, manager, monkeypatch):
    # Arrange
    client, _, _ = env
    seen = {}
    monkeypatch.setattr(routes_library, "get_hf_token", lambda: "hf_testtoken1234567890abcd")

    def fake_list(repo=None, token=None):
        seen["repo"] = repo
        seen["token"] = token
        return ([{
            "filename": "My-Model-4B.Q4_K_M.gguf", "repo_path": "My-Model-4B.Q4_K_M.gguf",
            "name": "My Model", "description": "perso", "params": "4B", "quant": "Q4_K_M", "kind": "text",
            "tier": 1, "license": "Apache-2.0", "size_bytes": 2048, "download_url": "https://example.invalid/my.gguf",
        }], None)

    monkeypatch.setattr(public_models, "list_public", fake_list)
    # Act
    reply = client.get("/api/models/public?repo=someone/private-models&personal=1")
    # Assert
    assert reply.status_code == 200 and reply.json()["personal"] is True
    assert seen == {"repo": "someone/private-models", "token": "hf_testtoken1234567890abcd"}


def test_personalDownload_passesTheTokenToTheDownloader(env, manager, monkeypatch):
    # Arrange
    client, _, _ = env
    seen = {}
    monkeypatch.setattr(routes_library, "get_hf_token", lambda: "hf_testtoken1234567890abcd")
    monkeypatch.setattr(routes_library._downloads, "start", lambda filename, repo=None, token=None: seen.update(
        filename=filename, repo=repo, token=token) or {"id": "x", "filename": filename, "status": "queued"})
    # Act
    reply = client.post("/api/models/download", headers=KEY, json={
        "filename": "My-Model-4B.Q4_K_M.gguf", "repo": "someone/private-models", "personal": True,
    })
    # Assert
    assert reply.status_code == 202
    assert seen == {"filename": "My-Model-4B.Q4_K_M.gguf", "repo": "someone/private-models",
                    "token": "hf_testtoken1234567890abcd"}
