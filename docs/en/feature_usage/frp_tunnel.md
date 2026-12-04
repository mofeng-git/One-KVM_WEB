# FRP NAT Traversal

frp is provided as a plugin and can expose local One-KVM services to the internet for remote access. Install the frp plugin under **Settings → Plugins** first.

Prepare the FRPS address, port, token, and remote port. You can use a self-hosted FRPS or a third-party FRP provider.

## Configuration

Open **Settings → Extensions → Remote Access → frp**.

![frp configuration](../../zh/feature_usage/images/frp_tunnel-config.png)

| Item | Description | Example/Default |
| --- | --- | --- |
| Auto start | Start frpc automatically after boot | Off |
| Configuration mode | Quick configuration or full TOML | Quick |
| Proxy type | TCP, UDP, HTTP, HTTPS, STCP, SUDP, or XTCP | `TCP` |
| Proxy name | Name of this proxy entry | `onekvm` |
| Server address | FRPS domain or IP, without `http://` or `https://` | `frp.example.com` |
| Server port | FRPS listening port | `7000` |
| Token | Token configured on the FRPS server | - |
| Local IP | Local One-KVM service address | `127.0.0.1` |
| Local port | One-KVM web port, usually 8080 | `8080` |
| Remote port | Public port for TCP/UDP | `58007` |
| Custom domain | Used by HTTP/HTTPS | - |
| Secret key | Used by STCP/SUDP/XTCP | - |
| TLS | Enable when supported by FRPS | On |

## Quick Configuration

Quick configuration is suitable for common port mappings. Open **Settings → Extensions → Remote Access → frp**, choose **Quick configuration**, and fill in the server details.

To expose the One-KVM web UI, keep:

- Local IP: `127.0.0.1`
- Local port: `8080`
- Proxy type: `TCP`

Click **Save**, then **Start**.

## Full Configuration

For advanced frp features or provider-exported configurations, switch to **Full TOML** and paste `frpc.toml`.

The TOML content is used as the frpc startup configuration, supporting multiple proxies, TLS, custom transports, and provider templates.

## Logs

Expand **View logs** after starting to confirm login, proxy registration, and proxy startup.

## Remote Access

After startup, access it at:

```text
http://server-address:remote-port
```

Use `https://` when One-KVM HTTPS or the provider's HTTPS endpoint is configured.

!!! warning "Security"
    frp exposes One-KVM to the internet. Use a strong password and avoid common, easily scanned remote ports.
