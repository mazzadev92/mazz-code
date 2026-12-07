# MAZZ CODE V1.2.3 — Rapport d’état

**État : NON LIVRÉ — chantier partiel, Lot 1 toujours ouvert.** Ce rapport décrit seulement les changements et résultats observés sur ce checkout. Aucun installateur V1.2.3 n’a été construit ou installé. Les lots 2 à 12 ne sont pas déclarés réalisés. Mise à jour du 6 décembre 2026 : l’aide CLI des profils headless/SDK/ACP et l’erreur de profil absent ont été alignées sur `mazz`; le build passe 10/10 portes et deux E2E ciblés passent. Le contrôle complet E2E reste rouge.

## Réalisé

- Stabilisation du build Windows en mode sériel par défaut. Le build source passe maintenant sans erreur.
- Première tranche d’identité : ID Electron par défaut `com.mazz.aengenium.code`; protocole externe `mazz://open`; CLI `mazz` publiée, avec alias historique `dsh` encore présent; produit d’installation `MAZZ CODE`; modèle de nom d’artefact `MAZZ-CODE-Setup-${version}-${arch}`.
- Icône de référence copiée octet à octet (`SHA-256 76EC3037C9A16DF2A61E52D031200E1B583EE2DA9D44F9707AC98311F5551AB1`), dérivés PNG/tray générés et icônes Windows/NSIS câblées.
- Home runtime par défaut déplacé vers `%USERPROFILE%\.mazz`; `MAZZ_HOME` est prioritaire et `DSH_HOME` reste un alias de compatibilité.
- `LICENSE` propriétaire MAZZ ajouté. La licence MIT héritée est conservée à l’identique dans `licenses/LICENSE-MIT-DEEPSEEK.txt` et reproduite par le générateur dans `THIRD_PARTY_NOTICES.md`. EULA, confidentialité et mentions légales sont des brouillons avec champs propriétaire explicitement incomplets.
- README anglais et chinois remplacés par des consignes MAZZ qui ne prétendent pas que le prototype est déjà complet.

## Vérifications

- Dernier build après propagation de la marque CLI : **10/10 portes PASS**, 381 artefacts client.
- E2E CLI compilé ciblé (aide et profil absent) : **2/2 PASS**; headless unitaires/terminal failures : **75/75 PASS**.
- `git diff --check` : PASS.
- `pnpm run verify-product-use` : FAIL, trois paquets n’ont pas d’usage produit déclaré (`ui-account-notifications`, `ui-settings-account`, `host-product-telemetry-otel`).
- Le contrôle de permissions `.credentials.yaml` renvoie un mode POSIX `0666` sous Windows. Cela ne prouve pas l’accès effectif; les ACL ne sont pas encore auditées. Le code `atomic-write` contient un TODO explicite sur la préservation des ACL privées Windows.

- Tests ciblés CLI, Electron, packaging, notices : **312/312 PASS**.
- Tests home paths : **23/23 PASS**.
- Tests Python Control Plane avec l’interpréteur du projet : **316 PASS**. Le Python global échoue à la collecte parce que `httpx` n’y est pas installé.
- Notices générées : vérification PASS.
- Typecheck : **5/5 PASS**, 144.91 s.
- Build : **10/10 PASS**, 175.18 s; 381 artefacts client enregistrés.
- `git diff --check` : PASS. Icône dérivée de la source confirmée par hash.
- `pnpm run test:gui` : interrompu après de nombreux échecs observés dans les suites de compte/notifications (au moins 43 connus; aucun résumé complet).
- `pnpm run test:e2e` : interrompu après un échec E2E et des plugins de fixture bloqués en attente de services. Le runner a affiché une URL de test locale avec un jeton temporaire; cette valeur n’est pas reproduite ici.

## Blocages à lever avant de revendiquer V1.2.3

1. La porte d’identité exigée échoue : nombreux identifiants DeepSeek/DSH/Harness subsistent dans espaces de noms, paquets, textes, erreurs et journaux. Le CLI et l’ID Electron acceptent encore des alias/surcharges.
2. L’emplacement des données Electron n’est pas migré vers `.mazz`; aucune migration sûre des données existantes n’a été conçue ni vérifiée.
3. La marque de l’interface n’est pas uniformément `MAZZ CODE`; l’EULA n’est pas acceptée explicitement au premier lancement.
4. Les documents légaux exigent les coordonnées et choix réels de l’éditeur. Ils ne constituent pas une publication juridique finale.
5. IBM Plex Mono est absent et la police Sora locale n’est pas validée sur tous les écrans. L’emblème GLB n’a pas été recompressé sous 1 Mo, et les critères de fallback/réduction de mouvement ne sont pas prouvés.
6. La version des manifests reste `0.2.2-rc.3`; aucun paquet V1.2.3 n’a été produit, installé ou désinstallé.
7. Les lots Control Plane, runtime, agentique, contexte/mémoire, écrans, multimodal, pool, mesh/MCP, apps, intégrité/signature et benchmarks B1–B11 restent à implémenter ou à évaluer. Les commandes de preuve correspondantes ne sont pas toutes configurées dans ce checkout.
8. Les portes GUI et E2E sont rouges/non conclues; le prototype ne doit pas être présenté comme fonctionnel ou prêt à distribuer.

## Commandes de développement observées

```powershell
pnpm run typecheck
pnpm run build
pnpm run dev:web
pnpm run dev:desktop
```

Ces commandes de développement ne constituent pas des étapes de publication. Les scripts de packaging exigent une validation distincte et un artefact réel avant toute revendication d’installation vérifiée.

Le journal détaillé des lots se trouve dans [PROGRESS.md](PROGRESS.md).
