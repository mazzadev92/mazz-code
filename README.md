# MAZZ CODE

MAZZ CODE is a local-first workspace for working with AI models, agents, tools, and creative projects. The application is under active reconstruction; feature availability depends on the built and tested routes in this checkout.

## Build from source

Requirements: Node.js 24.9 or later and pnpm 11.28.5.

```sh
pnpm install
pnpm run typecheck
pnpm run build
```

Run the development clients with `pnpm run dev:web` or `pnpm run dev:desktop`. The public terminal command is `mazz`; local package execution depends on the CLI package being built and linked.

## Project status

See [the reconstruction progress log](.mazz-build/PROGRESS.md) for verified work, open issues, and commands. Do not treat an unverified feature or a build artifact as a release-ready installer.

## Legal

MAZZ ÆNGENIUM-owned materials are proprietary under [LICENSE](LICENSE). Inherited code and third-party components keep their own terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Draft user and privacy terms are in [EULA.md](EULA.md), [PRIVACY.md](PRIVACY.md), and [LEGAL_NOTICE.md](LEGAL_NOTICE.md); owner-provided legal facts still need completion before distribution.

## Development

Read [AGENTS.md](AGENTS.md), the repository development guides, and the authoritative MAZZ CODE construction plan before changing architecture or user-facing behavior.
