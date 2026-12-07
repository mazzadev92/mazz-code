r"""Backend API keys at rest (spec 05 §4): DPAPI-encrypted on Windows, plain-text files migrated on load.

Run: C:\Python314\python.exe -m pytest tests -q
"""
import json
import os
import sys

import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from core import backends, secret_file  # noqa: E402
from registry import service as registry_service  # noqa: E402

SECRET = "sk-test-0123456789abcdef"
windows_only = pytest.mark.skipif(sys.platform != "win32", reason="DPAPI is a Windows API")


@pytest.fixture()
def store(tmp_path, monkeypatch):
    path = tmp_path / "backends.json"
    monkeypatch.setattr(backends, "STORE", str(path))
    monkeypatch.setattr(registry_service, "DB_PATH", str(tmp_path / "registry.db"))
    monkeypatch.setattr(backends, "CREDENTIAL_DIR", str(tmp_path / "secrets"))
    backends._backends.clear()
    yield path
    backends._backends.clear()


def test_backends_register_key_is_not_in_json_or_registry_and_reload_decrypts(store):
    # Arrange
    backends.register("modal-l40s", "modal", "https://m.modal.run", api_key=SECRET)
    # Act
    raw = store.read_text(encoding="utf-8")
    provider = registry_service.list_providers(source="backends")[0]
    secret_path = os.path.join(backends.CREDENTIAL_DIR, "modal-l40s.key")
    backends._backends.clear()
    backends.init("http://127.0.0.1:8080")
    # Assert
    assert SECRET not in raw and "api_key_dpapi" not in raw and '"api_key"' not in raw
    assert provider["credential_id"] == "provider:modal-l40s"
    stored_secret = open(secret_path, encoding="utf-8").read()
    assert (SECRET not in stored_secret) if secret_file.DPAPI else (SECRET in stored_secret)
    assert backends.get("modal-l40s")["api_key"] == SECRET


def test_registry_is_authoritative_over_legacy_backend_json(store):
    backends.register("registry-wins", "api", "https://actual.example/v1", label="SQLite")
    store.write_text(json.dumps([{"id": "registry-wins", "kind": "api", "base_url": "https://stale.example/v1", "label": "Stale"}]), encoding="utf-8")
    backends._backends.clear()

    backends.init("http://127.0.0.1:8080")

    assert backends.get("registry-wins")["base_url"] == "https://actual.example"
    assert backends.get("registry-wins")["label"] == "SQLite"


def test_reload_drops_stale_provider_and_reports_missing_secret(store):
    backends.register("stale-provider", "api", "https://stale.example/v1", api_key=SECRET)
    os.remove(os.path.join(backends.CREDENTIAL_DIR, "stale-provider.key"))
    backends._backends.clear()
    backends._backends["deleted-provider"] = {
        "id": "deleted-provider", "kind": "api", "label": "Deleted",
        "base_url": "https://deleted.example", "api_key": None, "source": "backends",
    }

    backends.init("http://127.0.0.1:8080")

    restored = backends.get("stale-provider")
    assert restored["api_key"] is None
    assert "clé absente" in restored["error"]
    assert backends.get("deleted-provider") is None


@windows_only
def test_backends_clear_key_file_is_migrated_to_dpapi_on_load(store):
    # Arrange
    store.write_text(json.dumps([{"id": "colab-a100", "kind": "colab", "base_url": "https://x.trycloudflare.com",
                                  "api_key": SECRET, "models": []}]), encoding="utf-8")
    # Act
    backends.init("http://127.0.0.1:8080")
    # Assert
    assert SECRET not in store.read_text(encoding="utf-8")
    assert backends.get("colab-a100")["api_key"] == SECRET


def test_backends_unreadable_blob_drops_key_and_reports_error(store):
    # Arrange
    store.write_text(json.dumps([{"id": "colab-a100", "kind": "colab", "base_url": "https://x.trycloudflare.com",
                                  "api_key_dpapi": "AAAA", "models": []}]), encoding="utf-8")
    # Act
    backends.init("http://127.0.0.1:8080")
    # Assert
    b = backends.get("colab-a100")
    assert b["api_key"] is None and "à ressaisir" in b["error"]


def test_shared_llama_key_is_stable_and_sent_to_local_backends(store, tmp_path):
    # Arrange
    key_file = tmp_path / "llama.key"
    first = secret_file.ensure_secret_file(str(key_file))
    # Act
    second = secret_file.ensure_secret_file(str(key_file))
    backends.init("http://127.0.0.1:8080", "http://127.0.0.1:8081", api_key=first)
    # Assert
    assert first and first == second == key_file.read_text(encoding="utf-8")
    assert backends.headers(backends.get("local"))["Authorization"] == f"Bearer {first}"
    assert backends.headers(backends.get("draft"))["Authorization"] == f"Bearer {first}"


def test_backends_without_dpapi_keeps_clear_key(store, monkeypatch):
    # Arrange
    monkeypatch.setattr(backends, "DPAPI", False)
    monkeypatch.setattr(secret_file, "DPAPI", False)
    # Act
    backends.register("kaggle-t4", "kaggle", "https://k.trycloudflare.com", api_key=SECRET)
    backends._backends.clear()
    backends.init("http://127.0.0.1:8080")
    # Assert
    assert SECRET not in store.read_text(encoding="utf-8")
    assert SECRET in open(os.path.join(backends.CREDENTIAL_DIR, "kaggle-t4.key"), encoding="utf-8").read()
    assert backends.get("kaggle-t4")["api_key"] == SECRET
