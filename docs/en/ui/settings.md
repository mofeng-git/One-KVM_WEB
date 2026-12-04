# Settings

The Settings page configures appearance, account, network, video, HID, ATX, extensions, and system maintenance. The screenshots below show v0.2.9.

## Open Settings

After signing in, click the gear icon :material-cog: in the top-right corner.

The left sidebar is grouped by category and changes with platform capabilities, compiled features, and installed plugins.

| Group | Menus |
| --- | --- |
| Software | Appearance, Account, Network, About |
| System | Video, HID, ATX, Environment, Other |
| Extensions | Ttyd Web Terminal, MCP, Third-party Access, Remote Access, Plugins |

The bottom of the sidebar contains **OpenWRT System Management** (One-KVM OS only) and **Back to Console**.

## Software

### Appearance

![Appearance settings](../../zh/ui/images/settings-appearance.png)

- **Theme**: light, dark, or follow system.
- **Console layout**: top bar, floating bar, or sidebar. The layout is stored in the current browser.
- **Language**: switch the UI language.
- **Feature visibility**: show or hide **Power**, **Paste Text**, and **Web Terminal** in the console toolbar.

### Account

![Account settings](../../zh/ui/images/settings-account.png)

- **Username**: change the console login name; the current password is required.
- **Change password**: enter the current password, new password, and confirmation.
- **Two-factor authentication**: enable TOTP 2FA with an authenticator app.
- **Session policy**: allow or disallow multiple simultaneous web sessions. When disabled, a new login invalidates the previous session.

!!! tip "Lost 2FA access"
    Run `one-kvm user disable-totp` on the device to disable TOTP, or `one-kvm user set-password` to reset the password.

### Network

![Network settings](../../zh/ui/images/settings-network.png)

- **Ports and protocol**: enable HTTPS and set HTTP/HTTPS ports. Only one port is active at a time, selected by the HTTPS switch. Saving restarts the service.
- **Listen addresses**: all addresses, localhost only, or a custom list; IPv6 can be enabled.
- **SSL certificate**: upload a PEM certificate and private key, or use the self-signed certificate. Saving restarts the service.

### About

![About page](../../zh/ui/images/settings-about.png)

- **System monitoring**: CPU, memory, system partition, and MSD partition usage.
- **Version and system**: software version, OS, CPU, architecture, kernel, and hostname with a copy button.
- **Online upgrade**: choose Stable/Beta, check for updates, read release notes, and upgrade. Some platforms require manual binary replacement.

## System

### Video

![Video settings](../../zh/ui/images/settings-video.png)

- **Keep capture alive**: keep the capture device open for faster recovery.
- **Video capture**: select device, input format, resolution, and frame rate.
- **Video encoder**: auto, software, or an available hardware backend.
- **WebRTC signaling**: STUN/TURN servers and TURN credentials.

The public STUN/TURN configuration is available without a password. It is hidden by default and shown locally in the browser after you click the button.

!!! warning "Usage notice"
    Public STUN/TURN services are provided for free with no guarantee of availability, stability, latency, or quality. Do not abuse them, generate excessive traffic, attack services, occupy resources in bulk, or use them for illegal activity.

<button type="button" class="md-button md-button--primary" data-public-config="webrtc">View WebRTC STUN/TURN public config</button>

### HID

![HID settings](../../zh/ui/images/settings-hid.png)

- **Driver and device**: USB OTG, CH9329, CH9329 + OTG, Bluetooth HID, or disabled. View wiring, refresh devices, and apply the driver.
- **HID functions**: standard keyboard, consumer keyboard, keyboard LEDs, relative mouse, absolute mouse.
- **USB microphone**: send browser microphone audio to the target through OTG UAC (48 kHz stereo).
- **Virtual media (MSD)**: MSD directory, Flash device name, and CD-ROM device name.
- **USB network bridge**: NCM, ECM, or RNDIS mode and the bridge interface.
- **Advanced device identity**: VID/PID, manufacturer, product name, and serial number.

!!! warning "USB re-enumeration"
    Saving HID functions, MSD, USB network, or device descriptors reconnects the USB device. If the controller cannot support the combination, the change fails and the previous configuration is restored.

### ATX

![ATX settings](../../zh/ui/images/settings-atx.png)

- **Power management**: disabled, GPIO, USB LCUS HID relay, or USB LCUS serial relay; configure power, reset, power LED, and HDD activity.
- **Wake-on-LAN**: select the network interface used to send WOL magic packets.

### Environment

![Environment settings](../../zh/ui/images/settings-environment.png)

- **OTG self-check**: verify USB OTG, gadget, and UDC.
- **Hardware encoder test**: detect usable hardware video encoders.

### Other

![Other settings](../../zh/ui/images/settings-other.png)

- **Device controls**: reboot or power off the device running One-KVM.
- **Hardware watchdog**: trigger a hardware reset if the system or application hangs.
- **USB device reset**: list USB devices and reset a capture device when needed.

## Extensions

Extension menus depend on installed plugins and platform capabilities. Install and start plugins from **Plugins** first.

### Ttyd Web Terminal

![Ttyd web terminal](../../zh/ui/images/settings-ext-ttyd.png)

- Start, stop, and save the Ttyd service.
- Configure auto-start and the shell.
- Expand **View logs** for output.

The page reports unavailable when `ttyd` is not installed.

### MCP Service

![MCP service](../../zh/ui/images/settings-mcp.png)

- **Enable MCP**: allow external AI tools to connect.
- **Request rate**: global requests per second, 1–100.
- **Endpoint**: normally `http://device-address:port/mcp`.
- **API Key**: generated automatically; can be regenerated. Clients send `Authorization: Bearer <API Key>`.

MCP tools cover screen capture, screenshots, HID actions, power, WOL, and virtual media. Only same-origin requests are accepted.

### Third-party Access

![Third-party access](../../zh/ui/images/settings-third-party-access.png)

After installing the corresponding plugin, this page shows RTSP, RustDesk, and VNC configuration, plus Redfish:

- **RTSP**: bind address, port, stream path, H.264/H.265, single client, username/password.
- **RustDesk**: ID server or direct IP, H.264/H.265, ID/relay servers, device ID/password.
- **VNC**: bind address, port, Tight JPEG/H.264, single client, password.
- **Redfish**: enable the Redfish API and show the `/redfish/v1/` endpoint.

Every plugin card supports start, stop, save, auto-start, and logs. Third-party clients lock the video codec; stop the plugin using the codec before switching.

### Remote Access

![Remote access](../../zh/ui/images/settings-ext-remote-access.png)

After installing plugins, this page shows:

- **EasyFrp**: one or more control URLs.
- **EasyTier**: quick configuration or full TOML; network name, secret, peers, virtual IP.
- **frp**: quick configuration or full `frpc.toml`; TCP/UDP/HTTP/HTTPS/STCP/SUDP/XTCP.
- **GOSTC**: server address, client key, and TLS.

Each card supports start, stop, save, auto-start, and logs.

### Plugins

![Plugin management](../../zh/ui/images/settings-plugin-management.png)

- **Upload package**: install an `.onepkg` file.
- **Install from URL**: download and install from an HTTP(S) URL.
- **Installed plugins**: name, version, author, description, and uninstall.

Reinstalling the same ID upgrades the plugin and preserves configuration, enabled state, and plugin data. Uninstalling stops the process and removes its configuration and data.

!!! warning "Security"
    Plugins are native executables running as the One-KVM service account. Only install packages from trusted sources.

## Bottom Entries

- **OpenWRT System Management**: One-KVM OS only; opens LuCI in a new tab using the current uhttpd port.
- **Back to Console**: return to the KVM console.
