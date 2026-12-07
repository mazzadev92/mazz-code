# ======================================================================
# FICHIER : services/mazz_control/routes_library.py
# RÔLE : Routes API de bibliothèque — endpoints pour la gestion des modèles et des ressources.
# EN CLAIR : C'est le registre des routes API de bibliothèque. Il définit les endpoints pour parcourir, rechercher et gérer les# modèles et ressources de la bibliothèque.
# ENTRÉES : Requêtes de bibliothèque, filtres de recherche, paramètres de pagination.
# SORTIES : Router FastAPI pour les endpoints de bibliothèque.
# DÉPEND DE : fastapi, core/library.py, core/public_models.py
# UTILISÉ PAR : app.py, clients Web de bibliothèque
# SI TU MODIFIES : La bibliothèque doit être accessible en lecture seule pour les clients non authentifiés.
# NE TOUCHE PAS : Les métadonnées de bibliothèque ne doivent pas contenir de secrets.
# COMMENT TESTER : pytest services/mazz_control/tests -q
# PLAN : Phase 2 (Control Plane)
# ======================================================================
"""Library, model, backend and session routes of the dashboard/Studio API.
Gateway state (HTTP client, local slot) is read from the app module at call time so tests can patch it there."""
import os
import time
import uuid

from fastapi import APIRouter, BackgroundTasks, File, Request, UploadFile
from fastapi.responses import JSONResponse

import app as _app
from core import backends, downloads as downloader, library, local_runtime, public_models, registry
from core.hf_sync import get_hf_token, upload_model_to_hf
from core.quota_db import get_active_session, get_quota_status, register_session_start, register_session_stop
from core import quotas as quota_service
from compute import routes as compute_routes
from registry import service as registry_service

router = APIRouter()
_downloads = downloader.DownloadManager()


@router.get("/api/registry/providers")
def api_registry_providers():
    """Unified provider inventory; backend.public deliberately strips secrets."""
    return {"providers": registry.providers()}


@router.post("/api/registry/providers")
def api_registry_provider_add(payload: dict):
    try:
        provider_id = payload.get("id", "")
        configured = backends.register(
            provider_id, payload.get("kind", ""), payload.get("base_url", ""),
            api_key=payload.get("api_key"), label=payload.get("label"),
            ttl_minutes=payload.get("ttl_minutes"), models=payload.get("models"),
            passive=bool(payload.get("passive")),
        )
    except ValueError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    return {"success": True, "provider": configured}


@router.patch("/api/registry/providers/{provider_id}")
def api_registry_provider_patch(provider_id: str, payload: dict):
    existing = backends.get(provider_id)
    if not existing:
        return JSONResponse({"error": "Fournisseur introuvable"}, status_code=404)
    try:
        configured = backends.register(
            provider_id, payload.get("kind", existing.get("kind")), payload.get("base_url", existing.get("base_url")),
            api_key=payload.get("api_key", existing.get("api_key")), label=payload.get("label", existing.get("label")),
            ttl_minutes=payload.get("ttl_minutes"), models=payload.get("models", existing.get("models")),
            passive=bool(payload.get("passive", existing.get("passive", False))),
        )
    except ValueError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    return {"success": True, "provider": configured}


@router.delete("/api/registry/providers/{provider_id}")
def api_registry_provider_delete(provider_id: str):
    from registry import service as registry_service
    try:
        if not registry_service.delete_provider(provider_id):
            return {"success": False}
    except ValueError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=409)
    if not backends.remove(provider_id):
        current = backends.get(provider_id)
        if current:
            registry_service.upsert_provider(provider_id, current.get("kind") or "unknown",
                                             current.get("label") or provider_id, current.get("base_url") or "",
                                             credential_id=f"backend:{provider_id}" if current.get("api_key") else None,
                                             source="backends")
        return {"success": False}
    return {"success": True}


@router.post("/api/registry/providers/{provider_id}/test")
async def api_registry_provider_test(provider_id: str, request: Request):
    backend = backends.get(provider_id)
    if not backend:
        return JSONResponse({"success": False, "error": "Fournisseur introuvable"}, status_code=404)
    result = await backends.probe(_app.http(request), backend, force=True)
    return {"success": bool(result.get("healthy")), "provider": backends.public(result)}


@router.get("/api/registry/models")
def api_registry_models(modality: str | None = None, state: str | None = None, provider: str | None = None):
    """Unified model inventory while retaining source-specific variants."""
    result = registry.models()
    items = result["models"]
    if modality:
        items = [item for item in items if item.get("modality") == modality or item.get("kind") == modality]
    if state:
        items = [item for item in items if state in {variant.get("metadata", {}).get("lifecycle_state") for variant in item["variants"]}]
    if provider:
        items = [item for item in items if any(provider in variant.get("provider_ids", []) for variant in item["variants"])]
    result["models"] = items
    return result


@router.get("/api/registry/models/{model_id}")
def api_registry_model(model_id: str):
    item = next((entry for entry in registry.models()["models"] if entry["id"] == model_id), None)
    if item is None:
        return JSONResponse({"error": "Modèle introuvable"}, status_code=404)
    return item


@router.post("/api/registry/models")
def api_registry_model_add(payload: dict):
    try:
        variant = registry_service.upsert_model(
            payload.get("repo_id", "custom"), payload.get("file_name", ""),
            name=payload.get("name"), modality=payload.get("modality", "text"),
            quant=payload.get("quant"), source="custom", size_bytes=payload.get("size_bytes"),
            metadata=payload.get("metadata"),
        )
    except ValueError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    return {"success": True, "variant": variant}


@router.post("/api/registry/variants/{variant_id}/download")
def api_registry_variant_download(variant_id: str, payload: dict):
    stored = registry_service.get_variant(variant_id)
    model = payload.get("file_name") or (stored or {}).get("file_name", "")
    repo = payload.get("repo_id") or (stored or {}).get("repo_id") or public_models.public_repo()
    personal = bool(payload.get("personal"))
    token = get_hf_token() if personal and repo != public_models.public_repo() else None
    if personal and repo != public_models.public_repo() and not token:
        return JSONResponse({"success": False, "error": "Ajoutez d'abord votre jeton Hugging Face."}, status_code=400)
    if not model or os.path.basename(model.replace("\\", "/")) != model:
        return JSONResponse({"success": False, "error": "Nom de fichier invalide"}, status_code=400)
    try:
        item = _downloads.start(model, repo=repo, token=token)
    except downloader.DownloadError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    return JSONResponse({"success": True, "download": item}, status_code=202)


@router.post("/api/registry/variants/{variant_id}/deploy")
async def api_registry_variant_deploy(request: Request, payload: dict):
    variant_id = payload.get("variant_id", "")
    if not variant_id:
        variant_id = __import__("registry.service", fromlist=["_variant_id"])._variant_id(
            payload.get("repo_id", "local"), payload.get("file_name", ""), payload.get("quant"))
    variant = registry_service.get_variant(variant_id)
    if variant is None:
        return JSONResponse({"success": False, "error": "Variante introuvable"}, status_code=404)
    if payload.get("provider_id") in (None, "local"):
        result = await api_run(request, {"target": "local", "model": payload.get("model") or variant["file_name"]})
        if isinstance(result, dict) and result.get("success"):
            registry_service.record_deployment(f"local:{variant_id}", "local", variant_id, "ready",
                                               local_runtime.base_url(), {"model": result.get("model")})
        return result
    try:
        source = ({"type": "local", "filename": variant["file_name"]}
                  if variant["repo_id"] == "local" or variant["source"] == "local"
                  else {"type": "hf", "repo": variant["repo_id"], "file": variant["file_name"]})
        job = compute_routes.service().send(
            source,
            str(payload.get("provider_id")), dict(payload.get("options") or {}),
        )
    except Exception as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    deployment_id = f"job:{job.id}"
    provider = compute_routes.service().provider(str(payload["provider_id"]))
    registry_service.upsert_provider(provider.id, "compute", provider.label, "",
                                     source="compute")
    registry_service.record_deployment(deployment_id, str(payload["provider_id"]), variant_id, "starting",
                                       None, {"job_id": job.id})
    return JSONResponse({"success": True, "deployment_id": deployment_id, "job": job.to_dict()}, status_code=202)


@router.post("/api/registry/deployments/{deployment_id}/stop")
async def api_registry_deployment_stop(deployment_id: str, payload: dict):
    target = payload.get("target")
    if target:
        provider = compute_routes.service().provider(target)
        provider_deployment_id = str(payload.get("deployment_id", deployment_id))
        if deployment_id.startswith("job:"):
            with registry_service.connect() as conn:
                row = conn.execute("SELECT metadata_json FROM deployments WHERE id=?", (deployment_id,)).fetchone()
            metadata = __import__("json").loads(row["metadata_json"] or "{}") if row else {}
            job = compute_routes.service().jobs.get(str(metadata.get("job_id") or ""))
            provider_deployment_id = str((job.result or {}).get("deployment_id") or (job.result or {}).get("id") or "") if job else ""
        if not provider_deployment_id:
            return JSONResponse({"success": False, "error": "Le fournisseur n’a pas encore retourné l’identifiant du déploiement."}, status_code=409)
        result = await __import__("asyncio").to_thread(provider.stop, provider_deployment_id)
        if provider.default_backend:
            await __import__("asyncio").to_thread(compute_routes.service().forget, provider.default_backend)
    elif deployment_id.startswith("local:"):
        result = {"success": await local_runtime.stop()}
    else:
        return JSONResponse({"success": False, "error": "Déploiement inconnu"}, status_code=404)
    if result.get("success"):
        with registry_service.connect() as conn:
            conn.execute("UPDATE deployments SET state='stopped',updated_at=? WHERE id=?", (time.time(), deployment_id))
    return result


@router.get("/api/registry/deployments")
async def api_registry_deployments(request: Request):
    client = _app.http(request)
    await backends.scan_local_servers(client)
    # Reflect the current observed backend state in SQLite; no deployment is
    # inferred from merely configured, unhealthy providers.
    items = []
    for backend in backends.all_backends():
        provider_id = backend["id"]
        registry_service = __import__("registry.service", fromlist=["record_deployment"])
        registry_service.upsert_provider(provider_id, backend.get("kind") or "unknown",
                                         backend.get("label") or provider_id, backend.get("base_url") or "",
                                         state="healthy" if backend.get("healthy") else "unknown", source="backends")
        deployment_id = f"backend:{provider_id}"
        state = "ready" if backend.get("healthy") else "failed"
        registry_service.record_deployment(deployment_id, provider_id, None, state,
                                           backend.get("base_url"), {"models": backend.get("models", [])})
        if backend.get("healthy"):
            items.append({"id": deployment_id, "provider_id": provider_id, "state": "ready",
                          "endpoint_url": backend.get("base_url"), "models": backend.get("models", [])})
    # Reconcile asynchronous compute jobs with their canonical deployment row.
    jobs = {job.get("id"): job for job in compute_routes.service().jobs.list()}
    with registry_service.connect() as conn:
        live_backend_ids = {item["id"] for item in backends.all_backends()}
        stale = conn.execute("SELECT id FROM deployments WHERE id LIKE 'backend:%'").fetchall()
        for row in stale:
            if row["id"].split(":", 1)[1] not in live_backend_ids:
                conn.execute("UPDATE deployments SET state='stopped',updated_at=? WHERE id=?", (time.time(), row["id"]))
        rows = conn.execute("SELECT id,metadata_json FROM deployments WHERE id LIKE 'job:%'").fetchall()
        for row in rows:
            try:
                metadata = __import__("json").loads(row["metadata_json"] or "{}")
            except ValueError:
                metadata = {}
            job = jobs.get(metadata.get("job_id"))
            if not job:
                continue
            state = {"done": "ready", "failed": "failed", "cancelled": "stopped"}.get(job.get("status"))
            if state:
                conn.execute("UPDATE deployments SET state=?,updated_at=? WHERE id=?", (state, time.time(), row["id"]))
    return {"deployments": items}


@router.get("/api/registry/artifacts")
def api_registry_artifacts():
    registry_service = __import__("registry.service", fromlist=["list_artifacts"])
    return {"artifacts": registry_service.list_artifacts()}


@router.get("/api/registry/jobs")
def api_registry_jobs():
    jobs = compute_routes.service().jobs.list()
    stored = registry_service.sync_jobs(jobs)
    with registry_service.connect() as conn:
        deployments = conn.execute("SELECT id,provider_id,metadata_json FROM deployments WHERE id LIKE 'job:%'").fetchall()
    by_job = {}
    for deployment in deployments:
        try:
            metadata = __import__("json").loads(deployment["metadata_json"] or "{}")
        except ValueError:
            metadata = {}
        by_job[metadata.get("job_id")] = deployment
    result = []
    for item in stored:
        job = __import__("json").loads(item["metadata_json"])
        deployment = by_job.get(job.get("id"))
        result.append({**job, "registry_state": item["state"],
                       **({"deployment_id": deployment["id"], "target": deployment["provider_id"]} if deployment else {})})
    return {"jobs": result}


@router.get("/api/registry/downloads")
def api_registry_downloads():
    return {"downloads": _downloads.list()}


@router.delete("/api/registry/downloads/{download_id}")
def api_registry_download_cancel(download_id: str):
    try:
        return {"success": True, "download": _downloads.cancel(download_id)}
    except downloader.DownloadError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=404)


@router.get("/api/registry/quotas")
def api_registry_quotas():
    sources = registry_service.sync_quotas(quota_service.collect())
    return {"sources": [item["payload"] for item in sources], "generated_at": time.time()}


@router.get("/api/library")
def api_library():
    return library.library()


@router.get("/api/models")
def api_models():
    """Legacy dashboard list: local GGUF files with what the runtime currently holds."""
    loaded = local_runtime.state.get("model_path")
    out = []
    for m in library.list_local():
        out.append({**m, "is_active": bool(loaded) and os.path.normcase(m["path"]) == os.path.normcase(loaded)})
    return out


@router.get("/api/backends")
async def api_backends(request: Request):
    client = _app.http(request)
    await backends.scan_local_servers(client)
    items = backends.all_backends()
    for b in items:
        await backends.probe(client, b)
    return [backends.public(b) for b in items]


@router.post("/api/backends/scan-lan")
async def api_backends_scan_lan(request: Request):
    client = _app.http(request)
    detected = await backends.scan_local_servers(client)
    return {"success": True, "detected": detected}


@router.post("/api/backends")
async def api_backends_register(request: Request, payload: dict):
    try:
        b = backends.register(
            payload.get("id", ""), payload.get("kind", ""), payload.get("base_url", ""),
            api_key=payload.get("api_key"), label=payload.get("label"), ttl_minutes=payload.get("ttl_minutes"),
            models=payload.get("models"), passive=bool(payload.get("passive")),
        )
    except ValueError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    full = backends.get(b["id"])
    await backends.probe(_app.http(request), full, force=True)
    return {"success": True, "backend": backends.public(full)}


@router.delete("/api/backends/{backend_id}")
def api_backends_delete(backend_id: str):
    return {"success": backends.remove(backend_id)}


@router.post("/api/run")
async def api_run(request: Request, payload: dict):
    """Loads a local model now (target=local) so the first chat request does not pay the swap."""
    target = payload.get("target", "local")
    model = payload.get("model", "")
    if target != "local":
        return JSONResponse({"success": False, "error": "Les cibles kaggle/colab se lancent depuis leur notebook puis s'enregistrent via /api/backends."}, status_code=400)
    entry = library.find_local(model)
    if not entry:
        return JSONResponse({"success": False, "error": f"Modèle local introuvable : {model}"}, status_code=404)
    if not entry["fits_local"]:
        return JSONResponse({"success": False, "error": "Trop gros pour la RAM de cette machine : choisir une cible cloud.", "ram_needed_bytes": entry["ram_needed_bytes"]}, status_code=409)
    # Same rule as /api/models/swap: never reload llama-server under a running generation.
    if _app._local_slot.locked():
        return JSONResponse({"success": False, "error": "Inference in flight, cannot swap"}, status_code=409)
    async with _app._local_slot:
        try:
            seconds = await local_runtime.ensure_loaded(_app.http(request), entry["path"])
        except RuntimeError as exc:
            return JSONResponse({"success": False, "error": str(exc)}, status_code=502)
    return {"success": True, "model": entry["id"], "load_seconds": seconds}


@router.post("/api/models/swap")
async def api_models_swap(request: Request, payload: dict):
    """Swaps the local model, refused while an inference holds the local server (spec 05)."""
    if _app._local_slot.locked():
        return JSONResponse({"success": False, "error": "Inference in flight, cannot swap"}, status_code=409)
    return await api_run(request, {"target": "local", "model": payload.get("model", "")})


@router.post("/api/runtime/stop")
async def api_runtime_stop():
    return {"success": True, "stopped": await local_runtime.stop()}


@router.post("/api/models/select-active")
async def api_select_active_model(request: Request, payload: dict):
    return await api_run(request, {"target": "local", "model": library.model_id(os.path.basename(payload.get("filename", "")))})


@router.get("/api/models/public")
def api_models_public(repo: str = "", personal: bool = False):
    """Public MAZZ fleet (anonymous) or the user's own repo (token used only for that repo)."""
    target_repo = repo.strip() if repo else ""
    token = None
    if personal:
        if not target_repo:
            return JSONResponse({"success": False, "error": "Indiquez votre dépôt Hugging Face (utilisateur/depot)."}, status_code=400)
        if target_repo != public_models.public_repo():
            token = get_hf_token()
            if not token:
                return JSONResponse(
                    {"success": False, "error": "Ajoutez d'abord votre jeton Hugging Face dans Services > Hugging Face."},
                    status_code=400,
                )
    models, error = public_models.list_public(repo=target_repo or None, token=token)
    local = {m["filename"].lower(): m for m in library.list_local()}
    out = []
    for model in models:
        entry = dict(model)
        hit = local.get(model["filename"].lower())
        fit = library.fit_for_local(model["size_bytes"])
        entry.update(downloaded=bool(hit), local_path=hit["path"] if hit else None,
                     ram_needed_bytes=fit["ram_needed_bytes"], fits_local=fit["fits_local"])
        out.append(entry)
    active_repo = target_repo or public_models.public_repo()
    license_name = "Votre dépôt Hugging Face" if personal else public_models.PUBLIC_LICENSE
    return {"repo": active_repo, "license": license_name, "personal": bool(personal), "models": out, "error": error}


@router.post("/api/models/download")
def api_models_download(payload: dict):
    """Starts a tokenless download of a public GGUF, or an authenticated download from the user's repo."""
    personal = bool(payload.get("personal"))
    repo = (str(payload.get("repo") or "")).strip()
    token = None
    if personal and repo and repo != public_models.public_repo():
        token = get_hf_token()
        if not token:
            return JSONResponse(
                {"success": False, "error": "Ajoutez d'abord votre jeton Hugging Face dans Services > Hugging Face."},
                status_code=400,
            )
    try:
        item = _downloads.start(str(payload.get("filename", "")), repo=repo, token=token)
    except downloader.DownloadError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=400)
    return JSONResponse({"success": True, "download": item}, status_code=202)


@router.get("/api/models/downloads")
def api_models_downloads():
    return {"downloads": _downloads.list()}


@router.delete("/api/models/downloads/{download_id}")
def api_models_download_cancel(download_id: str):
    try:
        item = _downloads.cancel(download_id)
    except downloader.DownloadError as exc:
        return JSONResponse({"success": False, "error": str(exc)}, status_code=404)
    return {"success": True, "download": item}


@router.post("/api/models/upload-local")
async def api_upload_local(file: UploadFile = File(...)):
    filename = os.path.basename(file.filename or "")
    if not _app.GGUF_NAME.match(filename):
        return JSONResponse({"success": False, "error": "Nom attendu : lettres, chiffres, . _ - et extension .gguf"}, status_code=400)
    dest_dir = library.MODEL_DIRS[0]
    os.makedirs(dest_dir, exist_ok=True)
    dest_path = os.path.join(dest_dir, filename)
    written = 0
    try:
        with open(dest_path, "wb") as out:
            while chunk := await file.read(1024 * 1024):
                out.write(chunk)
                written += len(chunk)
    except Exception as exc:
        if os.path.exists(dest_path):
            os.remove(dest_path)
        return JSONResponse({"success": False, "error": str(exc)}, status_code=500)
    return {"success": True, "filename": filename, "size_bytes": written}


def _local_file(filename):
    """Resolves a bare GGUF file name inside the library folders; never an arbitrary path."""
    name = os.path.basename(filename or "")
    if not _app.GGUF_NAME.match(name):
        return None
    for directory in library.MODEL_DIRS:
        path = os.path.realpath(os.path.join(directory, name))
        if path.startswith(os.path.realpath(directory) + os.sep) and os.path.isfile(path):
            return path
    return None


@router.post("/api/models/delete")
def api_delete_model(payload: dict):
    path = _local_file(payload.get("filename", ""))
    if not path:
        return JSONResponse({"success": False, "error": "Fichier introuvable dans la bibliothèque locale."}, status_code=404)
    loaded = local_runtime.state.get("model_path")
    if loaded and os.path.normcase(loaded) == os.path.normcase(path):
        return JSONResponse({"success": False, "error": "Modèle chargé dans llama-server : l'arrêter avant suppression."}, status_code=409)
    os.remove(path)
    return {"success": True}


@router.post("/api/models/upload-hf")
def api_upload_hf(payload: dict, background_tasks: BackgroundTasks):
    path = _local_file(payload.get("filename", ""))
    if not path:
        return JSONResponse({"success": False, "error": "Fichier introuvable dans la bibliothèque locale."}, status_code=404)
    remote_name = os.path.basename(path)

    def do_upload():
        try:
            upload_model_to_hf(path, remote_filename=remote_name)
            library._cloud_cache["at"] = 0.0
        except Exception as exc:
            print("Erreur upload HF:", exc, flush=True)

    background_tasks.add_task(do_upload)
    return {"success": True, "status": "started", "filename": remote_name}


@router.post("/api/session/start")
def api_session_start(payload: dict):
    quota = get_quota_status()
    if quota["alert_level"] == "blocked":
        return {"success": False, "error": "Quota hebdomadaire Kaggle épuisé (29 h ou plus)."}
    session_id = str(uuid.uuid4())[:8]
    register_session_start(
        session_uuid=session_id, model_name=payload.get("model_name", ""), target_type=payload.get("target_type", "kaggle_t4"),
        idle_timeout_minutes=int(payload.get("idle_timeout_minutes", 30)), endpoint_url=payload.get("endpoint_url"),
    )
    return {"success": True, "session_uuid": session_id}


@router.post("/api/session/stop")
def api_session_stop():
    sess = get_active_session()
    if sess:
        return {"success": True, "duration_minutes": register_session_stop(sess["session_uuid"], status="completed")}
    return {"success": True, "duration_minutes": 0}
