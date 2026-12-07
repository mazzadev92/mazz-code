# MAZZ CODE baseline

## Repository

The workspace is a clean Git repository at commit `3e5d5eff` and contains the existing TypeScript/Electron monorepo, a FastAPI service, native runtime code, documentation, benchmarks, and vendored dependencies.

The top-level applications are `apps/cli`, `apps/desktop`, `apps/desktop-host`, and `apps/web`; `packages/` contains the host, client, API, model, tools, context, compaction, spill, plugin, session, and runtime packages; `services/mazz_control` is the existing local FastAPI service.

The MAZZ Control implementation, launcher scripts, brand renderer, 3D emblem, desktop icon derivatives, and third-party notice file already exist and are retained for audit.

## Available commands

The root `package.json` provides `pnpm run typecheck`, `pnpm run build`, `pnpm run test:gui`, `pnpm run test:e2e`, `pnpm run dev:desktop`, `pnpm run dev:web`, and `pnpm run package:desktop:win:x64:unsigned`.

The requested `test:context`, `test:memory`, `test:studio`, and `test:apps` scripts and their matching benchmark entry points are absent from the root script table at baseline.

Desktop packaging scripts include unsigned Windows x64, directory, portable/runtime preparation, installer checks, and update checks; the Web app is built through its Vite script.

## Runtime and configuration

The existing MAZZ Control service documents loopback port `7070`; the web application defaults to `3080`, while the desktop host obtains an operating-system port.

The target architecture reserves `7072` for opt-in MCP and `8080`/`8081` for local inference and compaction; these are plan targets and are not confirmed as active baseline services.

Configuration names observed in source include MAZZ-prefixed model-provider settings and legacy DSH-prefixed build, client, desktop, and test settings; no secret values were read or recorded.

## Product and asset findings

The root README and root, Desktop, and Web package metadata retain the inherited product text and package identifiers; the Desktop builder still registers the `dsh` URL scheme and bundles resources under an inherited runtime directory name.

The existing Desktop entry point is `apps/desktop/src/main.ts`; its window and diagnostic code contains inherited protocol and runtime labels, although the product title and some MAZZ-specific diagnostics are already present.

The required source icon exists at the read-only reference location and is 142,452 bytes; existing Windows and general PNG derivatives and a tray ICO are present in `apps/desktop/resources`.

The production GLB exists at `apps/web/public/brand/3d/mazz-emblem.glb`; its source is 3,828,740 bytes. Sora and JetBrains Mono fonts are bundled, while IBM Plex Mono is absent and Montserrat files remain present.

The current root `LICENSE` is the inherited permissive license; `THIRD_PARTY_NOTICES.md` exists. The requested EULA, privacy policy, legal notice, and proprietary license review remain open.

## Verification baseline

`git status --short` returned no changes. `pnpm --version` returned `12.18.0`; `node --version` returned `v24.22.1`.

`pnpm run typecheck` passed: 5 gates passed, 0 failed, 0 skipped, in 55.73 seconds.

The first `pnpm run build` ran 8 gates successfully, failed `Client bundle` with Windows exit code `3221226505`, skipped Web build, and ended with 8 passed, 1 failed, 1 skipped in 210.93 seconds.

`pnpm run build --serial` then passed all 10 gates in 220.06 seconds and recorded 381 client artifacts with 2 public values; this shows the initial failure is avoided when build gates do not overlap.

## Open work

The build dispatcher selects serial gates by default on Windows; the targeted spec passed 21/21, `pnpm run typecheck` passed 5/5, and the exact `pnpm run build` passed 10/10 in 122.31 seconds.

The brand, licensing, desktop packaging, control-plane, context/memory, studio, MCP app, and distribution requirements remain unaudited or incomplete; passing the baseline typecheck/build does not establish those product capabilities.

## Windows 1.2.3 delivery (7 December 2026)

`pnpm run build` passed 10/10 gates in 301.58 s and `pnpm run typecheck` passed 5/5. `pnpm package:desktop:win:x64:unsigned` exited 0 and produced `MAZZ-CODE-Setup-1.2.3-x64.exe` (290.6 MB) and, from the same `win-unpacked` tree, `MAZZ-CODE-Portable-1.2.3-x64.zip` (391.2 MB) with published SHA-256 sums, a CycloneDX 1.5 SBOM, and third-party notices. The packaged application was launched on a fresh profile and kept the window titled `MAZZ CODE` with no error output.

A blocking defect was fixed before release: `packages/bundle/web-app/cordis.patch.yml` disabled the DeepSeek account host plugin for every profile, including the `desktop` profile whose native welcome flow reads `account/getState`; the shell aborted with `desktop welcome: Web request failed` (HTTP 404). The plugin stays disabled on the Web surface and is enabled for `desktop` through `profileContext.name`.

A remote GPU path was exercised end to end without local inference: a local `Qwen3.5-4B-abliterated.Q4_K_M.gguf` was uploaded to Hugging Face, served by a Kaggle T4 kernel, announced to MAZZ Control as backend `kaggle-t4`, and answered a `POST /v1/chat/completions` request with `X-Mazz-Backend: kaggle-t4` and no local fallback.

Still open: Authenticode signing, hosted auto-update, Electron userData migration out of `%APPDATA%\@deepseek-ai\dsh-desktop`, inherited DeepSeek identifiers, `verify-product-use` failures, Windows ACL audit of the credentials file, full GUI/E2E gates, plan lots 2–13, and deployment of `D:\AENGENIUM website`.
