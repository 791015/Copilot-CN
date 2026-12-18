<img src="src/icon-preview.png" width="88" alt="珊瑚色的眨眼猫咪图标">

# Copilot-CN · GitHub Copilot 桌面版中文启动器

> If this is the only sentence you can understand, you probably shouldn’t download this translation script. 🤝

Copilot-CN 是一款非官方的 Windows 汉化工具。用它启动 GitHub Copilot，常用菜单、设置、按钮和提示就会显示为简体中文。它使用内置词典替换界面文字，无需翻译 API，也不会改写官方客户端的安装文件。

## 第一次使用

请先在 **64 位 Windows** 上安装官方 GitHub Copilot 桌面客户端。启动器需要 .NET Framework 4.8，无需另装 Node.js 或运行 PowerShell 脚本。

1. 把 `GitHubCopilotCN.exe` 放进一个你有写入权限的文件夹，例如「文档」里的 `Copilot-CN`。如果下载的是压缩包，请先解压。
2. 如果 Copilot 已经打开，请在任务栏右下角的系统托盘中右键单击 Copilot 图标，选择退出。只关闭窗口可能会让它继续在后台运行。
3. 双击 **`GitHubCopilotCN.exe`**。启动器会预填默认安装路径。如果位置不对，点击「浏览」，选择官方客户端的 **`github.exe`**。不要选择安装包、快捷方式或汉化启动器本身。
4. 点击「保存并继续」。阅读本机调试端口提示，确认接受后点击「是」，等待中文界面加载。

找不到 `github.exe` 时，可以右键单击桌面上的官方 GitHub Copilot 快捷方式，选择「打开文件所在的位置」。默认安装路径为 `%LOCALAPPDATA%\Programs\GitHub Copilot\github.exe`。



## 日常使用

| 想做什么 | 如何操作 |
| --- | --- |
| 打开中文版 | 双击 `GitHubCopilotCN.exe`，已保存的路径有效时会跳过路径设置。 |
| 修改安装路径 | 双击同目录的 `GitHubconfig` 快捷方式，或按住 Shift 双击启动器。保存后重新启动中文版。 |
| 更新后又出现英文 | 再次双击启动器，尝试重新加载中文界面。若提示 Copilot 已在运行，请从系统托盘退出后再试。 |
| 切回英文版 | 从系统托盘退出 Copilot，再用官方快捷方式启动。 |
| 换一台电脑 | 在新电脑安装官方客户端，只复制 `GitHubCopilotCN.exe`，首次运行时重新确认路径。 |

## 为什么有时会再次询问路径？

启动器每次都会检查自己所在文件夹里的 `GitHubconfig.txt`。如果文件不存在、内容为空、路径指向的程序已移动，或程序的产品名称与 `GitHub Copilot` 不符，就会打开路径确认窗口。这个判断不需要记录电脑名、硬件编号或启动次数。

保存后，文件夹中会出现两个本机文件。

| 文件 | 用途 |
| --- | --- |
| `GitHubconfig.txt` | 保存官方客户端的完整路径。删除后，下次启动会重新询问。 |
| `GitHubconfig.lnk` | 打开设置窗口的快捷方式。路径配置有效时，即使快捷方式丢失，下次启动也会自动重建。 |

**分享时只发送启动器。** 配置和快捷方式可能包含 Windows 用户名、电脑名或本机路径，请勿上传这两个文件。

## 常见问题

**为什么某些文字仍是英文？**

内置词典只覆盖已收录的界面文字。模型名称、代码、聊天正文和第三方扩展介绍通常保留原文。官方客户端更新后也可能出现新文案。反馈漏译时，请附上客户端版本、操作步骤和已遮挡个人信息的截图。

**为什么无法保存配置？**

确认选中的是官方客户端的 `github.exe`，并把启动器移到当前用户可以写入的文件夹。启动器需要在同一目录创建配置文件和快捷方式。

**如何移除汉化？**

从系统托盘退出 Copilot，删除启动器及上表中的两个本机文件即可。请保留官方客户端的 `github.exe`。


## 下载与验证

从 [Releases](https://github.com/791015/Copilot-CN/releases/latest) 下载 Windows x64 版本的 `GitHubCopilotCN.exe` 和 `SHA256.txt`。程序未进行代码签名。可在下载目录用 PowerShell 运行 `Get-FileHash .\GitHubCopilotCN.exe -Algorithm SHA256`，将结果与校验文件对照。校验值不一致时请勿运行。

## 从源码构建

在装有 .NET Framework 4.8、PowerShell 7 和 Node.js 20 或更高版本的 Windows x64 电脑上，进入仓库根目录运行 `pwsh -File ./build.ps1`。测试通过后，程序和校验文件会写入 `dist` 目录。测试覆盖词典、部分动态文案、代码保护、入口点及内嵌资源，不包含登录或真实客户端交互测试。

提交到 main 或创建拉取请求会触发构建。维护者更新 `src/Launcher.cs` 的程序集版本后，推送对应的版本标签（如 `v2.1.0`）即可触发正式发布。手动运行工作流只构建，不发布。

本项目采用 [MIT 许可证](LICENSE)，与 GitHub 无隶属关系。许可证仅覆盖本项目代码及原创资源，不包含官方客户端。
