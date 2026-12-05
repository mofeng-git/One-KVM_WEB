# EasyTier 异地组网

EasyTier 以插件形式提供 P2P VPN 组网能力，可把 One-KVM 加入同一虚拟局域网。首次使用需在 **设置 → 插件** 安装 EasyTier 插件。

## 配置项

打开 **设置 → 扩展 → 远程访问 → EasyTier 组网**。

![EasyTier 配置](/img/feature_usage/images/easytier_mesh-config.png)

配置方式支持：

- **快速配置**：填写网络名称、网络密钥、对等节点和虚拟 IP。
- **完整 TOML**：直接粘贴 EasyTier 的完整 TOML 配置，适合高级组网场景。

| 项目 | 说明 | 示例 |
| --- | --- | --- |
| 网络名称 | 必填，加入同一组网的标识 | `one-kvm` |
| 网络密钥 | 可选但推荐 | `your-secret` |
| 对等节点 | 可选，引导连接，支持多条 | `tcp://1.2.3.4:11010` |
| 虚拟 IP | 可选，留空自动分配 | `10.0.0.2/24` |

## 公共节点配置

公共节点配置无需密码，默认折叠隐藏，点击按钮后在浏览器本地展示。

::: warning 使用须知
公共节点免费提供，不承诺可用性、稳定性、延迟或服务质量。请勿滥用、刷流量、攻击、批量占用资源或用于违法违规用途。
:::

<button type="button" class="md-button md-button--primary" data-public-config="easytier">查看 EasyTier 公共节点配置</button>

## 配置步骤

1. 在 **设置 → 插件** 安装 EasyTier 插件。
2. 打开 **设置 → 扩展 → 远程访问 → EasyTier 组网**。
3. 选择快速配置或完整 TOML。
4. 填写网络名称、密钥、对等节点（可选；可使用上方公共节点）。
5. 虚拟 IP 留空表示自动分配，手动填写需带网段。
6. 点击 **保存**，再点击 **启动**。

运行状态和日志可在插件卡片中查看。