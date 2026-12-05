# Couverture d'annotation — MAZZ CODE

Ce document suit la progression de l'annotation pédagogique du dépôt.

## État actuel (après Lot 12)

| Tier | Total fichiers | Annotés | En cours / partiels | Restants | Pourcentage |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Tier 1** (chemin critique) | 141 | 141 | 0 | 0 | 100,0 % |
| **Tier 2** (source standard) | 11 984 | 0 | 0 | 11 984 | 0,0 % |
| **Tier 3** (fiches externes) | 17 903 | — | — | — | Couvert par `docs/apprendre/fiches/TIER3-GROUPES.md` |
| **Tier X** (exclus / secrets) | 501 | — | — | — | Jamais touché (règles 0.2 et 0.4) |

## Fichiers Tier 1 annotés dans le Lot 1 (Identité P1 & Entrées)
1. `apps/cli/src/bin.ts`
2. `apps/desktop/electron-builder.config.mjs`
3. `apps/desktop/src/paths.ts`
4. `apps/desktop/src/settings.ts`
5. `apps/desktop/src/host-protocol.ts`
6. `packages/bundle/web-app/src/startup.ts`
7. `packages/client/ui-layout/src/client/DocumentTitle.tsx`
8. `packages/client/ui-brand-official/src/client/Brand.tsx`

## Fichiers Tier 1 annotés dans le Lot 2 (Marqueurs UI D-01 et D-02)
9. `packages/client/ui-settings-general/src/client/SettingsRoot.module.css`
10. `packages/client/ui-workspace/src/client/rows/WorkspaceBrowser.module.css`

## Fichiers Tier 1 annotés dans le Lot 3 (Desktop IPC/Settings/Updates/Welcome + Web-App)
11. `apps/desktop/src/ipc.ts`
12. `apps/desktop/src/settings-file.ts`
13. `apps/desktop/src/update-channel.ts`
14. `apps/desktop/src/update-error.ts`
15. `apps/desktop/src/update-window.ts`
16. `apps/desktop/src/welcome-api.ts`
17. `apps/desktop/src/welcome-window.ts`
18. `apps/desktop/src/backend-controller.ts`
19. `packages/bundle/web-app/src/index.ts`
20. `packages/bundle/web-app/src/mazz-control-proxy.ts`

## Fichiers Tier 1 annotés dans le Lot 4 (Desktop Host-process + Updates + Welcome-backend)
21. `apps/desktop/src/host-process.ts`
22. `apps/desktop/src/update-attention.ts`
23. `apps/desktop/src/update-cleanup-log.ts`
24. `apps/desktop/src/update-configuration.ts`
25. `apps/desktop/src/update-coordinator.ts`
26. `apps/desktop/src/update-dialog.ts`
27. `apps/desktop/src/update-journal.ts`
28. `apps/desktop/src/update-overlay.ts`
29. `apps/desktop/src/update-presentation.ts`
30. `apps/desktop/src/update-schedule.ts`
31. `apps/desktop/src/welcome-backend.ts`

## Fichiers Tier 1 annotés dans le Lot 5 (main.ts)
32. `apps/desktop/src/main.ts`

## Fichiers Tier 1 annotés dans le Lot 6 (UI layout)
33. `packages/client/ui-layout/src/client/AppFrame.tsx`
34. `packages/client/ui-layout/src/client/AppFrame.module.css`
35. `packages/client/ui-layout/src/client/columns.ts`
36. `packages/client/ui-layout/src/client/service.ts`
37. `packages/client/ui-layout/src/client/stores.ts`
38. `packages/client/ui-layout/src/client/theme-presenter.ts`
39. `packages/client/ui-layout/src/client/shortcut-locales.ts`
40. `packages/client/ui-layout/src/client/index.ts`

## Fichiers Tier 1 annotés dans le Lot 7 (UI sidebar)
41. `packages/client/ui-sidebar/src/client/contract/slots.ts`
42. `packages/client/ui-sidebar/src/client/HeaderLeadingControls.tsx`
43. `packages/client/ui-sidebar/src/client/HeaderLeadingControls.module.css`
44. `packages/client/ui-sidebar/src/client/index.ts`
45. `packages/client/ui-sidebar/src/client/locales.ts`
46. `packages/client/ui-sidebar/src/client/panel-pins.ts`
47. `packages/client/ui-sidebar/src/client/PanelIcon.tsx`
48. `packages/client/ui-sidebar/src/client/scroll-handoff.ts`
49. `packages/client/ui-sidebar/src/client/SidebarRoot.tsx`

## Fichiers Tier 1 annotés dans le Lot 8 (UI sidebar-right)
50. `packages/client/ui-sidebar-right/src/client/contract/params.ts`
51. `packages/client/ui-sidebar-right/src/client/contract/seed.ts`
52. `packages/client/ui-sidebar-right/src/client/focus.ts`
53. `packages/client/ui-sidebar-right/src/client/index.ts`
54. `packages/client/ui-sidebar-right/src/client/labels.ts`
55. `packages/client/ui-sidebar-right/src/client/locales.ts`
56. `packages/client/ui-sidebar-right/src/client/persistence.ts`
57. `packages/client/ui-sidebar-right/src/client/service.ts`
58. `packages/client/ui-sidebar-right/src/client/session-view.ts`
59. `packages/client/ui-sidebar-right/src/client/session-views.ts`
60. `packages/client/ui-sidebar-right/src/client/shell/close-focus.ts`
61. `packages/client/ui-sidebar-right/src/client/shell/ExpandButton.tsx`
62. `packages/client/ui-sidebar-right/src/client/shell/flash.ts`
63. `packages/client/ui-sidebar-right/src/client/shell/RightbarRoot.tsx`
64. `packages/client/ui-sidebar-right/src/client/shell/SidebarRight.tsx`
65. `packages/client/ui-sidebar-right/src/client/shell/TabMenuContent.tsx`
66. `packages/client/ui-sidebar-right/src/client/shortcuts.ts`
67. `packages/client/ui-sidebar-right/src/client/stores.ts`

## Fichiers Tier 1 annotés dans le Lot 9 (Settings, Workspace, Theme)
68. `packages/client/ui-settings-general/src/client/SettingsRoot.tsx`
69. `packages/client/ui-workspace/src/client/rows/WorkspaceBrowser.tsx`
70. `packages/client/ui-theme/src/styles/base.css`
71. `packages/client/ui-theme/src/styles/brand-font.css`
72. `packages/client/ui-theme/src/styles/corner-shape.css`
73. `packages/client/ui-theme/src/styles/design-platform.css`
74. `packages/client/ui-theme/src/styles/focus.css`
75. `packages/client/ui-theme/src/styles/gradient-shadow-text.css`
76. `packages/client/ui-theme/src/styles/onboarding.css`
77. `packages/client/ui-theme/src/styles/scrollbar.css`
78. `packages/client/ui-theme/src/styles/shiki.css`

## Fichiers Tier 1 annotés dans le Lot 10 (Brand-official, agent-loop, system-prompt, tools, webserver)
79. `packages/client/ui-brand-official/src/client/Brand.module.css`
80. `packages/client/ui-brand-official/src/client/hero3d-renderer.ts`
81. `packages/client/ui-brand-official/src/client/index.ts`
82. `packages/client/ui-brand-official/src/client/MazzHero3D.module.css`
83. `packages/client/ui-brand-official/src/client/MazzHero3D.tsx`
84. `packages/client/ui-brand-official/src/css-modules.d.ts`
85. `packages/client/ui-brand-official/src/index.ts`
86. `packages/core/agent-loop/src/agent.ts`
87. `packages/core/agent-loop/src/assistant-stream.ts`
88. `packages/core/agent-loop/src/constants.ts`
89. `packages/core/agent-loop/src/inbox.ts`
90. `packages/core/agent-loop/src/index.ts`
91. `packages/core/agent-loop/src/runtime-context.ts`
92. `packages/core/system-prompt/src/index.ts`
93. `packages/core/tools/src/index.ts`
94. `packages/host/webserver/src/index.ts`
95. `packages/host/webserver/src/injections.ts`

## Fichiers Tier 1 annotés dans le Lot 11 (UI sidebar-right restants)
96. `packages/client/ui-sidebar-right/src/client/tab-domain.ts`
97. `packages/client/ui-sidebar-right/src/client/tab-info.ts`
98. `packages/client/ui-sidebar-right/src/client/tab-inventory.ts`
99. `packages/client/ui-sidebar-right/src/client/tab-registry.ts`
100. `packages/client/ui-sidebar-right/src/client/tabs/guide/definition.ts`
101. `packages/client/ui-sidebar-right/src/client/tabs/guide/guide-pins.ts`
102. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideBody.module.css`
103. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideBody.tsx`
104. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideMoreIcon.tsx`
105. `packages/client/ui-sidebar-right/src/client/tabs/guide/GuideTitle.tsx`
106. `packages/client/ui-sidebar-right/src/client/shell/ExpandButton.module.css`
107. `packages/client/ui-sidebar-right/src/client/shell/SidebarRight.module.css`

## Fichiers Tier 1 annotés dans le Lot 12 (mazz_control Python + 2 fichiers restants)
108. `services/mazz_control/app.py`
109. `services/mazz_control/compute/__init__.py`
110. `services/mazz_control/compute/catalog.py`
111. `services/mazz_control/compute/gpu_server_body.py`
112. `services/mazz_control/compute/hf.py`
113. `services/mazz_control/compute/jobs.py`
114. `services/mazz_control/compute/logs.py`
115. `services/mazz_control/compute/modal_trellis.py`
116. `services/mazz_control/compute/providers.py`
117. `services/mazz_control/compute/routes.py`
118. `services/mazz_control/compute/serverscript.py`
119. `services/mazz_control/compute/service.py`
120. `services/mazz_control/compute/services.py`
121. `services/mazz_control/core/backends.py`
122. `services/mazz_control/core/breaker.py`
123. `services/mazz_control/core/downloads.py`
124. `services/mazz_control/core/gguf_meta.py`
125. `services/mazz_control/core/hf_sync.py`
126. `services/mazz_control/core/job_object.py`
127. `services/mazz_control/core/library.py`
128. `services/mazz_control/core/local_runtime.py`
129. `services/mazz_control/core/paths.py`
130. `services/mazz_control/core/public_models.py`
131. `services/mazz_control/core/quota_db.py`
132. `services/mazz_control/core/quotas.py`
133. `services/mazz_control/core/secret_file.py`
134. `services/mazz_control/routes_3d.py`
135. `services/mazz_control/routes_anthropic.py`
136. `services/mazz_control/routes_images.py`
137. `services/mazz_control/routes_library.py`
138. `services/mazz_control/routes_videos.py`
139. `apps/desktop/src/update-settings.ts`
140. `packages/client/ui-sidebar/src/client/SidebarRoot.module.css`

**Tous les 141 fichiers Tier 1 sont annotés.**
