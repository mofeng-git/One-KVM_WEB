The integrated image can be downloaded from the network drive.

## Integrated Image Deployment

**Flashing notes**

The USB flashing image with the `burn` suffix is used with Amlogic USB Burning Tool. Version v2.1.3 or lower is recommended.

You only need to short the pads until the flashing tool recognizes and loads the device to 1%; then you can release and wait for flashing to complete. The short-pad image is from the OneCloud technical group, contributed by Lanlan.

![img](/img/1717947165711-51.jpeg)

After flashing the direct image on OneCloud, networking defaults to DHCP and the hostname is `onecloud`. During boot, the front-panel LED changes from red to green. After booting, access the OneCloud IP address in your browser.

![image-20240621005943231](/img/image-20240621005943231.png)

If you use a card-flashed system from an SD card or USB drive, you need to write it to eMMC. Sign in to the terminal via HDMI or SSH, run `openwrt-install-amlogic`, and select model `805` corresponding to the board version.

If you need to flash again, you do not need to short the pads again. Hold the reset button while powering on to enter flashing mode.

## Usage Notes

**Hardware connections**

1. Plug the USB HDMI capture card into the USB port near the Ethernet jack on the OneCloud host, and connect the capture card to the target machine's HDMI output with an HDMI cable.
2. Plug one end of the USB male-to-male cable into the USB port next to the HDMI port on the OneCloud host, and plug the other end into the target machine's corresponding USB port.
3. Make sure all connections are secure, then connect power and Ethernet.

::: warning Hardware safety warning
To avoid potential risks, such as the target device failing to boot or recognize devices, and in very rare cases hardware damage, we strongly recommend taking one of the following safety measures before using a USB male-to-male cable:

Option 1: Cut or remove the red 5V power wire (VCC) in the USB cable, leaving only the data wires (D+/D−) and ground (GND), to prevent back-powering.

Option 2: Insert a USB hub with an independent power switch in the USB link, and make sure its power switch is off when connecting.

Some low-power devices may be back-powered through the USB OTG port from the KVM device when main power is not connected. This can put the device into an abnormal state, and it may still fail to boot normally even after main power is connected later.

**Unless you clearly understand the consequences, use the protections above to keep devices safe.**
:::

![OneCloud hardware connections](/img/image-20240609231232943.png)

**HDMI terminal**

The HDMI terminal displays the device IP address and software version.

**SSH remote login**

SSH is enabled by default on OpenWrt. The initial username and password are `root` / `1234`. Change the default password as soon as possible.

**OpenWrt web login**

OpenWrt provides its web UI on port 8081 by default. The default account and password are the same as SSH: `root` / `1234`. Change the default password as soon as possible.

**Wi-Fi**

Connect to a network under **Network → Wireless** in the OpenWrt web UI.

**Changing the MAC address**

The current image persists the wired interface MAC address in `/etc/one-kvm-image/eth0.mac`. After signing in over SSH, run:

```bash
mkdir -p /etc/one-kvm-image
echo '02:11:22:33:44:55' | tee /etc/one-kvm-image/eth0.mac
reboot
```

To use a different MAC address, replace `02:11:22:33:44:55` in the example.

### ATX Power Management Configuration

This section provides an ATX configuration for OneCloud. Both software settings and hardware wiring must be completed before use.

#### Software

Enter the following GPIO pin data on the settings page and save.

![ATX GPIO software settings](/img/onecloud_atx_gpio_settings.png)

#### Hardware

**Power actions**:

Connect the OneCloud power-on pin to PWR SW+ on the motherboard 9-pin header, and connect the GND pin to PWR SW-.

Connect the OneCloud reset pin to RESET+ on the motherboard 9-pin header, and connect the GND pin to RESET-.

**Power status**:

An optocoupler isolation module is required. An optocoupler module is preferred over a relay module.

Connect POWER LED+ and POWER LED- from the motherboard 9-pin header to the positive and negative input terminals of the optocoupler module respectively (polarity matters). Connect the GND and OUT output terminals of the optocoupler module to the power status LED pad and GND pad on the OneCloud board respectively (polarity does not matter).

Connect HDD LED+ and HDD LED- from the motherboard 9-pin header to the positive and negative input terminals of the optocoupler module respectively (polarity matters). Connect the GND and OUT output terminals of the optocoupler module to the HDD status LED pad and GND pad on the OneCloud board respectively (polarity does not matter).

![OneCloud GPIO pinout](/img/onecloud_gpio_pinout.png)

#### Pin Numbering Reference

If you need to use other pins, refer to the diagram and numbering mapping table below.

![OneCloud GPIO pin numbering reference](/img/oneclou_gpio_list.png)

| Pad number | GPIO after offset | Linux mapping |
| --- | --- | --- |
| 19 | 521 | gpiochip0 line9 |
| 14 | 522 | gpiochip0 line10 |
| 15 | 523 | gpiochip0 line11 |
| 27 | 524 | gpiochip0 line12 |
| 25 | 525 | gpiochip0 line13 |
| 28 | 526 | gpiochip0 line14 |
| 26 | 527 | gpiochip0 line15 |
| 17 | 528 | gpiochip0 line16 |
| 16 | 529 | gpiochip0 line17 |
| 12 | 531 | gpiochip0 line19 |
| 43 | 532 | gpiochip0 line20 |
| 42 | 533 | gpiochip0 line21 |
| 44 | 535 | gpiochip0 line23 |
| 34 | 536 | gpiochip0 line24 |
| 13 | 537 | gpiochip0 line25 |

*Applies to Linux kernel 6.x and later.

#### Result

![ATX power management web UI](/img/onecloud_atx_webui.png)
