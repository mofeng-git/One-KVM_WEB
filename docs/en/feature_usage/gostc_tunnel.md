# GOSTC NAT Traversal

GOSTC is provided as a plugin and is based on FRP. Install the GOSTC plugin under **Settings → Plugins** first, then register on the GOSTC website to obtain a client key.

!!! tip "Service sites"
    - One-KVM dedicated (self-hosted, email verification required): `https://gostc.mofeng.run`
    - Official GOSTC service: `https://gost.sian.one/`

!!! warning "Usage notice"
    This free service is for personal learning and testing only. Do not abuse it with heavy traffic, mass registrations, attacks, scraping, illegal content, or commercial use.

## Configuration

Open **Settings → Extensions → Remote Access → GOSTC**.

![GOSTC configuration](../../zh/feature_usage/images/gostc_tunnel-config.png)

| Item | Description | Example/Default |
| --- | --- | --- |
| Server address | GOSTC domain or IP (no http/https) | `gostc.mofeng.run` |
| Client key | Generated on the service site | - |
| TLS | Enable when supported by the server | On |
| Auto start | Start with the system | Off |

## Setup Steps

1. Register and log in on the service site, complete email verification, create a client, and copy the client key.
2. Install the GOSTC plugin under **Settings → Plugins**.
3. Open **Settings → Extensions → Remote Access → GOSTC**.
4. Enter the server address and client key, and confirm TLS.
5. Click **Save**, then **Start**.

The connection key is the client key, not the node key.

## Add Port Forwarding

1. Open Tunnel Management → Port Forwarding and create a new tunnel.

    ![gostc_tunnel-2026-01-28-00-37-21](../../zh/feature_usage/images/gostc_tunnel-2026-01-28-00-37-21.png)

2. Select the node, plan, and client.

    ![gostc_tunnel-2026-01-28-00-32-07](../../zh/feature_usage/images/gostc_tunnel-2026-01-28-00-32-07.png)

3. Enter the internal target: address `127.0.0.1`, port 8080 (the One-KVM web port). Other defaults are usually fine. Disable encryption and compression for lower latency if needed.

    ![gostc_tunnel-2026-01-28-00-36-01](../../zh/feature_usage/images/gostc_tunnel-2026-01-28-00-36-01.png)

4. Save and copy the remote access address.

    ![gostc_tunnel-2026-01-28-00-39-22](../../zh/feature_usage/images/gostc_tunnel-2026-01-28-00-39-22.png)
