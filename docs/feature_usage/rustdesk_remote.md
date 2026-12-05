# RustDesk 远程控制

RustDesk 以插件形式提供，可通过 RustDesk 客户端远程连接 One-KVM。首次使用需在 **设置 → 插件** 安装 RustDesk 插件。

如需自建 RustDesk 中继服务器，可以使用 `rustdesk/rustdesk-server-s6:latest` Docker 容器快速部署。

## 配置项

打开 **设置 → 扩展 → 第三方接入 → RustDesk 远程控制**。

![RustDesk 配置](/img/feature_usage/images/rustdesk_remote-config.png)

| 项目 | 说明 | 示例/默认 |
| --- | --- | --- |
| 开机自启 | 系统启动后自动运行 | 关 |
| 连接模式 | ID 服务器或 IP 直连 | ID 服务器 |
| 视频编码 | H.264 或 H.265 | H.264 |
| 直连端口 | IP 直连模式下的监听端口 | `21118` |
| ID 服务器 | hbbs 地址，可省略端口 | `hbbs.example.com` |
| 中继服务器 | hbbr 地址，可留空 | `hbbr.example.com` |
| 中继密钥 | 服务器使用 `-k` 时必填 | `your-relay-key` |

::: tip 端口默认值
若未填写端口，系统会自动补齐：ID 服务器 `21116`，中继服务器 `21117`。
:::

### IP 直连

连接模式选择 **IP 直连** 后，RustDesk 客户端直接连接设备的 `IP:21118`，不需要 ID 服务器。适合局域网或已有端口映射的环境。

## 公共服务器配置

公共服务器配置无需密码，默认折叠隐藏，点击按钮后在浏览器本地展示。

::: warning 使用须知
公共服务器免费提供，不承诺可用性、稳定性、延迟或服务质量。请勿滥用、刷流量、攻击、批量占用资源或用于违法违规用途。
:::

<button type="button" class="md-button md-button--primary" data-public-config="rustdesk">查看 RustDesk 服务器配置</button>

## 配置步骤

1. 在 **设置 → 插件** 安装 RustDesk 插件。
2. 打开 **设置 → 扩展 → 第三方接入 → RustDesk 远程控制**。
3. 选择连接模式，填写服务器或直连端口，必要时选择 H.264/H.265。
4. 点击 **保存**，再点击 **启动**。
5. 在设备信息区复制 **设备 ID** 与 **设备密码**。
6. 在 RustDesk 客户端输入 ID 与密码，或使用 IP 直连。

![RustDesk 客户端](/img/feature_usage/images/rustdesk_remote-2026-01-28-00-20-27.png)

## RustDesk 客户端支持功能

::: tip RustDesk 键盘模式
如果被控机为 Linux 或安卓系统，使用 RustDesk 连接时请设置为传统模式，从而获得正确键盘输入。

![rustdesk_remote-2026-01-31-01-20-14](/img/feature_usage/images/rustdesk_remote-2026-01-31-01-20-14.png)
:::

支持音频传输（需提前配置音频采集设备）和视频质量调整。视频编码由 One-KVM 插件配置决定，RustDesk 客户端不能自行切换。

| | |
| --- | --- |
| ![rustdesk_remote-2026-01-28-00-22-43](/img/feature_usage/images/rustdesk_remote-2026-01-28-00-22-43.png) | ![rustdesk_remote-2026-01-28-00-23-14](/img/feature_usage/images/rustdesk_remote-2026-01-28-00-23-14.png) |

还支持相对鼠标模式（版本要求：One-KVM Rust >= 0.1.3 且 RustDesk >= 1.4.5），当被控机是 Linux 或安卓时可以使用。

![rustdesk_remote-2026-01-30-16-31-53](/img/feature_usage/images/rustdesk_remote-2026-01-30-16-31-53.png)