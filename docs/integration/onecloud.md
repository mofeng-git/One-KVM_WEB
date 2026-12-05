整合包可自行从网盘下载。

## 整合包部署

**刷机事项**
线刷镜像（带 burn 后缀）适用于通过 Amlogic USB Burning Tool 进行固件更新。推荐使用 v2.1.3 或更低版本的刷机软件。

刷机短接时不需要一直短接，在烧录软件识别到并加载到 1% 可以松手耐心等待刷机成功了。玩客云主板刷机短接图片来源于玩客云技术交流群 蓝蓝大佬。

![img](/img/1717947165711-51.jpeg)

玩客云刷入直刷镜像后默认上网方式为 DHCP 自动获取 IP，主机名为 `onecloud`。启动时由玩客云前面板LED灯会有红灯转为绿灯，启动后在浏览器访问玩客云IP即可。

![image-20240621005943231](/img/image-20240621005943231.png)

如果使用卡刷系统进入 SD 卡/ U盘中的系统，需要写入 EMMC，可以通过 HDMI 或 SSH 登录终端，执行 `openwrt-install-amlogic`，选择与主板版本对应的型号`805`。

若还需要刷机，不需要再次进行短接了，可以按住重置键通电进入刷机模式。

## 使用说明

**硬件连接**

1. 将 HDMI 转 USB 采集卡插入玩客云主机靠近网口的 USB 插槽，使用 HDMI 视频线连接采集卡与被控机器的 HDMI 输出端。
2. 将 USB 双公线的一端插入玩客云主机 HDMI 接口旁边的 USB 插槽，另一端连接至被控机器相应的 USB 接口。
3. 确保所有连接稳固，接入电源及网线。

::: warning 硬件安全警告
为避免潜在风险（如被控设备无法正常启动或识别设备，甚至极少数情况下造成硬件损坏），强烈建议在使用 USB 双公线前采取以下任一安全措施：

方案一：剪断或移除 USB 线中的红色 5V 电源线（VCC），仅保留数据线（D+/D−）和地线（GND），以切断供电路径；

方案二：在 USB 链路中串接一个带独立电源开关的 USB HUB，并确保在连接时关闭其电源开关。

部分低功耗设备可能在未通主电源的情况下，通过 USB OTG 接口从 KVM 设备反向取电，导致进入异常状态——即使后续接通主电源也可能无法正常启动。

**除非您明确了解操作后果，否则请务必采用上述防护措施以保障设备安全。**
:::

![玩客云硬件连接示意图](/img/image-20240609231232943.png)

**HDMI 终端**

通过 HDMI 输出终端可以查看设备 IP 地址和软件版本。

**SSH 远程登录**

OpenWrt 系统默认开启 SSH 服务，初始用户名和密码为 `root` / `1234`。请尽快修改默认密码。

**OpenWrt 网页登录**

OpenWrt 系统默认在 8081 端口开启 OpenWrt 网页服务，默认账号密码同 SSH 服务账号密码 `root` / `1234`。请尽快修改默认密码。

**WIFI**

可以在 OpenWrt 网页网络-->无线菜单连接网络。

**MAC 地址修改**

当前镜像通过 `/etc/one-kvm-image/eth0.mac` 持久化有线网卡 MAC 地址。SSH 登录设备后，执行以下命令：

```bash
mkdir -p /etc/one-kvm-image
echo '02:11:22:33:44:55' | tee /etc/one-kvm-image/eth0.mac
reboot
```

如需使用其他 MAC 地址，请替换示例中的 `02:11:22:33:44:55`。

### ATX 电源管理配置

这里提供一套适用于玩客云 ATX 配置，需要完成软件上的设置和硬件上的连线后才能正常使用。

#### 软件

设置页面填入如下 GPIO 引脚数据并保存。

![ATX GPIO 软件设置界面](/img/onecloud_atx_gpio_settings.png)

#### 硬件

**电源动作**：

玩客云开机引脚连接电脑主板 9 Pin 中的 PWR SW+，GND 引脚连接主板 9 Pin 中的 PWR SW-。

玩客云重启引脚连接电脑主板 9 Pin 中的 RESET+，GND 引脚连接主板 9 Pin 中的 RESET-。

**电源状态**：

需要提前准备光耦隔离模块，相比于继电器模块更加推荐使用光耦隔离模块。

电脑主板 9 Pin 中的 POWER LED+ 和 POWER LED- 分别连接光耦隔离模块输入端的正极和负极（有严格对应关系），光耦隔离模块输出端的 GND和 OUT 分别玩客云的电源状态灯焊盘和 GND 焊盘（无严格对应关系）。

电脑主板 9 Pin 中的 HDD LED+ 和 HDD LED- 分别连接光耦隔离模块输入端的正极和负极（有严格对应关系），光耦隔离模块输出端的 GND 和 OUT 分别玩客云的 HDD 状态灯焊盘和 GND 焊盘（无严格对应关系）。

![玩客云 GPIO 引脚图](/img/onecloud_gpio_pinout.png)

#### 引脚编号参考

如果需要使用其他引脚，可参考如下示意图和编号映射表格。

![玩客云 GPIO 引脚编号参考](/img/oneclou_gpio_list.png)

| 焊盘编号 | 偏移后 GPIO | Linux 映射 |
| --- | --- | --- |
| 19 | 521 | gpiochip0 line9 |
| 14 | 522 | gpiochip0 line10 |
| 15 | 523 | gpiochip0 line11 |
| 27 | 524 | gpiochip0 line12 |
| 25 | 525 | gpiochip0 line13 |
| 28 | 526 | gpiochip0 line14 |
| 26 | 527 | gpiochip0 line15 |
| 17 | 528 | gpiochip0 line16 |
| 16 | 529 | gpiochip0 line17 |
| 12 | 531 | gpiochip0 line19 |
| 43 | 532 | gpiochip0 line20 |
| 42 | 533 | gpiochip0 line21 |
| 44 | 535 | gpiochip0 line23 |
| 34 | 536 | gpiochip0 line24 |
| 13 | 537 | gpiochip0 line25 |

*适用于 6.X 以上版本内核

#### 效果

![ATX 电源管理网页界面](/img/onecloud_atx_webui.png)