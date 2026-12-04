# RTSP Streaming

RTSP is provided as a plugin and publishes the current One-KVM capture as a standard RTSP URL for PotPlayer, VLC, ffmpeg, and similar clients. Install the RTSP plugin under **Settings → Plugins** first.

RTSP output uses H.264/H.265 and locks the codec while running. If RustDesk is already running, select the same codec.

## Configuration

Open **Settings → Extensions → Third-party Access → RTSP Streaming**.

![RTSP configuration](../../zh/feature_usage/images/rtsp_stream-config.png)

| Item | Description | Example/Default |
| --- | --- | --- |
| Auto start | Start the RTSP service automatically after boot | Off |
| Bind address | Local address bound by RTSP; `0.0.0.0` listens on all IPv4 addresses | `0.0.0.0` |
| Port | RTSP service port | `8554` |
| Stream path | Path part of the RTSP URL | `live` |
| Codec | H.264 or H.265 | `H.264` |
| Allow one client only | Allow only one client at a time | On |
| Username | Empty disables authentication | - |
| Password | Used with the username for RTSP Basic authentication | - |

## Setup Steps

1. Install the RTSP plugin under **Settings → Plugins**.
2. Open **Settings → Extensions → Third-party Access → RTSP Streaming**.
3. Set the bind address, port, stream path, and codec.
4. Enter a username and password to restrict access.
5. Click **Save**, then **Start**.

After startup, the page shows Running. To change the port, path, codec, or authentication, stop RTSP first, save the new configuration, and start it again.

## Pull the Stream

On the same LAN, use the preview URL directly:

```text
rtsp://device-ip:8554/live
```

With authentication:

```text
rtsp://username:password@device-ip:8554/live
```

Preview with `ffplay`:

```bash
ffplay rtsp://192.168.1.127:8554/live
```

Record with `ffmpeg`:

```bash
ffmpeg -i rtsp://192.168.1.127:8554/live -c copy onekvm-rtsp.mp4
```

You can also add the stream URL in PotPlayer, VLC, or similar players.

![PotPlayer RTSP test](../../zh/feature_usage/images/rtsp_stream-client.png)
