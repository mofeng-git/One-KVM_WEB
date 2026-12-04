# Web Terminal (ttyd)

Access the One-KVM device shell in the browser through ttyd. It is useful for logs and maintenance. Ttyd is an extension and requires the `ttyd` program on the system.

## Usage

1. Open **Settings → Extensions → Ttyd Web Terminal**.
2. Confirm the page shows Available, and set the shell and auto-start as needed.
3. Click **Start**.
4. Return to the Console and click **Web Terminal** on the right side of the toolbar.

![Ttyd settings](../../zh/ui/images/settings-ext-ttyd.png)

Options:

- **Start/Stop**: control the Ttyd service.
- **Auto start**: run after system boot.
- **Shell**: default shell, for example `/bin/bash`.
- **View logs**: expand Ttyd output.

If `ttyd` is not installed, the page reports unavailable. Install it on the system or through APK on One-KVM OS.
