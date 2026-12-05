# MCP 服务

MCP（Model Context Protocol）服务允许外部 AI 工具读取 KVM 画面、操作键鼠、控制电源、发送网络唤醒和挂载虚拟媒体。该功能替代了旧版的 CUA 内置 AI 操作。

## 启用

1. 打开 **设置 → 扩展 → MCP 服务**。
2. 打开 **启用 MCP**。
3. 按需设置 **请求频率**（1–100 次/秒）。
4. 复制 **服务地址** 和 **API Key**。
5. 点击 **保存**。

![MCP 服务设置](/img/ui/images/settings-mcp.png)

启用时 One-KVM 会自动生成 API Key；点击 **重新生成 Key** 会使旧 Key 立即失效。

## 客户端配置

服务地址通常为：

```text
http://设备地址:8080/mcp
```

客户端通过 Bearer Token 认证：

```http
Authorization: Bearer okvm_xxxxxxxxxxxxxxxx
```

部分 MCP 客户端使用类似下面的配置：

```json
{
  "mcpServers": {
    "one-kvm": {
      "url": "http://192.168.1.10:8080/mcp",
      "headers": {
        "Authorization": "Bearer okvm_xxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

具体字段以客户端文档为准。MCP 只接受同源请求；通过反向代理访问时，请保持 `Host` 与 `Origin` 一致。

## 可用工具

| 工具 | 作用 |
| --- | --- |
| `one_kvm_get_status` | 获取视频信号、分辨率、HID 能力和队列长度 |
| `one_kvm_screenshot` | 按当前采集分辨率截取 JPEG，可指定 1–100 的画质 |
| `one_kvm_execute_actions` | 执行一批键鼠动作，坐标按全屏归一化到 0–1；可返回执行后的截图 |
| `one_kvm_power` | 触发 ATX 短按电源、长按电源（强制关机）或重启 |
| `one_kvm_wake_on_lan` | 向指定 MAC 地址发送 WOL 魔术包 |
| `one_kvm_list_media` | 列出已上传的 ISO/IMG、镜像 ID、大小和当前挂载状态 |
| `one_kvm_mount_media` | 按镜像 ID 挂载到空闲介质槽，默认 CD-ROM、只读 |
| `one_kvm_unmount_media` | 按镜像 ID 卸载指定介质 |

## 使用注意

- 截图始终使用采集原始分辨率，不缩放、不裁剪。
- 键鼠坐标以截图左上角为 `(0,0)`、右下角为 `(1,1)`。文本输入使用被控机的 US 键盘布局，支持 ASCII、换行和 Tab，不支持剪贴板或任意 Unicode。
- 所有操作进入全局 FIFO 并受全局频率限制，多客户端同时操作时需要自行协调。
- 执行动作时如果连接中断，动作可能已经生效；重试前应先截图确认。
- 电源操作只表示按键脉冲已发送，不代表被控机已完成开机或关机。
- MCP 服务拥有与 Web 控制台相同的硬件控制能力，请妥善保管 API Key，不要暴露到公网。