# 模组加载器

加载器在「版本下载」版块中选择：先选游戏版本，加载器卡片才会渲染。「版本管理」版块没有加载器卡片。

## 常驻加载器

以下加载器始终显示，未选定游戏版本时呈灰色禁用状态：

| 加载器 | 说明 |
| --- | --- |
| Forge | 使用广泛的加载器，重装后需再次展开瘦格式 JSON |
| NeoForge | Forge 的社区分支，下载源优先 BMCLAPI |
| Fabric | 轻量加载器，会额外拷贝原版 client.jar |
| Quilt | Fabric 分支，使用 `meta.quiltmc.org` 作为元数据来源 |
| OptiFine | 1.14 及以上无头运行 installer，更早版本手工生成 JSON |

## 按需加载器

以下加载器仅在下载源确认返回有效结果后才显示卡片，可能需要等待 10～25 秒：

- **LiteLoader**：数据源单一，速度较慢。
- **Cleanroom**：位于加载器列表底部，列表较长时需滚动才能看到。
- **Legacy Fabric**：支持 Minecraft 1.3.2～1.13.2，1.14 及以上返回空结果。

::: tip 关于按需卡片
底部固定安装条会遮挡视口，按需卡片可能被压到可视区域之外，请向下滚动查看。
:::

## 版本要求

- Minecraft 1.12.2 及更早版本需要 Java 8。
- 这些版本的启动参数必须同时拼接 `minecraftArguments` 与 `arguments.game`，否则会丢失 `--gameDir`。
- Minecraft 26.3 需要 Java 25。

## 配套 API

Fabric API 等配套 Mod 会下载到 `paths.ModsDir(instanceId)`：

- 实例隔离开启时：`versions/<id>/mods`
- 隔离关闭时：`.minecraft/mods`

配套 API 走统一下载器，具备字节级进度与 SHA-1 校验。下载失败会明确上报，不会出现「已安装 API」但目录为空的情况。

Legacy Fabric API 的 `loaders` 标签写作 `ornithe`，筛选时只按游戏版本匹配。

## 整合包依赖

Modrinth `.mrpack` 的 `dependencies` 字段按以下规则处理：

| 依赖 | 处理方式 |
| --- | --- |
| `fabric-loader` / `quilt-loader` | 直接使用字段值 |
| `forge` | 拼接为 `{游戏版本}-{构建号}` |
| `neoforge` | 使用原值 |

安装流程为：加载器安装管线 → 校验版本 JSON → 下载整合包文件。整合包必须开启实例隔离，否则 `versions/<id>/mods` 不会被游戏加载。
