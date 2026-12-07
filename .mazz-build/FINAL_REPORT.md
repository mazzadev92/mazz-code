# MAZZ CODE V1.2.3 — Rapport d'état

**État : LIVRAISON V1.2.3 PUBLIÉE (7 décembre 2026), périmètre limité.**
Une version Windows x64 installable et portable existe, a été lancée et est
publiée avec ses empreintes. Le plan complet (lots 2 à 13, bancs B1–B12) reste
non livré ; ce rapport ne le prétend pas terminé.

## Livraison 1.2.3

- Build source : `pnpm run build` — **10/10 portes PASS** (301,58 s).
- Typecheck : `pnpm run typecheck` — **5/5 portes PASS**.
- Packaging : `pnpm package:desktop:win:x64:unsigned` — **sortie 0** ; smoke tests
  runtime, CLI hors ligne et Office PASS.
- Installateur : `MAZZ-CODE-Setup-1.2.3-x64.exe` (290,6 Mo), NSIS par utilisateur.
- Portable : `MAZZ-CODE-Portable-1.2.3-x64.zip` (391,2 Mo), racine `win-unpacked`.
- Empreintes SHA-256 :
  - installateur `57f3720b891057a8dac836d57d01e27c8767c6bfa09fb3fa19da079995a0a5a6`
  - portable `c7f666d0d465ee7ff4444f541d9219479330b6d9bb3a453e012dfab7c6f63cbc`
- SBOM CycloneDX 1.5 : 402 composants de l'espace de travail + 595 dépendances.
- Lancement de l'application empaquetée vérifié sur un profil vierge : fenêtre
  « MAZZ CODE », aucun message d'erreur, processus stable.
- Release GitHub `v1.2.3` sur `mazzadev92/mazz-code` ; source du tag poussée sur la
  branche `mazz-code-1.2.3` (l'ancienne `main` distante vient d'une autre lignée
  et n'a pas été écrasée).

### Correctif bloquant trouvé et corrigé

L'application ne démarrait pas : `desktop welcome: Web request failed` puis sortie
immédiate. Cause : `packages/bundle/web-app/cordis.patch.yml` désactivait le plugin
d'identité DeepSeek pour **tous** les profils, alors que le profil `desktop` lit
`account/getState` au démarrage (404). Le plugin reste désactivé sur la surface
Web et est réactivé pour le profil `desktop` via `profileContext.name`.
Les tests de fumée Electron ont aussi reçu 120 s au lieu de 45 s.

### Test GPU distant (Qwen3.5-4B-abliterated)

Chaîne complète exécutée, sans inférence locale : GGUF local → téléversement
Hugging Face (`mazz92/mazz-models`) → kernel Kaggle T4
(`mazz92140/mazz-gguf-qwen3-5-4b-abliterated-q4-k-m`) → tunnel Cloudflare →
annonce `kaggle-t4` dans MAZZ Control → requête `POST /v1/chat/completions`.
Réponse 200 avec `X-Mazz-Backend: kaggle-t4`, sans repli local. Détail :
`.mazz-build/REMOTE_GPU_TEST_1.2.3.md` (non versionné, `.mazz-build` est ignoré).

## Toujours ouvert

1. Signature Authenticode absente ; SmartScreen avertira. Vérifier les SHA-256.
2. Mise à jour automatique non hébergée (`https://updates.mazz.dev` non déployé).
3. Instance utilisateur Electron encore dans `%APPDATA%\@deepseek-ai\dsh-desktop`
   au lieu de `%APPDATA%\MAZZ CODE` ; migration non conçue.
4. Identifiants hérités DeepSeek/DSH restants (espaces de noms, textes, journaux).
5. `pnpm run verify-product-use` toujours en échec sur trois paquets sans usage
   produit déclaré.
6. ACL Windows du fichier d'identifiants non auditées (mode POSIX `0666` rapporté).
7. Portes GUI et E2E complètes non relancées ce soir ; le test GPU est passé par
   `/v1`, pas par une session de l'interface graphique.
8. Lots 2 à 13 (Control Plane étendu, contexte/mémoire, écrans, multimodal, pool,
   mesh/MCP, intégrité/signature, benchmarks B1–B12) non livrés.
9. Site `D:\AENGENIUM website` non déployé.

## Historique

- Stabilisation du build Windows en mode sériel ; build source reproductible.
- Identité : `com.mazz.aengenium.code`, protocole `mazz://`, CLI `mazz`, données
  `%USERPROFILE%\.mazz`, produit `MAZZ CODE`.
- Icône de référence copiée octet à octet
  (`SHA-256 76EC3037C9A16DF2A61E52D031200E1B583EE2DA9D44F9707AC98311F5551AB1`),
  dérivés PNG/tray générés.
- `LICENSE` propriétaire MAZZ ; MIT héritée conservée dans
  `licenses/LICENSE-MIT-DEEPSEEK.txt` et reproduite dans `THIRD_PARTY_NOTICES.md`.
  EULA, confidentialité et mentions légales restent des brouillons.
- Police IBM Plex Mono ajoutée en WOFF2 local (SIL OFL) avec licence ; Sora (UI) et
  JetBrains Mono (secours) déjà embarquées.
- Version 1.2.3 propagée à 389 manifestes `package.json`.

## Commandes de développement

```powershell
pnpm run typecheck
pnpm run build
pnpm run package:desktop:win:x64:unsigned
```

Le journal détaillé des lots se trouve dans [PROGRESS.md](PROGRESS.md).
