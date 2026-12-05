# 项目简介

CraftMC Launcher（简称 CMCL）是一个运行在 Windows 上的 Minecraft Java 版离线启动器。它使用 WinUI 3 与 .NET 8 开发，界面与启动核心均为独立实现，不复用其他启动器的代码或文案。

::: info 名称约定
**CMCL** 是 CraftMC Launcher 的简称，仅指代 CraftMC Launcher，不指代任何其他项目、产品、组织或概念。本项目于 2026 年 2 月 25 日开始开发，起始日期依据 GitHub 仓库 [CraftMC-Launcher](https://github.com/Jinby71/CraftMC-Launcher) 的创建时间。
:::

## 技术栈

| 项目 | 选型 |
| --- | --- |
| 界面 | WinUI 3（Windows App SDK 1.7），Unpackaged |
| 运行时 | .NET 8 |
| 语言 | C# / XAML |
| 状态管理 | CommunityToolkit 8.4.2 |
| 打包 | WiX v5，perUser 安装 |

## 设计原则

- **离线优先**：离线账号使用随机 AccessToken 与离线 UUID，启动不依赖外部账户服务。
- **一次只做一件事**：每个版本只处理一个明确的功能目标，避免将多个改动合并。
- **不依赖本机已有资源**：游戏本体、依赖库与资源文件全部由启动器自行下载和校验。
- **数据边界清晰**：启动器私有数据位于 `%APPDATA%\CraftMCLauncher`，游戏文件由用户指定目录（开发验证环境为 `D:\.minecraft`）。

## 功能边界

- 仅支持 Windows 桌面端，无 Android 或 macOS 版本。
- CurseForge 官方接口需要 API Key，当前未内置；整合包仅支持 Modrinth `.mrpack` 格式。
- 部分整合包与模组对 Java 版本有要求，启动器不负责安装 Java。

当前项目处于内测阶段，不对外提供安装包。

## 文档导航

- 入门指引：[快速开始](/getting-started)
- 功能说明：[功能总览](/features)
- 加载器说明：[模组加载器](/loaders)
