"""Transactional SQLite access for the MAZZ Control registry."""
from __future__ import annotations

import hashlib
import json
import os
import sqlite3
import time
from contextlib import contextmanager
from typing import Any

from core.paths import mazz_path
from .schema import SCHEMA, SCHEMA_VERSION

DB_PATH = os.environ.get("MAZZ_REGISTRY_DB") or mazz_path("registry.db")
ACTIVE_DEPLOYMENT_STATES = ("starting", "ready", "running", "stopping")


@contextmanager
def connect(path: str | None = None):
    db_path = path or DB_PATH
    os.makedirs(os.path.dirname(os.path.abspath(db_path)), exist_ok=True)
    conn = sqlite3.connect(db_path, timeout=30.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys=ON")
    conn.execute("PRAGMA journal_mode=WAL")
    try:
        with conn:
            yield conn
    finally:
        conn.close()


def init_db(path: str | None = None) -> None:
    with connect(path) as conn:
        conn.executescript(SCHEMA)
        provider_columns = {row["name"] for row in conn.execute("PRAGMA table_info(providers)")}
        if "metadata_json" not in provider_columns:
            conn.execute("ALTER TABLE providers ADD COLUMN metadata_json TEXT NOT NULL DEFAULT '{}' ")
        conn.execute("INSERT OR REPLACE INTO registry_meta(key, value) VALUES('schema_version', ?)", (str(SCHEMA_VERSION),))


def _json(value: Any) -> str:
    return json.dumps(value or {}, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def _variant_id(repo_id: str, file_name: str, quant: str | None) -> str:
    raw = "\0".join((repo_id, file_name.casefold(), (quant or "").casefold()))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:24]


def upsert_model(repo_id: str, file_name: str, *, name: str | None = None,
                 modality: str = "text", quant: str | None = None,
                 source: str = "custom", size_bytes: int | None = None,
                 metadata: dict | None = None, path: str | None = None) -> dict:
    """Upsert a model and its unique variant; stable key is (repo, file, quant)."""
    repo_id = (repo_id or "").strip()
    file_name = os.path.basename((file_name or "").replace("\\", "/")).strip()
    if not repo_id or not file_name or file_name in (".", ".."):
        raise ValueError("repo_id et file_name sont obligatoires")
    # Repository ids are case-insensitive. Preserve the exact artifact spelling so
    # downloads resolve on Hugging Face and local filesystems. Stable identities
    # still case-fold all three key fields in their hashes and unique constraint.
    repo_id = repo_id.casefold()
    quant_value = (quant or "").strip()
    variant_id = _variant_id(repo_id, file_name, quant_value)
    model_id = hashlib.sha256(f"{repo_id}\0{file_name.casefold()}".encode("utf-8")).hexdigest()[:24]
    now = time.time()
    with connect(path) as conn:
        conn.execute("""INSERT INTO models(id,repo_id,file_name,name,modality,metadata_json,updated_at)
            VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,
            modality=excluded.modality,metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
            (model_id, repo_id, file_name, name or file_name, modality, _json(metadata), now))
        conn.execute("""INSERT INTO variants(id,model_id,repo_id,file_name,quant,source,size_bytes,metadata_json,updated_at)
            VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(repo_id,file_name,quant) DO UPDATE SET
            source=excluded.source,size_bytes=COALESCE(excluded.size_bytes,variants.size_bytes),
            metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
            (variant_id, model_id, repo_id, file_name, quant_value, source, size_bytes, _json(metadata), now))
        row = conn.execute("SELECT * FROM variants WHERE repo_id=? COLLATE NOCASE AND file_name=? COLLATE NOCASE AND quant=? COLLATE NOCASE",
                           (repo_id, file_name, quant_value)).fetchone()
        return dict(row)


def list_models(path: str | None = None) -> list[dict]:
    with connect(path) as conn:
        models = [dict(row) for row in conn.execute("SELECT * FROM models ORDER BY name COLLATE NOCASE")]
        for model in models:
            model["metadata"] = json.loads(model.pop("metadata_json"))
            variants = conn.execute("SELECT * FROM variants WHERE model_id=? ORDER BY quant", (model["id"],)).fetchall()
            model["variants"] = []
            for row in variants:
                variant = dict(row)
                variant["metadata"] = json.loads(variant.pop("metadata_json"))
                model["variants"].append(variant)
        return models


def upsert_provider(provider_id: str, kind: str, label: str, base_url: str,
                    *, credential_id: str | None = None, state: str = "unknown",
                    source: str = "manual", metadata: dict | None = None,
                    path: str | None = None) -> dict:
    """Store provider metadata only. Credential material is never accepted."""
    if not provider_id.strip() or not kind.strip() or not label.strip():
        raise ValueError("provider id, kind et label sont obligatoires")
    now = time.time()
    with connect(path) as conn:
        conn.execute("""INSERT INTO providers(id,kind,label,base_url,credential_id,state,source,metadata_json,updated_at)
            VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind,label=excluded.label,
            base_url=excluded.base_url,credential_id=excluded.credential_id,state=excluded.state,
            source=excluded.source,metadata_json=CASE WHEN ? THEN excluded.metadata_json ELSE providers.metadata_json END,
            updated_at=excluded.updated_at""",
            (provider_id, kind, label, base_url, credential_id, state, source, _json(metadata), now, metadata is not None))
        return dict(conn.execute("SELECT * FROM providers WHERE id=?", (provider_id,)).fetchone())


def list_providers(*, source: str | None = None, include_deleted: bool = False,
                   path: str | None = None) -> list[dict]:
    init_db(path)
    clauses, values = [], []
    if source:
        clauses.append("source=?")
        values.append(source)
    if not include_deleted:
        clauses.append("state!='deleted'")
    where = f" WHERE {' AND '.join(clauses)}" if clauses else ""
    with connect(path) as conn:
        rows = [dict(row) for row in conn.execute("SELECT * FROM providers" + where + " ORDER BY label COLLATE NOCASE", values)]
    for row in rows:
        row["metadata"] = json.loads(row.pop("metadata_json") or "{}")
    return rows


def delete_provider(provider_id: str, path: str | None = None) -> bool:
    """Soft-delete an inactive provider while preserving historical deployments."""
    with connect(path) as conn:
        active = conn.execute("SELECT 1 FROM deployments WHERE provider_id=? AND lower(state) IN (%s) LIMIT 1" %
                              ",".join("?" for _ in ACTIVE_DEPLOYMENT_STATES),
                              (provider_id, *ACTIVE_DEPLOYMENT_STATES)).fetchone()
        if active:
            raise ValueError("fournisseur utilisé par un déploiement actif")
        cursor = conn.execute("UPDATE providers SET state='deleted',updated_at=? WHERE id=?", (time.time(), provider_id))
        return cursor.rowcount > 0


def get_model(model_id: str, path: str | None = None) -> dict | None:
    return next((model for model in list_models(path) if model["id"] == model_id), None)


def get_variant(variant_id: str, path: str | None = None) -> dict | None:
    with connect(path) as conn:
        row = conn.execute("SELECT * FROM variants WHERE id=?", (variant_id,)).fetchone()
        return dict(row) if row else None


def record_deployment(deployment_id: str, provider_id: str, variant_id: str | None,
                      state: str, endpoint_url: str | None = None,
                      metadata: dict | None = None, path: str | None = None) -> dict:
    now = time.time()
    with connect(path) as conn:
        provider = conn.execute("SELECT state FROM providers WHERE id=?", (provider_id,)).fetchone()
        if provider is None or provider["state"] == "deleted":
            raise ValueError("fournisseur absent ou supprimé du registre")
        conn.execute("""INSERT INTO deployments(id,provider_id,variant_id,state,endpoint_url,metadata_json,updated_at)
            VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET provider_id=excluded.provider_id,
            variant_id=excluded.variant_id,state=excluded.state,endpoint_url=excluded.endpoint_url,
            metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
            (deployment_id, provider_id, variant_id, state, endpoint_url, _json(metadata), now))
        return dict(conn.execute("SELECT * FROM deployments WHERE id=?", (deployment_id,)).fetchone())


def list_deployments(path: str | None = None) -> list[dict]:
    with connect(path) as conn:
        return [dict(row) for row in conn.execute("SELECT * FROM deployments ORDER BY updated_at DESC")]


def list_artifacts(path: str | None = None) -> list[dict]:
    with connect(path) as conn:
        return [dict(row) for row in conn.execute("SELECT * FROM artifacts ORDER BY created_at DESC")]


def sync_jobs(items: list[dict], path: str | None = None) -> list[dict]:
    now = time.time()
    with connect(path) as conn:
        for item in items:
            job_id = str(item.get("id") or "")
            if not job_id:
                continue
            conn.execute("""INSERT INTO jobs(id,kind,state,metadata_json,updated_at) VALUES(?,?,?,?,?)
                ON CONFLICT(id) DO UPDATE SET kind=excluded.kind,state=excluded.state,
                metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
                (job_id, str(item.get("kind") or "compute"), str(item.get("status") or "unknown"), _json(item),
                 float(item.get("updated") or now)))
        return [dict(row) for row in conn.execute("SELECT * FROM jobs ORDER BY updated_at DESC")]


def sync_quotas(items: list[dict], path: str | None = None) -> list[dict]:
    now = time.time()
    with connect(path) as conn:
        for item in items:
            provider_id = str(item.get("id") or item.get("source_id") or item.get("name") or "")
            if not provider_id:
                continue
            conn.execute("""INSERT INTO quota_snapshots(provider_id,payload_json,updated_at) VALUES(?,?,?)
                ON CONFLICT(provider_id) DO UPDATE SET payload_json=excluded.payload_json,updated_at=excluded.updated_at""",
                (provider_id, _json(item), float(item.get("measured_at") or now)))
        rows = [dict(row) for row in conn.execute("SELECT * FROM quota_snapshots ORDER BY provider_id")]
        for row in rows:
            row["payload"] = json.loads(row.pop("payload_json"))
        return rows


def sync_legacy_sources(*, local_items: list[dict], public_items: list[dict],
                        provider_items: list[dict], public_repo_id: str,
                        path: str | None = None) -> None:
    """Idempotently import existing inventories without moving their legacy ownership.

    Local models use the explicit ``local`` repository namespace, so a same-named
    public artifact never aliases a local file.
    """
    init_db(path)
    with connect(path) as conn:
        for item in public_items:
            filename = item.get("filename") or ""
            if not filename:
                continue
            repo = str(item.get("repo_id") or public_repo_id).casefold()
            quant = item.get("quant") or ""
            model_id = hashlib.sha256(f"{repo}\0{filename.casefold()}".encode("utf-8")).hexdigest()[:24]
            now = time.time()
            metadata = {k: v for k, v in item.items() if k not in {"filename", "repo_id", "quant", "api_key"}}
            conn.execute("""INSERT INTO models(id,repo_id,file_name,name,modality,metadata_json,updated_at)
                VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,
                modality=excluded.modality,metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
                (model_id, repo, filename, item.get("name") or filename, item.get("kind") or "text", _json(metadata), now))
            conn.execute("""INSERT INTO variants(id,model_id,repo_id,file_name,quant,source,size_bytes,metadata_json,updated_at)
                VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(repo_id,file_name,quant) DO UPDATE SET
                source=excluded.source,size_bytes=excluded.size_bytes,metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
                (_variant_id(repo, filename, quant), model_id, repo, filename, quant, "public", item.get("size_bytes"), _json(metadata), now))
        for item in local_items:
            filename = item.get("filename") or ""
            if not filename:
                continue
            # Join only the exact repo/file/quant variant when that public item exists.
            repo = public_repo_id.casefold() if conn.execute(
                "SELECT 1 FROM variants WHERE repo_id=? COLLATE NOCASE AND file_name=? COLLATE NOCASE AND quant=? COLLATE NOCASE",
                (public_repo_id.casefold(), filename, item.get("quant") or "")).fetchone() else "local"
            quant = item.get("quant") or ""
            model_id = hashlib.sha256(f"{repo}\0{filename.casefold()}".encode("utf-8")).hexdigest()[:24]
            now = time.time()
            metadata = {k: v for k, v in item.items() if k not in {"filename", "quant", "path", "api_key"}}
            conn.execute("""INSERT INTO models(id,repo_id,file_name,name,modality,metadata_json,updated_at)
                VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,
                modality=excluded.modality,metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
                (model_id, repo, filename, item.get("name") or item.get("id") or filename, "text", _json(metadata), now))
            variant_metadata = {**metadata, "local_path": item.get("path")}
            conn.execute("""INSERT INTO variants(id,model_id,repo_id,file_name,quant,source,size_bytes,metadata_json,updated_at)
                VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(repo_id,file_name,quant) DO UPDATE SET
                source=CASE WHEN variants.source='public' THEN 'local+public' ELSE excluded.source END,
                size_bytes=COALESCE(excluded.size_bytes,variants.size_bytes),
                metadata_json=excluded.metadata_json,updated_at=excluded.updated_at""",
                (_variant_id(repo, filename, quant), model_id, repo, filename, quant, "local", item.get("size_bytes"), _json(variant_metadata), now))
        for item in provider_items:
            provider_id = item.get("id")
            if not provider_id:
                continue
            # Deliberately discard api_key and any legacy credential payload.
            conn.execute("""INSERT INTO providers(id,kind,label,base_url,credential_id,state,source,updated_at)
                VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind,label=excluded.label,
                base_url=excluded.base_url,state=excluded.state,source=excluded.source,updated_at=excluded.updated_at""",
                (provider_id, item.get("kind") or "unknown", item.get("label") or provider_id,
                 item.get("base_url") or "", None, "healthy" if item.get("healthy") else "unknown",
                 "backends", time.time()))
