# VNC Remote

VNC is provided as a plugin. Use a TigerVNC client to view and control the current KVM screen. Install the VNC plugin under **Settings → Plugins** first.

The implementation is not a full standard VNC server. Use [TigerVNC](https://sourceforge.net/projects/tigervnc/); RealVNC Viewer, TightVNC Viewer, and similar clients may fail to connect or display correctly.

VNC uses the third-party video output codec. While VNC is running, the codec is locked. VNC cannot start with an H.265 lock, and an MJPEG lock prevents RTSP and RustDesk from starting.

## Configuration

Open **Settings → Extensions → Third-party Access → VNC Remote Control**.

![VNC configuration](../../zh/feature_usage/images/vnc_remote-config.png)

| Item | Description | Example/Default |
| --- | --- | --- |
| Auto start | Start the VNC service automatically after boot | Off |
| Bind address | Local address bound by VNC; `0.0.0.0` listens on all IPv4 addresses | `0.0.0.0` |
| Port | VNC service port | `5900` |
| Encoding | Tight JPEG or H.264 | `Tight JPEG` |
| Allow one client only | Allow only one VNC client at a time | On |
| Password | VNC password, up to 8 characters | - |

## Setup Steps

1. Install the VNC plugin under **Settings → Plugins**.
2. Open **Settings → Extensions → Third-party Access → VNC Remote Control**.
3. Set the bind address, port, and encoding.
4. Set a VNC password of up to 8 characters.
5. Click **Save**, then **Start**.

After startup, the page shows Running. To change the port, encoding, or password, stop VNC first, save the new configuration, and start it again.

## Connect with TigerVNC

In TigerVNC Viewer, enter the One-KVM VNC address:

```text
device-ip:5900
```

![TigerVNC server address](../../zh/feature_usage/images/vnc_remote-tigervnc-server.png)

Enter the VNC password configured in One-KVM.

![TigerVNC authentication](../../zh/feature_usage/images/vnc_remote-tigervnc-auth.png)

After connecting, you can view and control the target from the TigerVNC window.

![TigerVNC session](../../zh/feature_usage/images/vnc_remote-session.png)
