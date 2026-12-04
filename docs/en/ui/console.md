# Console

The Console provides live video, audio, keyboard/mouse, power, and virtual media control.

## Login

![Console login](../../zh/ui/images/console-login.png)

Enter the username and password. If 2FA is enabled, enter the 6-digit authenticator code as well.

## Overview

From top to bottom, the Console contains the status cards, toolbar, video area, and key status bar.

![Console overview](../../zh/ui/images/console-overview.png)

The top status cards show:

- **Video**: resolution, actual frame rate, and paused/connected state.
- **Audio**: playback state.
- **HID**: HID backend and mouse mode.
- **MSD**: virtual media state.
- **Power/HDD**: power and disk activity when ATX is configured.

Hover or click a status card for details.

## Toolbar

![Console toolbar](../../zh/ui/images/console-toolbar.png)

Common actions are on the left; display and helper tools are on the right. Some buttons can be hidden under **Settings → Software → Appearance → Feature visibility**.

### Video Configuration

![Video configuration](../../zh/ui/images/console-video-config.png)

- **Video mode**: MJPEG / HTTP or WebRTC.
  - **MJPEG / HTTP**: broad compatibility, higher bandwidth.
  - **WebRTC**: H.264/H.265/VP8/VP9 with lower latency and bandwidth.
- **Video rotation**: 0°, 90°, 180°, or 270°.
- **Device configuration**: video device, input format, resolution, and frame rate.
- Click **Apply** after changes. Changing the device or input parameters interrupts the stream briefly.

### Audio

![Audio status](../../zh/ui/images/console-audio-status.png)

The card shows playback state, capture device, and quality. When the USB microphone (UAC) is enabled, microphone transfer status is also shown.

### Mouse and Keyboard

![Mouse and keyboard configuration](../../zh/ui/images/console-hid-config.png)

- **Positioning mode**: absolute or relative.
  - **Absolute**: pointer position maps directly to the target screen; recommended for Windows desktops.
  - **Relative**: sends movement deltas and requires pointer lock; use for systems without absolute mouse support.
- **Send interval**: 0–1000 ms.
- **Show pointer**: show the local pointer.
- **Mouse jiggler**: move the mouse slightly while idle to prevent sleep; interval 10–3600 seconds.
- **Mouse compatibility**: macOS drag compatibility mode.

### Virtual Media

![Virtual media](../../zh/ui/images/console-virtual-media.png)

The dialog has **ISO/IMG mount** and **Virtual USB drive** tabs:

- **Drive mode**: single drive provides 1 media slot; multi-drive provides 8. Switching clears mounted media and re-enumerates USB.
- **ISO/IMG mount**: upload an image, download from URL, mount as CD-ROM or Flash, and choose read-only/read-write.
- **Virtual USB drive**: initialize a drive, view capacity, create folders, upload, and delete files.
- Images larger than 2.2 GB may only expose the first 2.2 GB unless the kernel supports DVD images.

### Power

![Power control](../../zh/ui/images/console-power.png)

With ATX configured, use short power press, long power press (force off), and reset, and view power/HDD state. Without ATX, Wake-on-LAN remains available: enter a MAC address or choose a recent address and send a magic packet.

### Paste Text

![Paste text](../../zh/ui/images/console-paste-text.png)

Type text into the target through the keyboard. Press `Ctrl+Enter` to send. Characters that cannot be typed with the current layout are reported. Click **Stop** to cancel.

### AirFerry

![AirFerry](../../zh/ui/images/console-airferry.png)

AirFerry receives files from QR codes in the native MJPEG capture stream:

1. Use MJPEG mode and a capture device that outputs native MJPEG.
2. Click **AirFerry** in the toolbar, then **Start receiving**.
3. Play the AirFerry QR code on the target.
4. Received files are saved directly to virtual media storage and can be downloaded or deleted from the AirFerry panel.

### Virtual Keyboard

![Virtual keyboard](../../zh/ui/images/console-virtual-keyboard.png)

The on-screen keyboard offers floating, Windows, Linux, Mac, and Android layouts. Click **Hide** to close it.

### Shortcuts

![Shortcuts](../../zh/ui/images/console-shortcuts.png)

Built-in shortcuts include:

- Ctrl+Alt+Del, Ctrl+Shift+Esc, Alt+Tab, Alt+F4, Win+L, Win+R
- Ctrl+Alt+F1/F2, Ctrl+Alt+Bksp, Cmd+Opt+Esc
- Linux SysRq: H, F, M, T, R, E, I, S, U, B

Sending can be cancelled; cancellation attempts to release any pressed keys.

### Display and Connection Tools

- **Fullscreen**: toggle fullscreen.
- **1:1**: show native pixels; click again to fit the window.
- **Connection stats**: in WebRTC mode, view frame rate, bitrate, resolution, packet loss, latency, and ICE details.
- **Web terminal**: open the terminal dialog when Ttyd is running.

## Console Layout

Choose **Settings → Software → Appearance → Console layout**:

- **Top bar**: full status and labeled toolbar; good for setup and troubleshooting.
- **Floating bar**: compact floating controls that can be collapsed.
- **Sidebar**: compact status and fixed icon entries for frequent operation.

The layout is stored in the current browser.

## Key Status Bar

The left side shows pressed keys; the right side shows Caps/Num/Scroll state. When keyboard LEDs are supported, click Caps/Num/Scroll to toggle the lock state.
