# EasyTier Mesh Networking

EasyTier is provided as a plugin and adds P2P VPN networking so One-KVM can join a virtual LAN. Install the EasyTier plugin under **Settings → Plugins** first.

## Configuration

Open **Settings → Extensions → Remote Access → EasyTier**.

![EasyTier configuration](../../zh/feature_usage/images/easytier_mesh-config.png)

Two configuration modes are available:

- **Quick configuration**: network name, secret, peers, and virtual IP.
- **Full TOML**: paste a complete EasyTier TOML configuration for advanced setups.

| Item | Description | Example |
| --- | --- | --- |
| Network name | Required mesh identifier | `one-kvm` |
| Network secret | Optional but recommended | `your-secret` |
| Peer nodes | Optional bootstrap peers, multiple entries | `tcp://1.2.3.4:11010` |
| Virtual IP | Optional, auto-assigned when empty | `10.0.0.2/24` |

## Public Peer Config

The public peer config does not require a password. It is hidden by default and shown locally after you click the button.

!!! warning "Usage notice"
    Public peers are provided for free with no guarantee of availability, stability, latency, or quality. Do not abuse them, generate excessive traffic, attack services, occupy resources in bulk, or use them for illegal activity.

<button type="button" class="md-button md-button--primary" data-public-config="easytier">View EasyTier public peer config</button>

## Setup Steps

1. Install the EasyTier plugin under **Settings → Plugins**.
2. Open **Settings → Extensions → Remote Access → EasyTier**.
3. Choose quick configuration or full TOML.
4. Fill in the network name, secret, and peers (optional; public peers can be used).
5. Leave the virtual IP empty for auto assignment, or enter a CIDR.
6. Click **Save**, then **Start**.

Runtime status and logs are available on the plugin card.
