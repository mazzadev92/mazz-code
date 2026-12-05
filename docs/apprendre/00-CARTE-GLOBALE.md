# 00 — Carte globale de l'architecture MAZZ CODE

Ce document explique **comment les grandes briques de MAZZ CODE communiquent entre elles**, sans jargon inutile.

## Analogie : un restaurant avec 5 zones

Imagine un restaurant :
1. **La salle (Shell / UI)** : ce que le client voit (l'application Electron ou le navigateur web).
2. **Le maître d'hôtel (Host)** : le serveur Node.js (`apps/cli` + `packages/bundle/web-app` + `packages/host/webserver`) qui reçoit les clics, gère les sessions et orchestre les outils locaux.
3. **Le chef de cuisine (Control Plane)** : le serveur Python FastAPI (`services/mazz_control/app.py`, port `7070`) qui sait quel modèle d'IA est disponible, où l'envoyer (local, GPU distant, API) et gère les quotas.
4. **Les fourneaux (Runtimes)** : `llama-server` en local (ports `8080` / `8081`), les GPU distants (Kaggle, Modal) ou les API externes.
5. **Le garde-manger (Storage)** : les fichiers sur ton disque (`%USERPROFILE%\.mazz\`, bases SQLite, modèles GGUF).

---

## Schéma des 5 plans et des ports

```mermaid
flowchart TB
  subgraph Shell["1. SHELL (Interface utilisateur)"]
    Electron["Electron (apps/desktop/src/main.ts)"]
    WebUI["Navigateur Web (apps/web + packages/client/*)"]
  end

  subgraph Host["2. HOST (Serveur Node.js & Boucle Agentique)"]
    CLI["CLI (apps/cli/src/bin.ts)"]
    WebApp["Bundle web-app (packages/bundle/web-app)"]
    WebServer["WebServer HTTP/WS (port 3080)"]
    Proxy["Proxy /api/mazz-control/* (mazz-control-proxy.ts)"]
    AgentLoop["Boucle agentique & Outils (packages/core/*)"]
  end

  subgraph ControlPlane["3. CONTROL PLANE (Passerelle Python)"]
    FastAPI["FastAPI (services/mazz_control/app.py, port 7070)"]
    Routes["Routes /v1/*, /api/*, /compute/*"]
  end

  subgraph Runtimes["4. RUNTIMES (Exécution des modèles)"]
    LocalLlama["llama-server local (port 8080 / draft 8081)"]
    RemoteGPU["GPU distants (Kaggle / Modal)"]
    ExternalAPI["APIs externes (OpenAI / Anthropic / Groq...)"]
  end

  subgraph Storage["5. STORAGE (Disque local)"]
    MazzHome["%USERPROFILE%\\.mazz\\ (control.key, env, modèles)"]
    SQLite["SQLite (quotas, registre)"]
  end

  Electron -->|"Charge l'UI et pilote le host"| WebServer
  WebUI -->|"HTTP + WebSocket :3080"| WebServer
  CLI -->|"Démarre le profil web"| WebApp
  WebApp --> WebServer
  WebApp --> Proxy
  WebServer --> AgentLoop
  Proxy -->|"HTTP loopback :7070 + X-Mazz-Key"| FastAPI
  AgentLoop -->|"Appels modèles"| FastAPI
  FastAPI --> Routes
  Routes --> LocalLlama
  Routes --> RemoteGPU
  Routes --> ExternalAPI
  FastAPI --> MazzHome
  FastAPI --> SQLite
```

---

## Flux de démarrage réel (pas à pas)

1. **Lancement en mode Web** (`node --import tsx/esm apps/cli/src/bin.ts web --port 3080 --no-open`) :
   - `apps/cli/src/bin.ts` lit la version et analyse les arguments (`parseDshArgs`).
   - En mode `profile`, il appelle `runProfile()` avec le profil `web` et la configuration d'environnement (`loadLayeredEnv`).
   - Le chargeur **Cordis** démarre les plugins du bundle `packages/bundle/web-app/src/index.ts`.
   - `packages/bundle/web-app/src/startup.ts` lit les options (`--host`, `--port`, `--no-open`, TLS).
   - `packages/host/webserver` ouvre le serveur HTTP sur `127.0.0.1:3080`.
   - `mazz-control-proxy.ts` monte le relais `/api/mazz-control/*` vers `http://127.0.0.1:7070`.
   - L'interface statique (`apps/web`) est servie au navigateur.

2. **Lancement en mode Desktop** (`apps/desktop/src/main.ts`) :
   - Electron crée la fenêtre principale (et éventuellement la fenêtre d'accueil `welcome-window.ts`).
   - `backend-controller.ts` et `host-process.ts` démarrent le processus Host en arrière-plan.
   - L'interface React communique avec Electron via les canaux **IPC** (`ipc.ts`).

3. **Lancement du Control Plane** (`services/mazz_control/app.py`) :
   - FastAPI démarre sur `127.0.0.1:7070` (configurable via `MAZZ_PORT`).
   - La clé secrète locale `control.key` (dans `%USERPROFILE%\.mazz\`) protège les routes qui modifient l'état (`X-Mazz-Key`).
   - Aucune requête navigateur ne touche directement `control.key` : le proxy Node.js (`mazz-control-proxy.ts`) l'ajoute côté serveur.
