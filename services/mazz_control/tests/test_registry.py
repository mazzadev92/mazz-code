"""Unified registry preserves source identity and keeps credentials private."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import pytest

import app as gateway  # noqa: E402,F401
import routes_library  # noqa: E402
from core import backends, library, public_models, registry  # noqa: E402
from registry import service as registry_service  # noqa: E402
from test_gateway import KEY, env  # noqa: E402,F401


@pytest.fixture(autouse=True)
def isolated_registry(tmp_path, monkeypatch):
    monkeypatch.setattr(registry_service, "DB_PATH", str(tmp_path / "registry.db"))
    registry_service.init_db()


def test_registry_models_keeps_unrelated_local_file_separate(monkeypatch):
    monkeypatch.setattr(public_models, "public_repo", lambda: "mazz/fleet")
    monkeypatch.setattr(public_models, "list_public", lambda: ([{"filename": "fleet.gguf", "id": "fleet", "name": "Fleet"}], None))
    monkeypatch.setattr(library, "list_cloud", lambda: ([], None))
    monkeypatch.setattr(library, "_cloud_repo_name", lambda: None)
    monkeypatch.setattr(library, "list_local", lambda: [{"filename": "personal.gguf", "id": "personal", "path": "C:/models/personal.gguf"}])

    result = registry.models()

    assert len(result["models"]) == 2
    by_repo = {item["repo_id"]: item for item in result["models"]}
    assert by_repo["mazz/fleet"]["variants"][0]["source"] == "public"
    assert by_repo["local"]["variants"][0]["source"] == "local"


def test_registry_models_merges_only_exact_public_file(monkeypatch):
    monkeypatch.setattr(public_models, "public_repo", lambda: "mazz/fleet")
    monkeypatch.setattr(public_models, "list_public", lambda: ([{"filename": "same.gguf", "id": "same"}], None))
    monkeypatch.setattr(library, "list_cloud", lambda: ([], None))
    monkeypatch.setattr(library, "_cloud_repo_name", lambda: None)
    monkeypatch.setattr(library, "list_local", lambda: [{"filename": "same.gguf", "id": "same", "path": "C:/models/same.gguf"}])

    entries = registry.models()["models"]

    assert len(entries) == 1
    assert entries[0]["variants"][0]["source"] == "local+public"


def test_registry_snapshot_imports_public_catalog_and_preserves_filename_case(monkeypatch):
    monkeypatch.setattr(public_models, "public_repo", lambda: "mazz/fleet")
    monkeypatch.setattr(public_models, "list_public", lambda: ([{"filename": "Mazz-Technos-Draft.Q4_K_M.gguf", "id": "draft", "quant": "Q4_K_M", "name": "Draft"}], None))
    monkeypatch.setattr(library, "list_cloud", lambda: ([], None))
    monkeypatch.setattr(library, "_cloud_repo_name", lambda: None)
    monkeypatch.setattr(library, "list_local", lambda: [])
    result = registry.models()
    assert len(result["models"]) == 1
    assert result["models"][0]["file_name"] == "Mazz-Technos-Draft.Q4_K_M.gguf"
    assert result["models"][0]["variants"][0]["quant"] == "Q4_K_M"


def test_registry_provider_route_hides_api_key(env):
    client, _, _ = env
    backends._backends["remote-test"] = {"id": "remote-test", "kind": "api", "base_url": "https://example.invalid", "api_key": "secret-marker"}
    try:
        response = client.get("/api/registry/providers", headers=KEY)
    finally:
        backends._backends.pop("remote-test", None)

    assert response.status_code == 200
    assert "secret-marker" not in response.text
    provider = next(item for item in response.json()["providers"] if item["id"] == "remote-test")
    assert provider["credential_id"] is None


def test_registry_read_routes_are_public_and_hide_secrets(env):
    client, _, _ = env
    client.headers.pop("x-api-key", None)
    client.cookies.clear()
    for path in ("/api/registry/providers", "/api/registry/models"):
        response = client.get(path)
        assert response.status_code == 200
        assert "api_key" not in response.text


def test_sqlite_registry_deduplicates_by_repo_file_and_quant(tmp_path):
    db = str(tmp_path / "registry.db")
    registry_service.init_db(db)
    first = registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q4_K_M", name="Model", path=db)
    second = registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q4_K_M", name="Model mis à jour", path=db)
    other_quant = registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q8_0", path=db)

    assert first["id"] == second["id"]
    assert other_quant["id"] != first["id"]
    assert len(registry_service.list_models(db)) == 1
    assert len(registry_service.list_models(db)[0]["variants"]) == 2

    case_duplicate = registry_service.upsert_model("MAZZ/FLEET", "MODEL.gguf", quant="q4_k_m", path=db)
    assert case_duplicate["id"] == first["id"]
    assert len(registry_service.list_models(db)) == 1


def test_sqlite_registry_keeps_local_and_public_origins_distinct(tmp_path):
    db = str(tmp_path / "registry.db")
    registry_service.init_db(db)
    registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q4_K_M", source="public", path=db)
    registry_service.upsert_model("local", "model.gguf", quant="Q4_K_M", source="local", path=db)

    entries = registry_service.list_models(db)

    assert len(entries) == 2
    assert {model["repo_id"] for model in entries} == {"mazz/fleet", "local"}


def test_sqlite_registry_refuses_provider_delete_with_active_deployment(tmp_path):
    db = str(tmp_path / "registry.db")
    registry_service.init_db(db)
    registry_service.upsert_provider("cloud", "api", "Cloud", "https://example.invalid", path=db)
    with registry_service.connect(db) as conn:
        conn.execute("INSERT INTO deployments(id,provider_id,state,updated_at) VALUES(?,?,?,?)",
                     ("deploy-1", "cloud", "ready", 1.0))

    with pytest.raises(ValueError, match="déploiement actif"):
        registry_service.delete_provider("cloud", db)


def test_registry_soft_deletes_inactive_provider_and_preserves_history(tmp_path):
    db = str(tmp_path / "registry.db")
    registry_service.init_db(db)
    registry_service.upsert_provider("cloud", "api", "Cloud", "https://example.invalid", path=db)
    registry_service.record_deployment("old-run", "cloud", None, "stopped", path=db)
    assert registry_service.delete_provider("cloud", db)
    with registry_service.connect(db) as conn:
        state = conn.execute("SELECT state FROM deployments WHERE id='old-run'").fetchone()["state"]
    assert state == "stopped"
    with pytest.raises(ValueError):
        registry_service.record_deployment("new-run", "cloud", None, "starting", path=db)


def test_legacy_sync_is_idempotent_and_drops_provider_keys(tmp_path):
    db = str(tmp_path / "registry.db")
    args = {
        "local_items": [{"filename": "model.gguf", "quant": "Q4_K_M", "path": "C:/model.gguf"}],
        "public_items": [{"filename": "model.gguf", "quant": "Q4_K_M", "size_bytes": 42}],
        "provider_items": [{"id": "remote", "kind": "api", "label": "Remote", "base_url": "https://example.invalid", "api_key": "never-store"}],
        "public_repo_id": "mazz/fleet",
        "path": db,
    }
    registry_service.sync_legacy_sources(**args)
    registry_service.sync_legacy_sources(**args)

    assert len(registry_service.list_models(db)) == 1
    assert registry_service.list_models(db)[0]["variants"][0]["source"] == "local+public"
    with registry_service.connect(db) as conn:
        provider = dict(conn.execute("SELECT * FROM providers WHERE id='remote'").fetchone())
    assert "api_key" not in provider and "never-store" not in str(provider)


def test_registry_read_api_exposes_required_inventory_endpoints(env, monkeypatch):
    client, _, _ = env
    monkeypatch.setattr(routes_library.quota_service, "collect", lambda: [{"id": "local"}])
    for path in ("/api/registry/models", "/api/registry/providers", "/api/registry/deployments",
                 "/api/registry/artifacts", "/api/registry/jobs", "/api/registry/quotas"):
        response = client.get(path, headers=KEY)
        assert response.status_code == 200, (path, response.text)
        assert isinstance(response.json(), dict)


def test_registry_persists_jobs_and_quota_snapshots(tmp_path):
    db = str(tmp_path / "registry.db")
    registry_service.init_db(db)
    jobs = registry_service.sync_jobs([{"id": "job-1", "status": "running", "title": "deploy"}], db)
    quotas = registry_service.sync_quotas([{"id": "local", "status": "ok", "used": 2}], db)
    assert jobs[0]["id"] == "job-1" and jobs[0]["state"] == "running"
    assert quotas[0]["provider_id"] == "local" and quotas[0]["payload"]["used"] == 2


def test_registry_model_filters_use_variant_state_and_deployment_provider(env, monkeypatch):
    client, _, _ = env
    monkeypatch.setattr(public_models, "list_public", lambda: ([], None))
    monkeypatch.setattr(library, "list_cloud", lambda: ([], None))
    monkeypatch.setattr(library, "_cloud_repo_name", lambda: None)
    monkeypatch.setattr(library, "list_local", lambda: [{"filename": "model.gguf", "id": "model", "quant": "Q4_K_M", "path": "C:/model.gguf", "lifecycle_state": "LOCAL_AVAILABLE"}])
    variant = registry_service.upsert_model("local", "model.gguf", quant="Q4_K_M", source="local")
    registry_service.upsert_provider("cloud", "api", "Cloud", "https://example.invalid")
    registry_service.record_deployment("deployment-1", "cloud", variant["id"], "ready")

    response = client.get("/api/registry/models?modality=text&state=LOCAL_AVAILABLE&provider=cloud", headers=KEY)

    assert response.status_code == 200
    assert [item["file_name"] for item in response.json()["models"]] == ["model.gguf"]


def test_registry_provider_crud_hides_key_and_refuses_active_delete(env):
    client, _, _ = env
    payload = {"id": "registry-cloud", "kind": "api", "label": "Cloud", "base_url": "https://example.invalid/v1", "api_key": "never-return-this"}
    created = client.post("/api/registry/providers", headers=KEY, json=payload)
    assert created.status_code == 200
    assert "never-return-this" not in created.text
    assert created.json()["provider"]["has_key"] is True
    provider_row = next(row for row in registry_service.list_providers() if row["id"] == "registry-cloud")
    assert provider_row["source"] == "backends"
    backends._backends.clear()
    assert backends._load() is False
    assert backends.get("registry-cloud")["api_key"] == "never-return-this"
    listed = client.get("/api/registry/providers", headers=KEY)
    assert next(item for item in listed.json()["providers"] if item["id"] == "registry-cloud")["has_key"] is True

    os.remove(os.path.join(backends.CREDENTIAL_DIR, "registry-cloud.key"))
    backends._backends.clear()
    backends._load()
    listed = client.get("/api/registry/providers", headers=KEY)
    provider = next(item for item in listed.json()["providers"] if item["id"] == "registry-cloud")
    assert provider["has_key"] is False
    assert "never-return-this" not in listed.text

    with registry_service.connect() as conn:
        conn.execute("INSERT INTO deployments(id,provider_id,state,updated_at) VALUES(?,?,?,?)",
                     ("active-cloud", "registry-cloud", "ready", 1.0))
    refused = client.delete("/api/registry/providers/registry-cloud", headers=KEY)
    assert refused.status_code == 409
    assert backends.get("registry-cloud") is not None


def test_registry_download_resolves_known_variant_and_rejects_bad_names(env, monkeypatch):
    client, _, _ = env
    variant = registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q4_K_M", path=str(registry_service.DB_PATH))
    requested = []
    monkeypatch.setattr(routes_library._downloads, "start", lambda filename, repo=None, token=None: requested.append((filename, repo)) or {"id": "download-1", "filename": filename, "status": "queued"})

    known = client.post(f"/api/registry/variants/{variant['id']}/download", headers=KEY, json={})
    bad = client.post("/api/registry/variants/../../secret/download", headers=KEY, json={"file_name": "../../secret.gguf"})

    assert known.status_code == 202
    assert requested and requested[0][0] == "model.gguf"
    assert bad.status_code in (400, 404)


def test_registry_local_deployment_stop_persists_stopped_state(env, monkeypatch):
    client, _, _ = env
    registry_service.upsert_provider("local", "local", "Local", "http://127.0.0.1:8080")
    registry_service.record_deployment("local:variant-1", "local", None, "ready", "http://127.0.0.1:8080")
    stopped = []

    async def stop_runtime():
        stopped.append(True)
        return True

    monkeypatch.setattr(routes_library.local_runtime, "stop", stop_runtime)
    response = client.post("/api/registry/deployments/local:variant-1/stop", headers=KEY, json={})

    assert response.status_code == 200 and response.json()["success"] is True
    assert stopped
    with registry_service.connect() as conn:
        row = conn.execute("SELECT state FROM deployments WHERE id='local:variant-1'").fetchone()
    assert row["state"] == "stopped"


def test_registry_remote_deploy_creates_job_and_starting_deployment(env, monkeypatch):
    client, _, _ = env
    variant = registry_service.upsert_model("mazz/fleet", "model.gguf", quant="Q4_K_M", path=str(registry_service.DB_PATH))

    class FakeJob:
        id = "job-test"
        def to_dict(self):
            return {"id": self.id, "status": "queued"}

    class FakeCompute:
        def provider(self, provider_id):
            class Provider:
                id = provider_id
                label = "Colab"
            return Provider()

        def send(self, source, target, options):
            assert source == {"type": "hf", "repo": "mazz/fleet", "file": "model.gguf"}
            assert target == "colab"
            return FakeJob()

    monkeypatch.setattr(routes_library.compute_routes, "service", lambda: FakeCompute())
    response = client.post("/api/registry/variants/ignored/deploy", headers=KEY,
                           json={"variant_id": variant["id"], "provider_id": "colab", "options": {"gpu": "t4"}})

    assert response.status_code == 202
    assert response.json()["deployment_id"] == "job:job-test"
    with registry_service.connect() as conn:
        deployment = conn.execute("SELECT state,variant_id FROM deployments WHERE id='job:job-test'").fetchone()
    assert deployment["state"] == "starting" and deployment["variant_id"] == variant["id"]


def test_registry_remote_deploy_uses_local_upload_source_for_local_variant(env, monkeypatch):
    client, _, _ = env
    variant = registry_service.upsert_model("local", "local.gguf", quant="Q4_K_M", source="local", path=str(registry_service.DB_PATH))

    class FakeJob:
        id = "local-upload-job"
        def to_dict(self):
            return {"id": self.id, "status": "queued"}

    class FakeProvider:
        id = "colab"
        label = "Colab"

    class FakeCompute:
        def send(self, source, target, options):
            assert source == {"type": "local", "filename": "local.gguf"}
            return FakeJob()
        def provider(self, provider_id):
            return FakeProvider()

    monkeypatch.setattr(routes_library.compute_routes, "service", lambda: FakeCompute())
    response = client.post("/api/registry/variants/ignored/deploy", headers=KEY,
                           json={"variant_id": variant["id"], "provider_id": "colab"})
    assert response.status_code == 202


def test_registry_remote_stop_resolves_provider_deployment_id(env, monkeypatch):
    client, _, _ = env
    registry_service.upsert_provider("colab", "compute", "Colab", "")
    registry_service.record_deployment("job:job-test", "colab", None, "ready", metadata={"job_id": "job-test"})
    stopped_ids = []

    class FakeJob:
        result = {"deployment_id": "remote-real-id"}

    class FakeProvider:
        default_backend = ""
        def stop(self, deployment_id):
            stopped_ids.append(deployment_id)
            return {"success": True}

    class FakeCompute:
        def provider(self, provider_id):
            return FakeProvider()
        class Jobs:
            def get(self, job_id):
                return FakeJob()
        jobs = Jobs()

    monkeypatch.setattr(routes_library.compute_routes, "service", lambda: FakeCompute())
    response = client.post("/api/registry/deployments/job:job-test/stop", headers=KEY,
                           json={"target": "colab", "deployment_id": "job:job-test"})
    assert response.status_code == 200 and stopped_ids == ["remote-real-id"]


def test_control_key_loader_delegates_to_secret_file(monkeypatch):
    calls = []
    monkeypatch.setattr(gateway, "ensure_secret_file", lambda path: calls.append(path) or "opaque-test-key")
    assert gateway.load_control_key() == "opaque-test-key"
    assert calls == [gateway.KEY_FILE]
