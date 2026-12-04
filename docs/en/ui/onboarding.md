# Onboarding

The first visit runs a four-step setup wizard for the administrator account, audio/video, HID, and extensions.

Use the buttons or keyboard:

- `Enter`: next
- `Esc`: back

## 1. Account

![Onboarding account](../../zh/ui/images/onboarding-account.png)

- **Username**: at least 2 characters.
- **Password**: at least 4 characters. A strength indicator is shown.
- **Confirm password**: enter the password again.

!!! tip "Password advice"
    Use at least 8 characters with upper/lowercase letters, digits, and symbols.

## 2. Audio and Video

![Onboarding audio and video](../../zh/ui/images/onboarding-av.png)

- **Video device**: USB capture card, MIPI CSI, or HDMI IN.
- **Input format**: usually Motion-JPEG; H.264/H.265 when supported.
- **Resolution and frame rate**: choose a mode supported by the capture device.
- **Audio device**: HDMI audio from the capture device, or no audio.
- **Advanced encoder backend**: leave on Auto unless a specific encoder is required.

## 3. Keyboard and Mouse

![Onboarding HID](../../zh/ui/images/onboarding-hid.png)

Select a HID driver and configure its device:

- **USB OTG**: choose a UDC.
- **CH9329**: choose the serial port and baud rate.
- **CH9329 + OTG**: CH9329 handles keyboard/mouse; OTG handles virtual media, USB network, and USB audio.
- **Bluetooth HID**: choose an adapter and device name.
- **Disabled**: do not send keyboard or mouse input.

Click **Wiring** for connection help or refresh to rescan devices. Click **Use this configuration** when done.

## 4. Extensions

![Onboarding extensions](../../zh/ui/images/onboarding-extensions.png)

Choose services to start automatically. The wizard currently offers **Web Terminal (ttyd)**. Other plugins can be installed later under **Settings → Plugins**.

## Finish

Click **Complete setup**. One-KVM saves the configuration, initializes the hardware, signs in, and opens the KVM Console.

All settings can be changed later on the [Settings](settings.md) page.
