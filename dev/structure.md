# 项目结构

## 解决方案

| 项目 / 目录 | 用途 |
| --- | --- |
| `CraftMCLauncher.App` | WinUI 3 界面层，页面、控件与主题资源 |
| `CraftMCLauncher.Core` | 核心逻辑，安装管线、下载器、启动器与数据模型 |
| `build` | 构建、部署、打包与验证脚本 |
| `dist/CraftMCLauncher` | 部署产物 |
| `installer` | WiX 打包工程与 MSI 输出 |
| `docs` | 设计指南等内部文档 |

界面层与核心层的边界：ViewModel 不引用 `Microsoft.UI.Xaml`，核心逻辑不直接操作 UI 元素。

## 界面版块

主界面使用单个 `NavigationView` 加 `ContentHost`，侧栏包含：

- 首页
- 档案
- 版本下载
- 资源下载
- 版本管理
- 相册
- 音乐
- 性能

分区切换通过侧栏导航项的 tag 完成，顶部 `SectionBar` 默认折叠。

音乐播放页是独立控件 `MusicPlayerView`，挂在 `MainWindow.PlayerLayer`。进入时隐藏整个 `NavigationView`，而不是只收起 pane。

## 核心模块

| 模块 | 职责 |
| --- | --- |
| `InstallLoaderVersionAsync` | 加载器安装主流程，供版本安装与整合包导入复用 |
| `LibraryDownloader` | 统一下载器，负责分段、校验与失败补轮 |
| `VersionMerger.FlattenAsync` | 展开 `inheritsFrom` 继承关系 |
| `AssetInstaller` | 资源文件下载与 SHA-1 校验 |
| `MusicLibraryScanner` | 歌单扫描与歌词、封面补全 |
| `CoverTintService` | 封面取色与播放页配色 |
| `WindowPlacement` | 游戏窗口居中置前 |

## 数据目录

| 路径 | 内容 |
| --- | --- |
| `%APPDATA%\CraftMCLauncher` | 私有配置与状态 |
| 用户指定目录（本机 `D:\.minecraft`） | 游戏本体、资源与未隔离实例文件 |
| `versions/<id>/` | 隔离实例，含 mods、saves、config、logs、natives |
| `cache/covers` | 内嵌封面缓存 |

配置文件包括 `settings.json`（外观与通用设置）、`music.json`（歌单与播放状态）、`thirdparty-accounts.dat`（DPAPI 加密的令牌）与 `cmcl-options.json`（游戏选项合并点）。

## 更多细节

安装管线、第三方账户、资源检索、下载源与启动参数的实现细节记录在项目的 `.workbuddy/memory/PIPELINES.md`，修改对应模块前请先阅读。
