# 设置页面

设置页面用于配置 One-KVM 的外观、账户、网络、音视频、HID、ATX、扩展和系统维护。以下内容以 v0.2.9 界面为例。

## 访问设置

登录控制台后，点击右上角的齿轮图标 ⚙️ 进入设置页面。

设置页面左侧为分组的菜单，右侧为当前菜单的内容。菜单会根据平台能力、编译特性和已安装的插件动态显示。

| 分组 | 菜单 |
| --- | --- |
| 软件 | 外观、账户、网络、关于 |
| 系统 | 视频、HID、ATX、环境、其他 |
| 扩展 | Ttyd 网页终端、MCP 服务、第三方接入、远程访问、插件 |

侧栏底部还有 **OpenWRT 系统管理**（仅 One-KVM OS 显示）和 **返回控制台**。

## 软件

### 外观

![外观设置](/img/ui/images/settings-appearance.png)

- **主题**：浅色模式、深色模式或跟随系统。
- **控制台布局**：顶栏、浮动栏、侧边栏三种布局，设置保存在当前浏览器。
- **语言**：切换界面语言。
- **功能展示**：控制控制台工具栏是否显示 **电源**、**粘贴文本**、**网页终端** 等入口。

### 账户

![账户设置](/img/ui/images/settings-account.png)

- **用户名**：修改控制台登录用户名，需要填写当前密码。
- **修改密码**：填写当前密码、新密码和确认密码。
- **双重身份验证**：启用 TOTP 2FA。启用时需要输入当前密码并扫描/手动录入密钥，登录时输入认证器中的 6 位验证码。
- **会话策略**：是否允许多个 Web 会话并存。关闭后，新登录会使已有会话失效。

::: tip 忘记 2FA
可在设备命令行使用 `one-kvm user disable-totp` 关闭 TOTP，使用 `one-kvm user set-password` 重置密码。
:::

### 网络

![网络设置](/img/ui/images/settings-network.png)

- **端口与协议**：启用 HTTPS，设置 HTTP/HTTPS 端口。服务一次只监听一个端口，由 HTTPS 开关决定当前生效端口；保存后服务会自动重启。
- **监听地址**：所有地址、仅本地 `127.0.0.1` 或自定义地址列表；可启用 IPv6。
- **SSL 证书**：上传 PEM 格式的证书和私钥；留空时使用自签名证书。保存后服务会自动重启。

### 关于

![关于页面](/img/ui/images/settings-about.png)

- **系统监控**：CPU、内存、系统分区和 MSD 分区占用。
- **版本与系统**：软件版本、操作系统、处理器、架构、内核和主机名，可一键复制。
- **在线升级**：选择 Stable/Beta 通道，检查版本、查看更新说明并开始升级。部分平台不支持在线升级，需要手动替换程序。

## 系统

### 视频

![视频设置](/img/ui/images/settings-video.png)

- **采集保活**：保持采集设备打开，便于快速恢复画面。
- **视频采集**：选择视频设备、输入格式、分辨率和帧率。
- **视频编码器**：选择自动、软件编码或可用的硬件编码后端。
- **WebRTC 信令**：配置 STUN、TURN 服务器及 TURN 用户名/密码。

公共 STUN/TURN 服务配置无需密码，默认折叠隐藏，点击按钮后在浏览器本地展示。

::: warning 使用须知
公共 STUN/TURN 服务免费提供，不承诺可用性、稳定性、延迟或服务质量。请勿滥用、刷流量、攻击、批量占用资源或用于违法违规用途。
:::

<button type="button" class="md-button md-button--primary" data-public-config="webrtc">查看 WebRTC STUN/TURN 公共服务配置</button>

### HID

![HID 设置](/img/ui/images/settings-hid.png)

- **驱动与设备**：选择 USB OTG、CH9329、CH9329 + OTG、蓝牙 HID 或禁用；可查看接线示意、刷新设备并应用驱动。
- **HID 功能**：标准键盘、多媒体键盘、键盘状态灯、相对定位鼠标、绝对定位鼠标。
- **USB 麦克风**：通过 OTG UAC 将浏览器麦克风音频传入被控机（48 kHz、双声道）。
- **虚拟媒体（MSD）**：配置 MSD 目录、Flash 设备名称和 CD-ROM 设备名称。
- **USB 虚拟网卡桥接**：选择 NCM、ECM 或 RNDIS 驱动模式，并指定桥接网卡。
- **高级设备标识**：修改 VID/PID、制造商、产品名称和序列号。

::: warning USB 会重新枚举
保存 HID 功能、MSD、USB 网卡或设备描述符后，USB 设备会重新连接。控制器不支持当前组合时会显示失败并恢复原配置。
:::

### ATX

![ATX 设置](/img/ui/images/settings-atx.png)

- **电源管理**：选择禁用、GPIO、USB LCUS HID 继电器或 USB LCUS 串口继电器，并配置电源键、重启键、电源灯和 HDD 活动检测。
- **网络唤醒设置**：选择发送 WOL 魔术包的网络接口。

### 环境

![环境设置](/img/ui/images/settings-environment.png)

- **OTG 自检**：检查 USB OTG、gadget 和 UDC 链路。
- **硬件编码能力测试**：检测可用的硬件视频编码器。

### 其他

![其他设置](/img/ui/images/settings-other.png)

- **设备操作**：重启或关闭运行 One-KVM 的设备。
- **硬件看门狗**：启用后，系统死机或程序退出时可触发硬件复位；未检测到支持的看门狗时显示“不支持”。
- **USB 设备复位**：列出当前 USB 设备，可对采集卡等设备执行复位。

## 扩展

扩展菜单根据已安装的插件和平台能力显示。插件需要先在 **插件** 页安装并启动。

### Ttyd 网页终端

![Ttyd 网页终端](/img/ui/images/settings-ext-ttyd.png)

- 启动、停止和保存 Ttyd 服务。
- 配置开机自启和 Shell。
- 展开 **查看日志** 查看运行输出。

系统未安装 `ttyd` 时，页面会显示不可用。

### MCP 服务

![MCP 服务](/img/ui/images/settings-mcp.png)

- **启用 MCP**：允许外部 AI 工具连接。
- **请求频率**：全局请求频率，范围 1–100 次/秒。
- **服务地址**：通常为 `http://设备地址:端口/mcp`。
- **API Key**：启用时自动生成，可重新生成。客户端使用 `Authorization: Bearer <API Key>` 认证。

MCP 工具支持读取画面、截图、键鼠操作、电源控制、WOL 和虚拟媒体管理。启用后只会接受同源请求。

### 第三方接入

![第三方接入](/img/ui/images/settings-third-party-access.png)

安装对应插件后，此页显示 RTSP、RustDesk、VNC 等第三方客户端配置，以及 Redfish：

- **RTSP 视频流**：监听地址、端口、串流路径、H.264/H.265、单客户端和用户名/密码。
- **RustDesk 远程控制**：ID 服务器或 IP 直连、H.264/H.265、ID/中继服务器、设备 ID 与密码。
- **VNC 远程控制**：监听地址、端口、Tight JPEG/H.264、单客户端和密码。
- **Redfish**：启用 Redfish API 并显示 `/redfish/v1/` 入口。

各插件卡片都支持启动、停止、保存、开机自启和查看日志。运行时会锁定视频编码，编码冲突时需先停止占用编码的插件。

### 远程访问

![远程访问](/img/ui/images/settings-ext-remote-access.png)

安装对应插件后，此页显示：

- **EasyFrp 内网穿透**：一条或多条控制 URL。
- **EasyTier 组网**：快速配置或完整 TOML；网络名称、密钥、对等节点、虚拟 IP。
- **frp 内网穿透**：快速配置或完整 `frpc.toml`；支持 TCP/UDP/HTTP/HTTPS/STCP/SUDP/XTCP。
- **GOSTC 内网穿透**：服务器地址、客户端密钥和 TLS。

各卡片均支持启动、停止、保存、开机自启和查看日志。

### 插件

![插件管理](/img/ui/images/settings-plugin-management.png)

- **上传插件包**：选择 `.onepkg` 文件安装。
- **从 URL 安装**：填写插件包的 HTTP(S) 地址。
- **已安装插件**：查看名称、版本、作者和说明，并可卸载。

同一 ID 的插件包会升级现有插件，并保留配置、启停状态和插件数据；卸载会停止进程并清理插件配置和插件目录。

::: warning 安全提示
插件是本机可执行程序，使用 One-KVM 服务账户运行。只安装可信来源的插件包。
:::

## 底部入口

- **OpenWRT 系统管理**：仅 One-KVM OS 显示，点击后在新标签页打开 LuCI，端口从当前 uhttpd 配置读取。
- **返回控制台**：返回 KVM 控制台页面。