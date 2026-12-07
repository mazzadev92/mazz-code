"""Unified, read-only view over MAZZ model and inference-provider sources.

Legacy modules remain the owners of their data for backwards compatibility. This
module gives new clients one stable representation and never serializes provider
credentials.
"""
from __future__ import annotations

from . import backends, library, public_models
from registry import service as store


def _snapshot() -> None:
    """Refresh the persistent registry from the current legacy source adapters."""
    local_items = library.list_local()
    public_items, _ = public_models.list_public()
    private_items, _ = library.list_cloud()
    private_repo = library._cloud_repo_name()
    if private_repo:
        public_items = [*public_items, *({**item, "repo_id": private_repo} for item in private_items)]
    # This module is read-only and public; values with credentials are removed again
    # by sync_legacy_sources before reaching SQLite.
    store.sync_legacy_sources(local_items=local_items, public_items=public_items,
                              provider_items=backends.all_backends(),
                              public_repo_id=public_models.public_repo())


def providers() -> list[dict]:
    """Return configured inference providers without credentials."""
    _snapshot()
    backend_status = {item["id"]: backends.public(item) for item in backends.all_backends()}
    with store.connect() as conn:
        providers = [dict(row) for row in conn.execute(
            "SELECT id,kind,label,base_url,credential_id,state,source,updated_at FROM providers WHERE state!='deleted' ORDER BY label COLLATE NOCASE")]
    for provider in providers:
        # A DB credential reference alone does not prove that the local secret is
        # readable. Report usable key presence from the loaded provider, never the key.
        provider["has_key"] = bool(backend_status.get(provider["id"], {}).get("has_key"))
    return providers


def models() -> dict:
    """Merge installed and public catalog entries while keeping distinct origins.

    A local file and its public catalog entry are represented as variants of one
    model only when both repository id and file name match. Local-only models
    remain visible and are never guessed to belong to the public fleet.
    """
    _snapshot()
    cloud_items, cloud_error = public_models.list_public()
    private_items, private_error = library.list_cloud()
    if cloud_error is None:
        cloud_error = private_error
    by_file = {item.get("filename", "").casefold(): item for item in cloud_items}
    entries = store.list_models()
    with store.connect() as conn:
        active = conn.execute("SELECT variant_id,provider_id FROM deployments WHERE lower(state) IN ('starting','ready','running','stopping') AND variant_id IS NOT NULL").fetchall()
    providers_by_variant: dict[str, list[str]] = {}
    for row in active:
        providers_by_variant.setdefault(row["variant_id"], []).append(row["provider_id"])
    for model in entries:
        public = by_file.get(model["file_name"].casefold()) if model["repo_id"] == public_models.public_repo() else None
        if public:
            model["kind"] = public.get("kind") or "text"
            model["name"] = public.get("name") or model["name"]
            for variant in model["variants"]:
                variant["metadata"].update({k: public[k] for k in ("license", "download_url", "repo_path") if k in public})
        else:
            model["kind"] = "text"
        for variant in model["variants"]:
            variant["provider_ids"] = providers_by_variant.get(variant["id"], [])
    return {"models": entries, "cloud_error": cloud_error}
