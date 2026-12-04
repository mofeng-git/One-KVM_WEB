# Dynamic USB Configuration

One-KVM uses a **USB OTG Gadget** to enumerate a composite USB device to the target, including keyboard, mouse, consumer keys, USB microphone, USB network, and virtual media (MSD). Configure it under **Settings → System → HID**.

This page applies to **USB OTG** and **CH9329 + OTG**. Pure **CH9329** provides keyboard/mouse only; **Bluetooth HID** provides classic Bluetooth keyboard/mouse only.

## Driver and Device

![HID settings](../../zh/ui/images/settings-hid.png)

- **USB OTG**: select a UDC; OTG provides keyboard/mouse and other USB functions.
- **CH9329 + OTG**: CH9329 handles keyboard/mouse; OTG handles MSD, USB network, and USB microphone. Select the serial port, baud rate, and UDC.
- **CH9329**: serial HID keyboard/mouse only.
- **Bluetooth HID**: classic Bluetooth keyboard/mouse using the local adapter.
- **Disabled**: do not send keyboard or mouse input.

Click **Wiring** for connection help or the refresh button to rescan devices.

## USB Functions

With an OTG-based driver, combine:

- **Standard keyboard**: standard HID keyboard.
- **Consumer keyboard**: volume, play/pause, and other Consumer Control keys.
- **Keyboard LEDs**: sync Caps/Num/Scroll and allow clicking the status indicators in the console.
- **Relative mouse**: classic HID boot mouse movement.
- **Absolute mouse**: absolute coordinates for Windows-style desktops.
- **USB microphone**: browser microphone audio to the target through OTG UAC, fixed at 48 kHz stereo.
- **Virtual media (MSD)**: expose USB storage and configure the MSD directory, Flash name, and CD-ROM name.
- **USB network bridge**: NCM, ECM, or RNDIS with a bridge interface, connecting the target to a wired network over USB.

!!! note "At least one HID function"
    With an OTG driver, MSD alone without keyboard or mouse is not allowed. Enable at least the standard keyboard, relative mouse, or absolute mouse before saving.

## Advanced Device Identity

Expand **Advanced device identity** to change VID, PID, manufacturer, product name, and serial number. Leave the serial empty for auto-generation.

## Steps

1. Open **Settings → System → HID**.
2. Select USB OTG or CH9329 + OTG and the corresponding device.
3. Enable the required HID, MSD, USB microphone, or USB network functions.
4. Fill in the MSD directory, device names, network driver mode, and bridge interface as needed.
5. Click **Save**.

!!! warning "USB re-enumeration"
    Changing HID functions, MSD, USB network, or descriptors reconnects the USB device. If the controller cannot support the combination, the page reports failure and restores the previous configuration.
