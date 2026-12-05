# Marqueurs `MAZZ-TODO` dans le code

Liste des marqueurs posés dans le code source pour guider les interventions manuelles selon le plan de construction (`08_PLAN_DE_CONSTRUCTION.md`).

| Marqueur | Fichier & ligne | Description |
| :--- | :--- | :--- |
| `MAZZ-TODO[P1.3]` | [packages/bundle/web-app/src/startup.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/startup.ts#L75) | Remplacer le nom et la description du produit d'origine (défaut D-08) puis lancer `pnpm run gen-cli-help`. |
| `MAZZ-TODO[P1.4]` | [apps/cli/src/bin.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/cli/src/bin.ts#L51) | Renommer la commande héritée vers « mazz » (avec `apps/cli/package.json` et `args.ts`). |
| `MAZZ-TODO[P1.4]` | [apps/cli/src/bin.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/cli/src/bin.ts#L62) | Préfixe hérité dans `loadLayeredEnv`. |
| `MAZZ-TODO[P1.5]` | [apps/desktop/electron-builder.config.mjs](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/electron-builder.config.mjs#L18) | Vérifier que `scripts/electron-builder-config.mjs` utilise l'`appId` et le nom MAZZ CODE. |
| `MAZZ-TODO[P1.5]` | [apps/desktop/src/paths.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/src/paths.ts#L35) | Migrer le dossier racine utilisateur vers `%USERPROFILE%\.mazz` lors du renommage des données. |
| `MAZZ-TODO[P1.5]` | [packages/client/ui-layout/src/client/DocumentTitle.tsx](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/client/ui-layout/src/client/DocumentTitle.tsx#L33) | S'assurer que `productTitle` reçu vaut « MAZZ CODE » partout. |
| `MAZZ-TODO[P4.4]` | [packages/client/ui-brand-official/src/client/Brand.tsx](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/client/ui-brand-official/src/client/Brand.tsx#L22) | Remplacer `FishLogo` (identifiant hérité) par le composant d'emblème Bioforge Leaf. |
| `MAZZ-TODO[P1.5]` | [apps/desktop/src/ipc.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/src/ipc.ts#L127) | Remplacer le préfixe de canal « dsh-desktop » par « mazz-desktop » lors du retrait du nom d'origine (plan Phase 1.9). |
| `MAZZ-TODO[P1.5]` | [apps/desktop/src/settings-file.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/apps/desktop/src/settings-file.ts#L185) | Migrer le chemin du fichier de réglages vers %USERPROFILE%\.mazz\desktop\settings.json lors du renommage des données (voir settings.ts et paths.ts). |
| `MAZZ-TODO[P3.7]` | [packages/bundle/web-app/src/index.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/index.ts#L83) | Retirer les packages llm-deepseek* de ce bundle d'ici la Phase 3 (remplacement par des adaptateurs fournisseurs génériques). |
| `MAZZ-TODO[P2.7]` | [packages/bundle/web-app/src/index.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/index.ts#L84) | Brancher ce proxy web sur les nouvelles routes du registre Control Plane (voir mazz-control-proxy.ts). |
| `MAZZ-TODO[P2.7]` | [packages/bundle/web-app/src/mazz-control-proxy.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/mazz-control-proxy.ts#L39) | Brancher ce proxy sur les nouvelles routes du registre Control Plane (voir 08 Phase 2.7). |
| `MAZZ-TODO[P2.8]` | [packages/bundle/web-app/src/mazz-control-proxy.ts](file:///D:/MAZZ%20AEI%20CODE/mazz-code/packages/bundle/web-app/src/mazz-control-proxy.ts#L40) | Sécuriser le token du Control Plane (control.key résolu côté serveur, voir 08 Phase 2.8). |
