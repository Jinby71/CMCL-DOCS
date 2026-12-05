# 环境配置

本页面向参与开发的读者。使用相关说明见[快速开始](/getting-started)。

## 必备工具

| 工具 | 版本 / 路径 |
| --- | --- |
| .NET SDK | 8.0.425，隔离安装在 `C:\Users\Administrator\.workbuddy\binaries\dotnet\8\dotnet.exe` |
| Windows App SDK | 1.7 |
| 工作负载 | Windows 桌面应用开发 |
| XAML 编译器 | 项目自建 `build/XamlCompilerHost` |
| 打包工具 | WiX v5 |

全局 .NET 10 SDK 的 Roslyn 在当前 Windows 10 环境会触发 CET 致命错误，构建统一使用上面的 .NET 8 路径。

## 工程约定

- 技术栈固定为 WinUI 3 / C# / .NET 8 / XAML / CommunityToolkit 8.4.2。
- 禁用 WPF、WinForms、UWP、Web 与 `Windows.UI.Xaml`。
- 绑定一律使用 `x:Bind`，`DataTemplate` 必须写 `x:DataType`。
- ViewModel 不得引用 `Microsoft.UI.Xaml`。
- UI 更新走 `DispatcherQueue.TryEnqueue()`，失败只丢弃并记录，不降级为原地执行。
- 禁止在 UI 线程调用 `.Result`、`.Wait()`、`Sleep`；`ConfigureAwait(false)` 之后也不得直接写 `[ObservableProperty]`、`ObservableCollection` 或 `NotifyCanExecuteChanged()`。

## 构建与部署

```bash
C:\Users\Administrator\.workbuddy\binaries\dotnet\8\dotnet.exe build CraftMCLauncher.sln -p:Platform=x64 -c Debug
python build/deploy.py
```

部署前先结束运行中的进程，否则会锁定 `dist` 目录中的 DLL：

```powershell
Stop-Process -Name CraftMCLauncher.App
```

`deploy.py` 只同步 Debug 产物到 `dist/CraftMCLauncher`。未明确要求时不生成 MSI，仅执行 deploy。

## 打包

```bash
python build/package-msi.py <版本号>
```

该脚本会先自动 deploy，再调用 WiX v5 生成安装包：

- Codepage 设为 936，perUser 安装
- 内测包带 `-beta` 标记与 `BetaNoticeDlg`
- 产物位于 `installer/output/`

版本号必须递增。当前最新版本为 0.1.5，下一个为 0.1.6。

## GUI 验证

启动、操作与截图必须写在同一条命令中（`build/guismoke.py`）。截图是 1120×760 的客户区截屏，点击坐标与截图 1:1 对应，不加偏移。

窗口宽度超过约 1200 时截图会失败，请只用 1120 与 820 两档。定位控件可用 `build/scanimg.py`。

## 本机命令注意事项

PowerShell 不回显 stdout，需要查看的输出先 `Out-File -Encoding utf8` 落盘再用编辑器读取。`rm -rf`、`Add-Type` 与 COM 实例化在该环境会被拦截。

Git Bash 的 `$TEMP` 与 Windows `Path.GetTempPath()` 不是同一个目录，清理临时文件时需留意。
