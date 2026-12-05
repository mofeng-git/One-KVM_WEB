# VNC 远程

VNC 以插件形式提供，可通过 TigerVNC 客户端查看和控制当前 KVM 画面。首次使用需在 **设置 → 插件** 安装 VNC 插件。

当前 VNC 实现并非完整标准 VNC 服务器，建议使用 [TigerVNC](https://sourceforge.net/projects/tigervnc/) 连接；RealVNC Viewer、TightVNC Viewer 等客户端可能无法正常连接或显示。

VNC 会占用第三方视频输出编码。运行时锁定当前编码；H.265 锁定时 VNC 无法启动，MJPEG 锁定时 RTSP 与 RustDesk 无法启动。

## 配置项

打开 **设置 → 扩展 → 第三方接入 → VNC 远程控制**。

![VNC 配置](/img/feature_usage/images/vnc_remote-config.png)

| 项目 | 说明 | 示例/默认 |
| --- | --- | --- |
| 开机自启 | 系统启动后自动启动 VNC 服务 | 关 |
| 监听地址 | VNC 服务绑定的本机地址。`0.0.0.0` 表示监听所有 IPv4 地址 | `0.0.0.0` |
| 端口 | VNC 服务端口 | `5900` |
| 编码格式 | VNC 输出编码，支持 Tight JPEG 和 H.264 | `Tight JPEG` |
| 仅允许一个客户端 | 限制同一时间只允许一个 VNC 客户端连接 | 开 |
| 密码 | VNC 连接密码，最多 8 个字符 | - |

## 配置步骤

1. 在 **设置 → 插件** 安装 VNC 插件。
2. 打开 **设置 → 扩展 → 第三方接入 → VNC 远程控制**。
3. 设置监听地址、端口和编码格式。
4. 设置 VNC 密码，密码最多 8 个字符。
5. 点击 **保存**，再点击 **启动**。

启动后页面状态显示为“运行中”。如需修改端口、编码或密码，请先停止 VNC 服务，保存后再启动。

## 使用 TigerVNC 连接

在 TigerVNC Viewer 中填写 One-KVM 的 VNC 地址：

```text
设备IP:5900
```

![TigerVNC 连接地址](/img/feature_usage/images/vnc_remote-tigervnc-server.png)

输入在 One-KVM 设置页中配置的 VNC 密码后连接。

![TigerVNC 密码认证](/img/feature_usage/images/vnc_remote-tigervnc-auth.png)

连接成功后即可在 TigerVNC 窗口中查看并控制被控机画面。

![TigerVNC 连接画面](/img/feature_usage/images/vnc_remote-session.png)