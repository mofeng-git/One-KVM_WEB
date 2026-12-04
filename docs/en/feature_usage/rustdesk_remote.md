# RustDesk Remote Control

RustDesk is provided as a plugin, so you can connect to One-KVM with a RustDesk client. Install the RustDesk plugin under **Settings → Plugins** first.

To self-host a RustDesk server, deploy the `rustdesk/rustdesk-server-s6:latest` Docker container.

## Configuration

Open **Settings → Extensions → Third-party Access → RustDesk Remote Control**.

![RustDesk configuration](../../zh/feature_usage/images/rustdesk_remote-config.png)

| Item | Description | Example/Default |
| --- | --- | --- |
| Auto start | Start automatically after boot | Off |
| Connection mode | ID server or direct IP | ID server |
| Video codec | H.264 or H.265 | H.264 |
| Direct port | Listening port in direct IP mode | `21118` |
| ID server | hbbs address, port optional | `hbbs.example.com` |
| Relay server | hbbr address, optional | `hbbr.example.com` |
| Relay key | Required when the server uses `-k` | `your-relay-key` |

!!! tip "Default ports"
    If omitted, the ID server uses `21116` and the relay server uses `21117`.

### Direct IP

With **Direct IP** mode, the RustDesk client connects to `device-ip:21118` without an ID server. This is useful on a LAN or behind an existing port mapping.

## Public Server Config

The public server config does not require a password. It is hidden by default and displayed locally in your browser after you click the button.

!!! warning "Usage notice"
    Public servers are provided for free with no guarantee of availability, stability, latency, or quality. Do not abuse them, generate excessive traffic, attack services, occupy resources in bulk, or use them for illegal activity.

<button type="button" class="md-button md-button--primary" data-public-config="rustdesk">View RustDesk server config</button>

## Setup Steps

1. Install the RustDesk plugin under **Settings → Plugins**.
2. Open **Settings → Extensions → Third-party Access → RustDesk Remote Control**.
3. Choose the connection mode, enter the server or direct port, and select H.264/H.265 if needed.
4. Click **Save**, then **Start**.
5. Copy **Device ID** and **Device Password** from the device info panel.
6. Connect from the RustDesk client using the ID and password, or use direct IP.

![RustDesk client](../../zh/feature_usage/images/rustdesk_remote-2026-01-28-00-20-27.png)

## RustDesk Client Features

!!! tip "RustDesk keyboard mode"
    If the controlled machine runs Linux or Android, set the RustDesk keyboard mode to legacy/traditional for correct input.

    ![rustdesk_remote-2026-01-31-01-20-14](../../zh/feature_usage/images/rustdesk_remote-2026-01-31-01-20-14.png)

Audio streaming (with an audio capture device configured) and video quality adjustment are supported. The video codec is selected in the One-KVM plugin; the RustDesk client cannot switch it.

| | |
| --- | --- |
| ![rustdesk_remote-2026-01-28-00-22-43](../../zh/feature_usage/images/rustdesk_remote-2026-01-28-00-22-43.png) | ![rustdesk_remote-2026-01-28-00-23-14](../../zh/feature_usage/images/rustdesk_remote-2026-01-28-00-23-14.png) |

Relative mouse mode is also supported (One-KVM Rust >= 0.1.3 and RustDesk >= 1.4.5) for Linux and Android targets.

![rustdesk_remote-2026-01-30-16-31-53](../../zh/feature_usage/images/rustdesk_remote-2026-01-30-16-31-53.png)
