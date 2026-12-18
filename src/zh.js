(()=>{
if(location.origin!=='http://tauri.localhost'||window!==top)return;
const dict=new Map(`Show the GitHub Copilot icon in the|显示 GitHub Copilot 图标的位置：
system tray|系统托盘
Configure additional options in|更多设置请查看
New session, Ctrl + N. New chat, Ctrl + Shift + N.|新建会话 Ctrl + N。新建聊天 Ctrl + Shift + N。
Sidebar|侧边栏
Quick links|快捷入口
New|新建
Pull requests|拉取请求
Automations|自动化
Customize|自定义
More|更多
Projects|项目
No projects yet|暂无项目
Sessions|会话
No sessions yet|暂无会话
New session|新建会话
New project|新建项目
New chat|新建聊天
Computer|本机
This computer|此电脑
Chat|聊天
Cloud|云端
Default|默认
Interactive|交互模式
Plan|规划
Autopilot|自动执行
Ask anything or paste a URL. Use / for commands, & sessions, # issues…|提问或粘贴网址。用 / 输入命令，& 引用会话，# 引用议题…
Ask anything or paste a URL. Use / for commands, & for sessions, # for issues…|提问或粘贴网址。用 / 输入命令，& 引用会话，# 引用议题…
GitHub Copilot uses AI. Check for mistakes.|GitHub Copilot 使用 AI，请核实重要信息。
Make Copilot yours|打造你的专属 Copilot
Add MCP servers, skills, plugins, and canvases for the way you work.|按你的工作习惯添加 MCP 服务器、技能、插件和画布。
Not now|暂不设置
Settings|设置
Search|搜索
Toggle sidebar|切换侧边栏
Back|后退
Forward|前进
Configure sessions|配置会话
Share feedback|反馈意见
Send message|发送消息
Set up voice dictation|设置语音输入
Add context & more|添加上下文等
Close dialog|关闭对话框
Sign out|退出登录
Sign in|登录
Cancel|取消
Close|关闭
Save|保存
Add|添加
Done|完成
Delete|删除
Edit|编辑
Remove|移除
Copy|复制
Rename|重命名
Archive|归档
Refresh|刷新
Retry|重试
Open|打开
Open folder|打开文件夹
Open repository|打开仓库
Clone repository|克隆仓库
Create|创建
Learn more|了解更多
Help|帮助
About|关于
Keyboard shortcuts|键盘快捷键
Check for updates|检查更新
Downloading…|下载中…
Restart to update|重启并更新
Install update|安装更新
Quit|退出
Skip to settings content|跳至设置内容
General|常规
Accounts|账户
Themes|主题
Accessibility|辅助功能
Voice dictation|语音输入
Computer Use|电脑操作
Preview|预览
Model providers|模型提供商
Experimental|实验功能
Environments|运行环境
Automatically check for updates|自动检查更新
Check for new versions in the background. When off, you can still check manually at any time.|在后台检查新版本。关闭后仍可随时手动检查。
Storage location|存储位置
Where repositories are stored.|代码仓库的保存位置。
Change location…|更改位置…
Reset to default location|恢复默认位置
Copy path|复制路径
Show in Explorer|在资源管理器中显示
Current theme|当前主题
Customize the app's color palette|自定义应用配色
Change theme|更换主题
Start on system start|开机启动
Automatically launch GitHub Copilot when you log in to your computer.|登录电脑时自动启动 GitHub Copilot。
Show in system tray|在系统托盘中显示
Show the GitHub Copilot icon in the system tray.|在系统托盘中显示 GitHub Copilot 图标。
Keep running when window is closed|关闭窗口后继续运行
When you close the window, keep GitHub Copilot running in the system tray instead of quitting. Sessions keep running in the background.|关闭窗口时将 GitHub Copilot 最小化到系统托盘，会话将在后台继续运行。
Delete chats without confirmation|删除聊天时无需确认
Skip the confirmation dialog when deleting chats.|删除聊天时跳过确认对话框。
Delete My work views without confirmation|删除“我的工作”视图时无需确认
Skip the confirmation dialog when deleting My work views.|删除“我的工作”视图时跳过确认对话框。
Find in workspace position|工作区查找框位置
Position of the find-in-workspace dialog when active.|在工作区中查找时显示对话框的位置。
Top right|右上角
Top left|左上角
Enable sound|开启提示音
Play sounds when a session needs attention and when you dictate.|会话需要你处理或使用语音输入时播放提示音。
Session complete sound|会话完成提示音
Sound when a session's task is complete.|会话任务完成时播放的声音。
Needs input sound|等待输入提示音
Sound when a session needs your input.|会话需要你输入时播放的声音。
Volume|音量
Adjust notification volume.|调整通知音量。
Default model for new sessions|新会话默认模型
Choose whether new sessions use the latest model selected in any session or a preferred model. An organization default can override this setting for Copilot models.|新会话可使用最近选过的模型或指定的首选模型。组织默认值可覆盖 Copilot 模型的此项设置。
Latest used|最近使用
Manage sessions|管理会话
Open the full sessions table to browse, rename, archive, or delete sessions and free up disk space.|打开会话列表，可浏览、重命名、归档或删除会话以释放磁盘空间。
Verbosity|详细程度
Choose how much detail sessions show in the conversation view.|设置对话中显示的详细程度。
Balanced|均衡
Instructions|指令
Preferences that apply to every session across all repositories. Copilot may also load instructions from files on this machine.|适用于所有仓库中的每个会话。Copilot 还可能从本机文件加载指令。
App instructions|应用指令
Editable instructions stored by this app and added to new sessions.|保存在应用中并添加到新会话的可编辑指令。
File-backed instructions|文件指令
These files are discovered by the Copilot runtime and applied when enabled. Edit the source file to change them.|Copilot 自动发现这些文件，启用后应用其中的指令。如需修改，请编辑源文件。
No file-backed instructions were found.|未找到指令文件。
Add 'Made with AI' label to generated images|为生成的图片添加“Made with AI”标签
Applies to newly generated and edited images.|适用于新生成和编辑的图片。
Tool permissions|工具权限
Approve all|全部批准
Manual|手动审批
Assisted|辅助审批
Always-allowed plugin extensions|始终允许的插件扩展
No plugin extensions are always allowed.|尚未设置始终允许的插件扩展。
Mode|模式
Light or dark appearance.|选择浅色或深色外观。
System|跟随系统
Light|浅色
Dark|深色
Terminal appearance|终端外观
Customize the terminal's mode independently from the app.|单独设置终端的外观模式。
Terminal font|终端字体
Set the font used for embedded terminals.|设置内置终端的字体。
Terminal WebGL rendering|终端 WebGL 渲染
Use your graphics card to draw embedded terminals. Turn it off if you see display problems. Changes apply immediately.|使用显卡渲染内置终端。显示异常时可关闭，更改立即生效。
Palettes|配色方案
Configure additional options in Accessibility.|更多选项可在“辅助功能”中设置。
Staff picks|编辑精选
Active|使用中
More palettes|更多配色
Display|显示
Adjust zoom, contrast, cursor behavior, color distinctions, and motion.|调整缩放、对比度、光标行为、颜色区分和动画。
Zoom|缩放
Scale the whole interface for larger text and controls.|缩放整个界面，调整文字和控件大小。
Reduce motion|减少动画
System follows your operating system. Always disables app animations and transitions. Never ignores the system reduced-motion preference.|“跟随系统”使用系统设置。“始终”禁用应用动画和过渡。“从不”忽略系统的减少动画偏好。
Always|始终
Never|从不
High contrast|高对比度
Strengthen text, borders, and controls.|增强文字、边框和控件的对比度。
Color filters|颜色筛选器
Adjust colors for color blindness.|为色觉障碍用户调整颜色。
Configure|配置
Show pointer on hover|悬停时显示手形指针
Use a pointer cursor over buttons and links.|鼠标移到按钮和链接上时显示手形指针。
Show underlines|显示下划线
Make links easier to distinguish from surrounding text.|使链接更容易与周围文字区分。
Differentiate without color|使用颜色以外的方式区分
On|开
Off|关
Notifications|通知
Error duration|错误提示时长
Announcement duration|公告显示时长
Show navigation hint|显示导航提示
Announcements|屏幕阅读器播报
Interaction hints|交互提示
Session activity announcements|会话活动播报
Reasoning|推理
Tool calls|工具调用
Code search|代码搜索
Reading files|读取文件
Creating files|创建文件
Editing files|编辑文件
Input device|输入设备
Choose which microphone Voice dictation should use when recording.|选择语音输入时使用的麦克风。
System default|系统默认
Microphone permissions|麦克风权限
Open preferences|打开偏好设置
Test microphone|测试麦克风
Record a short local sample to check whether Voice dictation can hear the selected input.|在本机录制一小段声音，检查所选设备能否正常输入。
Test mic|测试麦克风
Shortcut|快捷键
Keyboard shortcut to activate voice transcription.|启动语音转写的快捷键。
Push to talk|按住说话
Hold the shortcut to record. Release to stop and transcribe.|按住快捷键录音，松开后停止并转写。
Pause media during voice dictation|语音输入时暂停媒体播放
Pause playing media while voice dictation records and resume it afterward.|录音时暂停媒体播放，结束后恢复。
Transcription models|转写模型
Choose an English-only or multilingual model for private, on-device transcription.|选择英语或多语言模型，在本机私密转写。
Download|下载
Computer Use lets Copilot interact with desktop apps by clicking controls, entering text, and using visual context.|允许 Copilot 根据屏幕内容点击控件、输入文字，与桌面应用交互。
Enable Computer Use|启用电脑操作
Allow sessions to request control of apps and windows when needed.|允许会话在需要时请求控制应用和窗口。
Always allowed apps|始终允许的应用
Apps you always allow can be controlled without asking. Removing an app asks again next time.|始终允许的应用无需确认即可受控。移除后，下次需再次确认。
Apps you always allow will appear here.|始终允许的应用将在这里显示。
No always allowed apps.|暂无始终允许的应用。
Enable Computer Use to use these controls.|启用电脑操作后可使用这些控件。
Enable Browser Use|启用浏览器操作
Allow sessions to control your signed-in Chrome or Edge through the GitHub Copilot extension.|允许会话通过 GitHub Copilot 扩展控制你已登录的 Chrome 或 Edge。
Configured providers|已配置的提供商
Access models from other providers with your own API keys. Keys stay private and go straight to the provider.|使用自己的 API 密钥访问其他提供商的模型。密钥保密，仅直接发送给提供商。
Add provider|添加提供商
API key|API 密钥
Provider|提供商
Model|模型
Experiments|实验项目
Early-access features that may change or be removed. Help shape the product by trying them out and sharing feedback.|抢先体验的功能可能会更改或移除。欢迎试用并反馈意见。
Canvas|画布
Live Markdown File Editor|实时 Markdown 编辑器
Disable PR-based session renaming|禁用根据拉取请求重命名会话
MCP Apps|MCP 应用
Show interactive apps from connected MCP servers in conversations and the side panel.|在对话和侧栏中显示来自已连接 MCP 服务器的交互式应用。
Pele diagrams|Pele 图表
Programatic tool calling|编程式工具调用
Assisted approvals by default|默认使用辅助审批
Assisted approval instructions|辅助审批指令
Refreshing…|刷新中…
Plugins|插件
Skills|技能
Agents|智能体
MCP servers|MCP 服务器
Canvases|画布
Repositories|仓库
All|全部
Installed|已安装
Available|可用
New automation|新建自动化
Create automation|创建自动化
My work|我的工作
Issues|议题
Branches|分支
Files|文件
Changes|更改
Terminal|终端
Open terminal|打开终端
New terminal|新建终端
Filter|筛选
Sort by|排序方式
Today|今天
Yesterday|昨天
Archived|已归档
View all|查看全部
Show more|显示更多
Show less|收起
Loading…|加载中…`.split('\n').map(s=>s.trim().split('|')));
window.__zhObserver?.disconnect();
for(const [k,v] of Object.entries({
 "Copilot Success": "Copilot 成功提示音",
 "Copilot Notification": "Copilot 通知提示音",
 "Connected accounts": "已连接的账户",
 "Repositories use the default account unless changed in repository settings.": "仓库默认使用此账户，可在仓库设置中更改。",
 "Add account": "添加账户",
 "Upgrade Copilot": "升级 Copilot",
 "Upgrade your Copilot plan for higher usage limits, premium models, AI reviews and more.": "升级套餐可享受更高用量上限、高级模型和 AI 代码审查等功能。",
 "Upgrade plan": "升级套餐",
 "Copilot Free": "Copilot 免费版",
 "Chat messages": "聊天消息",
 "Choose when new local sessions ask before running tools. Once a session has started, /permissions manual|assisted|allow-all sets a session-specific override. Managed settings can restrict modes or set a different starting mode without changing this saved preference.": "选择新建本地会话运行工具前何时需要确认。会话启动后可用 /permissions manual、assisted 或 allow-all 单独调整。管理员可以限制模式或指定初始模式，不影响已保存的偏好。",
 "Plugin extensions you always allow. They load without asking in Interactive mode. Use the menu beside Revoke to allow an extension in assisted Autopilot. Revoke one to be asked again.": "始终允许的插件扩展在交互模式下无需确认即可加载。在“撤销”旁的菜单中可允许扩展用于辅助审批的自动执行模式。撤销后会再次询问。",
 "Agent assessment": "智能体评估",
 "Generate and update agent assessments in pull request descriptions. Repositories can override this preference.": "在拉取请求描述中生成并更新智能体评估。仓库可单独覆盖此设置。",
 "Agent merge reply attribution": "智能体合并回复署名",
 "Append a short attribution line to the replies agent merge posts when it resolves review comments, noting they were made automatically by the GitHub Copilot app.": "智能体合并时解决审查评论后，在回复末尾注明由 GitHub Copilot 应用自动生成。",
 "Commit attribution": "提交署名",
 "Include a Co-authored-by trailer in commit messages written by Copilot.": "在 Copilot 撰写的提交信息末尾添加 Co-authored-by 共同作者标记。",
 "Memory": "记忆",
 "Let Copilot store and recall preferences and repository facts. Applies to new and resumed local sessions.": "允许 Copilot 保存并调用偏好和仓库信息。适用于新建和恢复的本地会话。",
 "New sessions remote access": "新会话远程访问",
 "Choose the default remote access for new sessions.": "选择新会话的默认远程访问方式。",
 "Disabled": "已禁用",
 "Remote session history": "远程会话历史",
 "Automatically add sessions updated within this window when an environment connects.": "连接运行环境时，自动添加此时间段内更新的会话。",
 "7 days": "7 天",
 "Default branch prefix": "默认分支前缀",
 "Prefix added to generated branch names. Use %username% for your GitHub login.": "生成分支名称时添加的前缀。%username% 代表你的 GitHub 用户名。",
 "Worktree location": "工作树位置",
 "Store new worktrees under the global storage location.": "将新工作树保存在全局存储位置下。",
 "Global storage": "全局存储",
 "Keep awake": "保持唤醒",
 "Prevent sleep while a session is active. Keep awake for some additional time after a session goes idle.": "会话活跃时阻止电脑休眠，空闲后可继续保持唤醒一段时间。",
 "Keep awake while agent is running": "智能体运行时保持唤醒",
 "Delete sessions without confirmation": "删除会话时无需确认",
 "Skip the confirmation dialog when deleting sessions.": "删除会话时跳过确认对话框。",
 "Archive sessions without confirmation": "归档会话时无需确认",
 "Skip the confirmation dialog when archiving sessions.": "归档会话时跳过确认对话框。",
 "Close terminals without confirmation": "关闭终端时无需确认",
 "Skip the confirmation dialog when closing terminals.": "关闭终端时跳过确认对话框。",
 "Edit messages without confirmation": "编辑消息时无需确认",
 "Skip the confirmation dialog when editing a message rewinds the conversation, which can also restore workspace files.": "编辑消息导致对话回退时跳过确认。回退还可能还原工作区文件。",
 "Retry responses without confirmation": "重试回复时无需确认",
 "Skip the confirmation dialog when retrying a response rewinds the conversation, which can also restore workspace files.": "重试回复导致对话回退时跳过确认。回退还可能还原工作区文件。",
 "Show Copilot CLI Session": "显示 Copilot 命令行会话",
 "Include sessions created by the Copilot CLI in the sidebar. Only sessions from repositories and folders you've added to the app appear. Choose how far back to surface them, or turn this off to hide CLI-created sessions entirely.": "在侧边栏显示通过 Copilot CLI 创建的会话，仅限已添加到应用的仓库和文件夹。可选择显示的时间范围或关闭此功能。",
 "Session cleanup": "会话清理",
 "Automatically archive and delete sessions linked to merged pull requests after they've been inactive. Deleting a session also deletes its workflow runs and can't be undone.": "关联的拉取请求合并后，自动归档和删除长期不活跃的会话。删除会话还会删除工作流运行记录，且无法撤销。",
 "Archive merged sessions": "归档已合并的会话",
 "Move inactive sessions to archive after their pull request has been merged.": "拉取请求合并后，将不活跃的会话移入归档。",
 "Delete archived sessions": "删除已归档会话",
 "Permanently delete archived sessions after this amount of time. This also deletes workflow runs.": "超过指定时间后永久删除已归档的会话及其工作流运行记录。",
 "Choose whether switches show On/Off labels, I/O symbols and whether charts use texture.": "选择开关是否显示开关文字、I/O 符号，以及图表是否使用纹理。",
 "Control which notifications appear and how long they are displayed.": "控制通知类型和显示时长。",
 "Problems that require immediate attention.": "需要立即处理的问题。",
 "10 seconds": "10 秒",
 "Updates that don't require immediate attention.": "无需立即处理的更新。",
 "5 seconds": "5 秒",
 "Display a tip about using F6 after multiple Tab key presses.": "连续按多次 Tab 键后提示可使用 F6。",
 "Control what content is announced by a screen reader.": "控制屏幕阅读器播报的内容。",
 "Announce keys to press for atypical interactions.": "为非常规操作播报所需按键。",
 "Set what types of Copilot activity are announced.": "设置需要播报的 Copilot 活动类型。",
 "Reasoning announcements": "推理播报",
 "Tool calls announcements": "工具调用播报",
 "Code search announcements": "代码搜索播报",
 "Reading files announcements": "读取文件播报",
 "Creating files announcements": "创建文件播报",
 "Editing files announcements": "编辑文件播报",
 "Running CLI commands": "运行命令行指令",
 "Running CLI commands announcements": "运行命令行指令播报",
 "CLI commands finish running": "命令行指令执行完毕",
 "CLI commands finish running announcements": "命令执行完毕播报",
 "Changing models and agents": "切换模型和智能体",
 "Changing models and agents announcements": "切换模型和智能体播报",
 "Compacting the conversation": "压缩对话",
 "Compacting the conversation announcements": "压缩对话播报",
 "Keyboard": "键盘",
 "Control whether the app responds to keyboard shortcuts.": "设置应用是否响应快捷键。",
 "Use keyboard shortcuts": "使用键盘快捷键",
 "Enable or disable all keyboard shortcuts.": "启用或禁用所有快捷键。",
 "Cycle agent modes with": "循环切换智能体模式，使用",
 "Sets Copilot to Interactive, Plan, or Autopilot. Requires Use keyboard shortcuts enabled.": "在交互、规划和自动执行之间切换。需启用键盘快捷键。",
 "Cycle agent modes with Shift + Tab": "用 Shift + Tab 切换智能体模式",
 "View and remap shortcuts for every command.": "查看并重新分配各命令的快捷键。",
 "Command palette": "命令面板",
 "or": "或",
 "Find in file": "在文件中查找",
 "Find next match": "查找下一处",
 "Find previous match": "查找上一处",
 "Open settings": "打开设置",
 "View keyboard shortcuts": "查看快捷键",
 "Go to session by number": "按编号跳转到会话",
 "Next unread session": "下一个未读会话",
 "Quote selection": "引用选中内容",
 "Copy selection": "复制选中内容",
 "Add widget": "添加小组件",
 "Add repositories": "添加仓库",
 "Save widget repositories": "保存小组件仓库",
 "Navigation": "导航",
 "1 action without shortcut": "1 个操作未分配快捷键",
 "Go back": "后退",
 "Go forward": "前进",
 "Previous session": "上一个会话",
 "Next session": "下一个会话",
 "Previous region": "上一区域",
 "Next region": "下一区域",
 "Go to selection actions": "转到选区操作",
 "Collapse or expand thinking": "收起或展开思考过程",
 "Expand tables": "展开表格",
 "Assign…": "分配…",
 "Previous artifact": "上一个产物",
 "Next artifact": "下一个产物",
 "Older version": "较早版本",
 "Newer version": "较新版本",
 "Toggle file edits panel": "切换文件编辑面板",
 "Toggle panel": "切换面板",
 "Toggle file tree": "切换文件树",
 "Maximize or restore panel": "最大化或还原面板",
 "Go to review changes": "转到更改审查",
 "Go to pull request overview": "转到拉取请求概览",
 "Open plan panel": "打开规划面板",
 "Open or cycle terminal": "打开或切换终端",
 "Collapse all diff files": "折叠所有差异文件",
 "Sessions and projects": "会话与项目",
 "Go to file": "转到文件",
 "Run or stop current session": "运行或停止当前会话",
 "Previous prompt": "上一条提示词",
 "Next prompt": "下一条提示词",
 "Open model and reasoning": "打开模型和推理设置",
 "Show usage popover": "显示用量浮窗",
 "Cycle through composer modes": "切换输入模式",
 "Decrease reasoning effort": "降低推理强度",
 "Increase reasoning effort": "提高推理强度",
 "Tabs": "标签页",
 "New tab": "新建标签页",
 "Switch to panel tab by number": "按编号切换面板标签页",
 "Previous tab": "上一标签页",
 "Next tab": "下一标签页",
 "Close tab": "关闭标签页",
 "Split right": "向右拆分",
 "Split down": "向下拆分",
 "Browser": "浏览器",
 "Toggle Pick & Polish": "切换选取与优化",
 "Capture screenshot": "截取屏幕",
 "Open pull request review": "打开拉取请求审查",
 "Comments": "评论",
 "Submit comment": "提交评论",
 "Quote reply": "引用回复",
 "Attach selection to prompt": "将选中内容附加到提示词",
 "Add comment": "添加评论",
 "Activate voice transcription": "启动语音转写",
 "Conversation transcript": "对话记录",
 "Adjust how conversation content behaves with screen readers.": "调整屏幕阅读器读取对话内容的方式。",
 "Stabilize transcript for screen readers": "稳定屏幕阅读器的对话位置",
 "Turn this on if your screen reader jumps to new content while a response streams. It keeps earlier messages stable and can use more memory in long conversations.": "如果生成回复时屏幕阅读器跳到新内容，请开启此项。较早的消息会保持稳定，长对话可能占用更多内存。",
 "Nemotron 3 (English)": "Nemotron 3（英语）",
 "Nemotron 3.5 (Multilingual)": "Nemotron 3.5（多语言）",
 "Checking Computer Use status.": "正在检查电脑操作状态。",
 "Checking Browser Use status.": "正在检查浏览器操作状态。",
 "Model provider status checked: 1 connected.": "模型提供商状态",
 "Use one windowed Live editor with preview-first loading for a responsive Markdown file editing experience. Reopen the file after changing this setting.": "使用独立窗口中的实时编辑器，优先加载预览，加快 Markdown 编辑响应。更改后请重新打开文件。",
 "Stop the app from renaming existing sessions when a pull request is created or its title changes. Titles supplied by remote hosts such as copilotd still apply.": "创建拉取请求或修改其标题时，不自动重命名已有会话。仍使用 copilotd 等远程主机提供的标题。",
 "Render Mermaid diagrams with Pele in chat and file previews.": "在聊天和文件预览中使用 Pele 渲染 Mermaid 图表。",
 "When enabled, Copilot SDK sessions offer a `run_program` tool that runs a sandboxed JavaScript program to call other tools and return a reduced result, instead of making each call separately, and the system prompt explains when to use it. Tool calls inside a program keep their normal permissions. Replaces model-hosted programmatic tool calling. Applies to new and resumed sessions.": "启用后，Copilot SDK 会话可用 run_program 在沙盒中运行 JavaScript，批量调用工具并返回精简结果。各工具权限保持不变。此功能取代模型托管的编程式调用，适用于新建和恢复的会话。",
 "Set Assisted as the default for new local sessions once. You can choose another default afterward in Settings > Sessions > Tool permissions. Existing sessions are unchanged.": "将新本地会话的默认审批方式设为辅助审批。之后可在设置中的会话工具权限里修改。已有会话不受影响。",
 "Add personal guidance for how Assisted reviews tool calls in local sessions. Changes apply when a session starts.": "为本地会话中工具调用的辅助审批添加个人指引。启动会话时生效。",
 "WSL hosts": "WSL 主机",
 "Discover WSL distributions and create sessions inside them.": "发现 WSL 发行版并在其中创建会话。",
 "Remote control": "远程控制",
 "Control local sessions from another device.": "从其他设备控制本地会话。",
 "Models": "模型",
 "Windows ML local models": "Windows ML 本地模型",
 "Download and run Windows ML models on this device.": "在此设备上下载并运行 Windows ML 模型。",
 "Local model auto routing": "自动分配本地模型",
 "Let Auto route turns to supported on-device models. Takes effect for sessions you start after turning this on. Local models may not use the same safety filters as GitHub Copilot-provided models and may be more susceptible to malicious instructions, especially when actions are automatically approved.": "允许自动模式将请求分配给受支持的本地模型，仅对之后启动的会话生效。本地模型的安全过滤可能不同，更容易受恶意指令影响，尤其是在自动批准操作时。",
 "Azure DevOps integration": "集成 Azure DevOps",
 "Connect to Azure DevOps repositories, make code changes, and view, create, and manage pull requests.": "连接 Azure DevOps 仓库、修改代码，以及查看、创建和管理拉取请求。",
 "Quiet marketplace notifications": "减少市场通知",
 "Show marketplace catalog status in Customize instead of as notifications.": "在自定义页面显示市场目录状态，免发通知。",
 "Use bundled git": "使用内置 Git",
 "Use the git binary shipped with the app instead of the system-installed one. Falls back to your system git when off.": "使用应用附带的 Git。关闭后使用系统安装的 Git。",
 "Companion device integration": "配套设备集成",
 "Connect supported companion devices to navigate sessions, use voice input, and control integrations.": "连接支持的配套设备，用于会话导航、语音输入和控制集成功能。",
 "WebView2 crash dump metadata": "WebView2 崩溃转储元数据",
 "When the app's WebView2 browser or renderer process fails, look for the local crash dump WebView2 wrote and add its report ID and size to the crash report. The dump itself stays on this device and is never uploaded.": "WebView2 浏览器或渲染进程崩溃时，查找本地转储文件，将报告编号和大小加入崩溃报告。转储文件仅保存在本机，绝不上传。",
 "Issues and pull requests": "议题与拉取请求",
 "Board view": "看板视图",
 "Add a board layout to My Work that groups the current view's issues and pull requests into Backlog, Active, Needs attention, and Done columns derived from their state and linked session activity.": "在“我的工作”中增加看板，根据状态和关联会话活动，将议题与拉取请求分为待办、进行中、需关注和已完成。",
 "Dashboards": "仪表板",
 "Create dashboards with configurable widgets for issues, pull requests, repository activity, and automations. Arrange and resize widgets in columns, and refine supported filters with Copilot.": "为议题、拉取请求、仓库活动和自动化创建仪表板。可分栏排列组件、调整大小，并用 Copilot 优化筛选条件。",
 "Other": "其他",
 "Impeccable design skill": "Impeccable 设计技能",
 "Adds /impeccable, a frontend design and UI-craft skill by Paul Bakaus (impeccable.style), bundled under Apache-2.0. Its optional automation scripts need Node 18+ on your PATH; without Node the agent falls back to the design guidance alone.": "引入 Paul Bakaus 的前端与界面设计技能 /impeccable（impeccable.style，Apache-2.0 许可）。可选自动化脚本需要 PATH 中的 Node 18 或更高版本，否则仅使用设计指引。",
 "Customize resources from GitHub": "从 GitHub 自定义资源",
 "Search for, add and manage MCP servers, Skills and plugins from GitHub in Customize.": "在自定义页面搜索、添加和管理来自 GitHub 的 MCP 服务器、技能和插件。",
 "Visual refresh": "界面焕新",
 "Draw menus, popovers, dialogs, toasts and the composer with a thin solid edge and layered shadows. In GitHub Dark, also make them lighter than the page so they sit above it. GitHub Light, Dark and Dark dimmed only.": "为菜单、浮窗、对话框、通知和输入框添加细边框和分层阴影。深色模式下还会提亮浮层。仅适用于 GitHub 浅色、深色和柔和深色主题。",
 "Minimal composer": "精简输入框",
 "Write in a one-line box with the session's settings in a row below it, and edit a sent prompt in place, where it was sent. Long prompts fold to their first lines.": "使用单行输入框，下方显示会话设置。可原地编辑已发送的提示词，长提示词默认折叠。",
 "AI secret detection": "AI 敏感信息检测",
 "Run the purpose-built secret detection model in /security-review alongside the LLM review. Finds credentials without recognizable token formats, including passwords.": "在 /security-review 中同时使用专用检测模型和大语言模型审查，查找密码等没有固定格式的凭据。",
 "Model and reasoning:": "模型和推理：",
 "Choose a preferred model": "选择首选模型",
 "Choose when new local sessions ask before running tools. Once a session has started,": "设置新建本地会话在运行工具前何时需要确认。会话开始后，使用",
 "sets a session-specific override. Managed settings can restrict modes or set a different starting mode without changing this saved preference.": "可单独调整当前会话。管理员可限制模式或指定初始模式，不影响已保存的偏好。",
 "Include a": "在 Copilot 编写的提交信息末尾添加",
 "trailer in commit messages written by Copilot.": "共同作者标记。",
 "Prefix added to generated branch names. Use": "生成分支名称时添加的前缀。使用",
 "for your GitHub login.": "代表你的 GitHub 用户名。",
 "Store new worktrees under the": "将新工作树保存在",
 "global storage location": "全局存储位置",
 "Example:": "示例：",
 "action": "个操作",
 "actions": "个操作",
 "without shortcut": "未分配快捷键",
 "Custom endpoint": "自定义接口",
 "Any OpenAI-compatible HTTP endpoint (vLLM, OpenRouter, fine-tune, etc.).": "任何兼容 OpenAI 的 HTTP 接口（如 vLLM、OpenRouter 或微调模型）。",
 "Run a model from the Azure ML registry on your own hardware with full acceleration.": "在本机硬件上使用完整加速能力运行 Azure ML 注册表中的模型。",
 "Hosted Claude models over the Messages API.": "通过 Messages API 使用托管的 Claude 模型。",
 "Service deployments via your resource host, API version, and per-model deployment names.": "使用资源主机、API 版本和各模型部署名称连接服务。",
 "Local runtime with no API key, over an OpenAI-compatible endpoint.": "通过兼容 OpenAI 的接口连接本地运行环境，无需 API 密钥。",
 "OpenAI-compatible endpoints. Defaults to the Responses API for GPT-5.": "兼容 OpenAI 的接口。GPT-5 默认使用 Responses API。",
 "Ollama (local)": "Ollama（本地）",
 "Local runtime with no API key, over the OpenAI-compatible /v1 endpoint.": "通过兼容 OpenAI 的 /v1 接口连接本地运行环境，无需 API 密钥。",
 "Hosted models over the Chat Completions API.": "通过 Chat Completions API 使用托管模型。",
 "Add Custom endpoint": "添加自定义接口",
 "Display name": "显示名称",
 "Include the OpenAI-compatible root, e.g. \"https://api.openai.com/v1\" or \"https://api.together.xyz/v1\".": "填写兼容 OpenAI 的根地址，如 https://api.openai.com/v1 或 https://api.together.xyz/v1。",
 "Wire API": "接口协议",
 "Pick the wire format this endpoint speaks. Most OpenAI-compatible gateways are Chat Completions; OpenAI's own GPT-5 series uses Responses. Per-model overrides can refine this.": "选择接口使用的协议。大多数兼容 OpenAI 的网关使用 Chat Completions，OpenAI 的 GPT-5 系列使用 Responses。可为各模型单独设置。",
 "(optional)": "（选填）",
 "Leave blank if your endpoint doesn't require auth. Stored in your OS keychain.": "无需身份验证时可留空。密钥保存在操作系统的密钥链中。",
 "Custom headers (JSON)": "自定义请求头（JSON）",
 "Object of additional HTTP headers, e.g. {\"X-Org\": \"acme\"}.": "额外的 HTTP 请求头对象，如 {\"X-Org\": \"acme\"}。",
 "Step-by-step collaboration": "分步协作",
 "Plan first, execute when ready": "先制定计划，准备好后执行",
 "End-to-end execution without interruption": "自动连续执行整个任务",
 "Connect apps": "连接应用",
 "Session…": "会话…",
 "Add from OneDrive…": "从 OneDrive 添加…",
 "Files…": "文件…",
 "Folder…": "文件夹…",
 "Group by": "分组方式",
 "Last activity": "最近活动",
 "Filters": "筛选条件",
 "Status": "状态",
 "PR": "拉取请求",
 "Origin": "来源",
 "Reset filters": "重置筛选条件",
 "Collapse all": "全部折叠",
 "Mark all as read": "全部标为已读",
 "Chat messages used:": "聊天消息已用：",
 "Manage accounts": "管理账户",
 "Theme": "主题",
 "Health check": "运行状况检查",
 "Help center": "帮助中心",
 "Path": "路径",
 "Copy session ID": "复制会话编号",
 "session": "会话",
 "Session": "会话",
 "Rename session": "重命名会话",
 "Delete session": "删除会话",
 "used": "已用",
 "AI credits": "AI 点数",
 "Tokens": "令牌",
 "Sent to model": "发送给模型",
 "cached)": "已缓存）",
 "Received from model": "模型返回",
 "Context": "上下文",
 "Compact conversation": "压缩对话",
 "View usage and plan…": "查看用量和套餐…",
 "Reasoning level": "推理强度",
 "Use default": "使用默认值",
 "Manage models": "管理模型",
 "More options": "更多选项",
 "Run locally": "在本机运行",
 "Search models": "搜索模型",
 "View details": "查看详情",
 "Add files…": "添加文件…",
 "Permissions": "权限",
 "Open folder…": "打开文件夹…",
 "New project…": "新建项目…",
 "Add local folder": "添加本地文件夹",
 "Clone a repository": "克隆仓库",
 "Select folder": "选择文件夹",
 "Sign out of GitHub": "退出 GitHub",
 "Sign in to GitHub": "登录 GitHub",
 "Connected": "已连接",
 "Disconnected": "已断开",
 "Refresh now": "立即刷新",
 "Checking for updates…": "正在检查更新…",
 "Restart now": "立即重启",
 "Update available": "有可用更新",
 "Restart": "重启",
 "Install and restart": "安装并重启",
 "You're up to date": "已是最新版本",
 "Check for updates…": "检查更新…",
 "Send feedback": "发送反馈",
 "New issue": "新建议题",
 "Create issue": "创建议题",
 "Create pull request": "创建拉取请求",
 "Open pull request": "打开拉取请求",
 "Add project": "添加项目",
 "Archived sessions": "已归档会话",
 "Session options": "会话选项",
 "All projects": "全部项目",
 "Last updated": "最近更新",
 "Last 7 days": "最近 7 天",
 "Last 30 days": "最近 30 天",
 "This week": "本周",
 "Last week": "上周",
 "Older": "更早",
 "Open sessions": "打开会话",
 "No matching sessions": "没有匹配的会话",
 "No matching results": "没有匹配结果",
 "Search sessions…": "搜索会话…",
 "Search for files…": "搜索文件…",
 "View all sessions": "查看所有会话",
 "New conversation": "新建对话",
 "Open in new tab": "在新标签页打开",
 "Close other tabs": "关闭其他标签页",
 "Close all tabs": "关闭所有标签页",
 "Copy path": "复制路径",
 "Copy relative path": "复制相对路径",
 "New file": "新建文件",
 "New folder": "新建文件夹",
 "Save as…": "另存为…",
 "Word wrap": "自动换行",
 "Show hidden files": "显示隐藏文件",
 "Recent projects": "最近的项目",
 "Add MCP server": "添加 MCP 服务器",
 "Add skill": "添加技能",
 "Add plugin": "添加插件",
 "Marketplace": "扩展市场",
 "Discover": "发现",
 "Browse all": "浏览全部",
 "Featured": "精选",
 "Popular": "热门",
 "By GitHub": "由 GitHub 提供",
 "Search skills…": "搜索技能…",
 "Add to project": "添加到项目",
 "Learn more about Copilot": "了解 Copilot",
 "Open settings…": "打开设置…",
 "Account": "账户",
 "Notifications settings": "通知设置",
 "Authentication": "身份验证",
 "Advanced": "高级",
 "Global": "全局",
 "Workspace": "工作区",
 "Appearance": "外观",
 "Language": "语言",
 "System theme": "系统主题",
 "Light theme": "浅色主题",
 "Dark theme": "深色主题",
 "No changes": "没有更改",
 "Show diff": "显示差异",
 "Commit": "提交",
 "Push": "推送",
 "Pull": "拉取",
 "Sync": "同步",
 "Branches and tags": "分支与标签",
 "Create branch": "创建分支",
 "Current branch": "当前分支",
 "Compare changes": "比较更改",
 "Uncommitted changes": "未提交的更改",
 "Review changes": "审查更改",
 "Accept": "接受",
 "Accept all": "全部接受",
 "Reject all": "全部拒绝",
 "Approve once": "批准一次",
 "Allow all": "全部允许",
 "Always allow in this session": "在此会话中始终允许",
 "Ask every time": "每次询问",
 "Ask before running": "运行前询问",
 "Read only": "只读",
 "Full access": "完全访问",
 "Ask a question": "提问",
 "Start a new session": "开始新会话",
 "Stop generating": "停止生成",
 "Show reasoning": "显示推理",
 "Hide reasoning": "隐藏推理",
 "Thinking": "思考中",
 "Try again": "重试",
 "Something went wrong": "出现错误",
 "Connection failed": "连接失败",
 "Offline": "离线",
 "Online": "在线",
 "Ready": "就绪",
 "Dismiss": "关闭提示",
 "Chats": "聊天",
 "Standard": "标准",
 "Copilot Fusion · Standard": "Copilot Fusion · 标准",
 "Message sent, starting new chat": "消息已发送，正在开始新聊天",
 "Ask anything. Use / for commands or & for sessions…": "输入问题。用 / 输入命令，& 引用会话…",
 "Ask anything…": "输入问题…",
 "Ask anything": "输入问题",
 "Ask a follow-up…": "继续提问…",
 "Edit sidebar...": "编辑侧边栏…",
 "Personal": "个人",
 "Shared": "共享",
 "Dreaming": "记忆整理",
 "Set up automations": "设置自动化",
 "Use agents to handle recurring work on a cadence you choose or triggered by events. You can start from scratch or turn an existing agent skill into an automation.": "让智能体按设定的周期或触发事件处理重复工作。可从头创建，也可将已有技能转为自动化任务。",
 "Automation goal": "自动化目标",
 "Describe what this automation should do. Type / for skills…": "描述自动化任务。输入 / 选择技能…",
 "The agent will help you design your automation in a chat.": "智能体会通过对话帮你设计自动化任务。",
 "Issue triage": "议题分类",
 "Daily": "每天",
 "Weekly": "每周",
 "Monthly": "每月",
 "Review the latest GitHub issues and propose priorities and owners.": "审阅最新的 GitHub 议题，建议优先级和负责人。",
 "Changelog draft": "更新日志草稿",
 "Summarize key merged PRs this week into a release-note draft.": "汇总本周合并的重要拉取请求，起草发布说明。",
 "Repo audit": "仓库审查",
 "Audit open PRs and identify blockers or risky changes.": "审查未关闭的拉取请求，识别阻碍和高风险更改。",
 "Telemetry review": "遥测审查",
 "Review a PR for user-facing changes and suggest required telemetry events and properties.": "审查拉取请求中影响用户的更改，建议需要采集的遥测事件与属性。",
 "Performance improvements": "性能优化",
 "Identify 10 performance improvements, then open a PR for the highest-impact, lowest-effort one.": "找出 10 项性能优化机会，为收益大、工作量小的一项创建拉取请求。",
 "Accessibility audit": "无障碍审查",
 "Review PRs merged yesterday and summarize any accessibility issues.": "检查昨天合并的拉取请求，汇总无障碍问题。",
 "Cost tips": "节省费用建议",
 "Get personalized tips to reduce token usage and cost.": "获取减少令牌用量和降低费用的个性化建议。",
 "Turn an existing agent skill into an automation.": "将已有的智能体技能转为自动化任务。",
 "Personal skills": "个人技能",
 "No GitHub repositories yet": "暂无 GitHub 仓库",
 "Add a GitHub repository to see issues and pull requests here.": "添加 GitHub 仓库后，即可在此查看议题和拉取请求。",
 "Add GitHub repository": "添加 GitHub 仓库",
 "Browse": "浏览",
 "All types": "所有类型",
 "Loading resources from GitHub": "正在从 GitHub 加载资源",
 "Editor’s picks": "编辑精选",
 "Standout ways to customize Copilot.": "精选 Copilot 自定义方案。",
 "Build": "构建",
 "Review": "审查",
 "Test": "测试",
 "Ship": "发布",
 "Monitor": "监控",
 "Design": "设计",
 "Knowledge": "知识",
 "Data": "数据",
 "Communication": "沟通",
 "Verified by GitHub": "通过 GitHub 验证",
 "Verified": "已验证",
 "GitHub verified.": "已通过 GitHub 验证。",
 "MCP Servers": "MCP 服务器",
 "MCP Servers ·": "MCP 服务器 ·",
 "Connect": "连接",
 "Disconnect": "断开连接",
 "Install": "安装",
 "Uninstall": "卸载",
 "Search MCP servers, plugins, skills and more…": "搜索 MCP 服务器、插件、技能等…",
 "Report a bug or suggest a feature": "报告问题或建议新功能",
 "This will be posted as a public GitHub issue.": "反馈将作为公开议题发布到 GitHub。",
 "A speech-to-text model is required to record. Download one from voice settings to get started.": "录音需要语音转文字模型，请先在语音设置中下载。",
 "Open voice settings": "打开语音设置",
 "Resets monthly. Each request costs its model’s multiplier toward your allowance.": "额度每月重置，每次请求按模型倍率扣除额度。",
 "Allow desktop apps to access your microphone in Settings.": "请在系统设置中允许桌面应用使用麦克风。",
 "Provided by the GitHub account": "由 GitHub 账户提供",
 "on github.com.": "（github.com）",
 "Not installed": "未安装",
 "Preview:": "预览：",
 "Close Terminal": "关闭终端",
 "Scroll tabs left": "向左滚动标签页",
 "Scroll tabs right": "向右滚动标签页",
 "Add tab": "添加标签页",
 "Copy user message": "复制用户消息",
 "Edit message": "编辑消息",
 "Bookmark to timeline": "添加到时间线书签",
 "Copy assistant message": "复制助手消息",
 "Response details, more info": "查看回复详情",
 "More response actions": "更多回复操作",
 "Scroll to bottom": "滚动到底部",
 "just now": "刚刚",
 "Sent": "已发送",
 "Stop": "停止",
 "Continue": "继续",
 "Select model": "选择模型",
 "Reasoning effort": "推理强度",
 "Low": "低",
 "Medium": "中",
 "High": "高",
 "Auto": "自动",
 "Recent": "最近",
 "More models": "更多模型",
 "All models": "所有模型",
 "Recommended": "推荐",
 "Other models": "其他模型",
 "New window": "新建窗口",
 "Open in new window": "在新窗口中打开",
 "Open in browser": "在浏览器中打开",
 "Copy link": "复制链接",
 "Pin": "置顶",
 "Unpin": "取消置顶",
 "Mark as unread": "标为未读",
 "Mark as read": "标为已读",
 "Duplicate": "创建副本",
 "Move to project": "移至项目",
 "Filter sessions": "筛选会话",
 "All sessions": "全部会话",
 "Show archived": "显示已归档",
 "Newest first": "最新优先",
 "Oldest first": "最早优先",
 "Add files": "添加文件",
 "Add context": "添加上下文",
 "Attach files": "附加文件",
 "Open in Explorer": "在资源管理器中打开",
 "Open in terminal": "在终端中打开",
 "Choose folder": "选择文件夹",
 "Local": "本地",
 "Remote": "远程",
 "Create repository": "创建仓库",
 "Search repositories": "搜索仓库",
 "Search…": "搜索…",
 "Search...": "搜索…",
 "Search models…": "搜索模型…",
 "Clear": "清除",
 "Clear search": "清空搜索",
 "Reset": "重置",
 "Reset to default": "恢复默认值",
 "Enabled": "已启用",
 "Enable": "启用",
 "Disable": "禁用",
 "Update": "更新",
 "Usage": "用量",
 "Manage": "管理",
 "Manage account": "管理账户",
 "Switch account": "切换账户",
 "View profile": "查看个人资料",
 "View on GitHub": "在 GitHub 上查看",
 "Learn more…": "了解更多…",
 "Feedback": "反馈",
 "Release notes": "更新说明",
 "What's new": "更新内容",
 "Documentation": "文档",
 "Privacy": "隐私",
 "Terms of service": "服务条款",
 "View logs": "查看日志",
 "Next": "下一步",
 "Previous": "上一步",
 "Apply": "应用",
 "Confirm": "确认",
 "Allow": "允许",
 "Deny": "拒绝",
 "Allow once": "允许一次",
 "Always allow": "始终允许",
 "Revoke": "撤销",
 "Approve": "批准",
 "Reject": "拒绝",
 "Skip": "跳过",
 "Run": "运行",
 "In progress": "进行中",
 "Completed": "已完成",
 "Failed": "失败",
 "Pending": "等待中",
 "Running": "运行中",
 "Paused": "已暂停",
 "None": "无",
 "Name": "名称",
 "Description": "说明",
 "Type": "类型",
 "Location": "位置",
 "Branch": "分支",
 "Repository": "仓库",
 "Environment": "运行环境",
 "Provider name": "提供商名称",
 "Base URL": "基础网址",
 "Model ID": "模型标识",
 "API type": "接口类型",
 "API Key": "API 密钥",
 "Add model": "添加模型",
 "Save changes": "保存更改",
 "Discard": "放弃",
 "Undo": "撤销",
 "Redo": "重做",
 "Select all": "全选",
 "Paste": "粘贴",
 "Cut": "剪切",
 "Select": "选择",
 "Show": "显示",
 "Hide": "隐藏",
 "Expand": "展开",
 "Collapse": "折叠",
 "Open file": "打开文件",
 "Open link": "打开链接",
 "Copy code": "复制代码",
 "Copy message": "复制消息",
 "Copy to clipboard": "复制到剪贴板",
 "Copied!": "已复制",
 "Thinking…": "思考中…",
 "Working…": "处理中…",
 "Connecting…": "连接中…",
 "Loading": "加载中",
 "Search results": "搜索结果",
 "No results found": "未找到结果",
 "No results": "无结果",
 "Select a repository": "选择仓库",
 "Add repository": "添加仓库",
 "Local folder": "本地文件夹",
 "Folder": "文件夹",
 "Sign in with GitHub": "使用 GitHub 登录"
}))dict.set(k,v);
dict.set('Use agents to handle recurring work on a cadence you choose or triggered by events.','让智能体按设定的周期或触发事件处理重复工作。');
dict.set('You can start from scratch or turn an existing agent skill into an automation.','可从头创建，也可将已有技能转为自动化任务。');
dict.set('cached','已缓存');
const skip='pre,code,kbd,script,style,textarea,input,[contenteditable=true],[role=textbox],[role=log],.monaco-editor,.xterm,.markdown-body,[data-message-id],[class*=markdown],[class*=session-row],[data-role=user],[data-role=assistant],[data-testid=conversation-message-row]';
function lookup(s){
 if(dict.has(s))return dict.get(s);
 if(/^Downloading update — /.test(s))return s.replace('Downloading update','正在下载更新').replace(' of ',' / ');
 if(/^Not installed · /.test(s))return s.replace('Not installed','未安装');
 if(/^Provided by the GitHub account @.+ on github.com\.$/.test(s))return s.replace('Provided by the GitHub account','提供此服务的 GitHub 账户为').replace(' on github.com.','（github.com）');
 if(/^Released [\d-]+ \(UTC\). Marked New for seven days after release\.$/.test(s))return s.replace('Released ','发布于 ').replace('. Marked New for seven days after release.','，发布后七天内显示新标记。');
  if(/^\d+[smhdw] ago · /.test(s))return s.replace(/^\d+[smhdw] ago/,v=>lookup(v));
 if(/^Chat messages used: /.test(s))return s.replace('Chat messages used:','聊天消息已用：');
 if(/^<?[\d.]+% used$/.test(s))return '已用 '+s.split(' ')[0];
 if(/^[\d.]+ AI credits$/.test(s))return s.replace('AI credits','AI 点数');
 if(/^\([\d.]+[KM]? cached\)$/.test(s))return s.replace('(','（已缓存 ').replace(' cached)','）');
 if(/^Add (Anthropic|Azure OpenAI|Microsoft Foundry|Foundry Local|Ollama|OpenAI|Windows ML)/.test(s))return s.replace('Add ','添加 ');
 const age=s.match(/^(\d+)([smhdw]) ago$/);if(age)return age[1]+({s:' 秒',m:' 分钟',h:' 小时',d:' 天',w:' 周'})[age[2]]+'前';
 const duration=s.match(/^(\d+) (seconds?|minutes?|hours?|days?|weeks?|months?)$/);if(duration)return duration[1]+' '+({second:'秒',minute:'分钟',hour:'小时',day:'天',week:'周',month:'个月'})[duration[2].replace(/s$/,'')];
 if(/^\(?resets in \d+d/i.test(s))return s.replace(/resets in (\d+)d/i,'$1 天后重置');
 if(/^Preview: /.test(s))return s.replace('Preview:','预览：');
 if(/^(Skills|Plugins|Agents|MCP Servers) ·/.test(s))return s.replace(/^[^·]+/,v=>dict.get(v.trim())+' ');
 if(s.includes(', Ctrl + ')&&dict.has(s.split(', Ctrl + ')[0]))return s.replace(/^[^,]+/,v=>dict.get(v));
}
function translate(n){
 const e=n.parentElement,s=n.data.trim();
 if(!e||!s||s.length>1000)return;
  if(e.matches('h2.sr-only,.sr-only')&&/^(You said: |Copilot said: |Session: )/.test(s)){n.data=n.data.replace(/^You said: /,'你说：').replace(/^Copilot said: /,'Copilot 回复：').replace(/^Session: /,'会话：');return}
 let t=lookup(s);
 if((s==='Plan'||s==='规划')&&/Tokens|令牌|AI credits|AI 点数/.test(e.closest('[role=dialog],[role=tooltip]')?.textContent||'')&&!e.closest('[role=dialog]:has(nav)'))t='套餐';
 if(!t&&s.startsWith('Copilot Fusion selected ')&&e.closest('[data-testid=model-change-notice]'))t=s.replace('Copilot Fusion selected ','Copilot Fusion 选择了 ').replace(' because it was the best choice out of the models available in your plan.','，这是你当前套餐可用模型中的最佳选择。');
 if(!t||e.closest('pre,code,kbd,script,style,textarea,input,[contenteditable=true],.monaco-editor,.xterm,.markdown-body,[class*=markdown]'))return;
 if(e.closest(skip)&&!e.closest('button[aria-label*="show timestamp"],[role=tooltip],[data-testid=model-change-notice]'))return;
 if(e.closest('[class*="group/sidebar"]')&&!e.closest('nav,#sidebar-group-quick-chats')&&!['Sessions','No sessions yet','Projects','No projects yet'].includes(s))return;
 if(e.closest('[role=treeitem]:not([aria-disabled=true])')&&!e.closest('#sidebar-group-quick-chats'))return;
 if(e.closest('[class*=transcript],article,[data-testid*=message]')&&!e.closest('button,[role=dialog],[role=tooltip],[data-testid=model-change-notice],.pointer-events-none')&&!s.startsWith('Ask anything'))return;
 if(t!==s)n.data=n.data.replace(s,()=>t)
}
function attrs(el){
 for(const k of ['placeholder','title','data-placeholder']){
 const v=el.getAttribute(k);if(v&&dict.has(v)&&!el.closest('pre,code,[data-role=user],[data-role=assistant]'))el.setAttribute(k,dict.get(v))
 }
}
function scan(el){
 if(el.nodeType===3)return translate(el);
 if(el.nodeType!==1)return;
 attrs(el);el.querySelectorAll('[placeholder],[title],[data-placeholder]').forEach(attrs);
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(w.nextNode())translate(w.currentNode)
}
const ob=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')translate(m.target);else if(m.type==='attributes')attrs(m.target);else for(const n of m.addedNodes)scan(n)}});
ob.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','data-placeholder']});
window.__zhObserver=ob;
scan(document.documentElement);
window.__copilotCn=dict.size;
return dict.size
})()
