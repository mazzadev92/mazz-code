# MAZZ CODE

MAZZ CODE 是一款本地优先的 AI 工作空间，用于模型、智能体、工具和创意项目。目前仍在重建中；本检出版本中的功能是否可用，以对应路由已实现并通过测试为准。

## 从源码构建

环境要求：Node.js 24.9 或更高版本，以及 pnpm 11.28.5。

```sh
pnpm install
pnpm run typecheck
pnpm run build
```

使用 `pnpm run dev:web` 或 `pnpm run dev:desktop` 启动开发客户端。公开终端命令为 `mazz`；需先构建并链接 CLI 包才能在本机执行。

## 项目状态

请查看[重建进度记录](.mazz-build/PROGRESS.md)，了解已验证的工作、未解决问题和验证命令。未经验证的功能或构建产物不代表可发布的安装程序。

## 法律信息

MAZZ ÆNGENIUM 所有的材料依据 [LICENSE](LICENSE) 采用专有许可。继承代码和第三方组件仍遵循各自的许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。用户许可与隐私条款草案见 [EULA.md](EULA.md)、[PRIVACY.md](PRIVACY.md) 和 [LEGAL_NOTICE.md](LEGAL_NOTICE.md)；正式分发前仍需补齐所有者信息并完成审核。

## 开发

修改架构或用户可见行为前，请阅读 [AGENTS.md](AGENTS.md)、仓库开发指南和 MAZZ CODE 权威建设计划。
