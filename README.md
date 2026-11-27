# ISDT Air Card

[![GitHub Release](https://img.shields.io/github/v/release/mtheli/isdt_air_card)](https://github.com/mtheli/isdt_air_card/releases)
[![License: MIT](https://img.shields.io/github/license/mtheli/isdt_air_card)](LICENSE)

Custom Lovelace card for [ISDT Air BLE](https://github.com/mtheli/isdt_air_ble) chargers and adapters in Home Assistant. Select your device and all entities are discovered automatically. Adapts to your HA theme (light & dark).

> [!IMPORTANT]
> **The card now ships with the [ISDT Air BLE integration](https://github.com/mtheli/isdt_air_ble)** (v0.11.0 and newer), no separate installation needed anymore. If you installed the card from this repository, please remove it: remove *ISDT Charger Card* in the Marketplace (in HACS before Home Assistant 2026.11; this also removes the dashboard resource), or delete the manually added resource. Your dashboards keep working unchanged, the card type stays `custom:isdt-charger-card`.
>
> This repository remains the home of the card's source code and issue tracker, but there will be no further standalone releases. Card updates ship with integration releases.

The layout is picked automatically from the device model:

### Charger (C4 Air, A8 Air, NP2 Air, …) and LiPo balance chargers (Air 8, K2 Air, K4)

![ISDT Charger Layout](images/screenshot.png)

### Adapter (MASS2)

<a href="images/screenshot-mass2.png"><img src="images/screenshot-mass2.png" alt="ISDT Adapter Layout" width="500"></a>

Port schedule (click a USB-C tile) and quiet hours (speaker icon in the header):

| Port schedule | Quiet hours |
| :---: | :---: |
| <a href="images/screenshot-mass2-schedule.png"><img src="images/screenshot-mass2-schedule.png" alt="Port schedule popup" width="414"></a> | <a href="images/screenshot-mass2-quiet-hours.png"><img src="images/screenshot-mass2-quiet-hours.png" alt="Quiet hours in the sound popover" width="414"></a> |

### BattAir packs (`custom:isdt-battair-card`, beta)

A separate card lists every BattAir pack and plugin, one line per pack. Packs with a problem move to the top with the problem in red, other states show as icons. No device selection: the card finds all packs by itself.

![ISDT BattAir Card](images/screenshot-battair.png)

## Features

### Charger layout
- **Battery-shaped slots** with liquid fill level, wave animation & bubbles
- **Header** with input voltage, current, power, total charging current, beep toggle
- **Per-slot details**: voltage, current, live charge timer, battery type, mAh/Wh
- **Status animations**: green glow (charging), blue (done), red pulse (error)

### Adapter layout (MASS2)
- **Power gauge ring** showing total W of device maximum, plus active-port count and load %
- **8-port grid** — 6× USB-C and 2× USB-A tiles, each with watts, V/A, protocol badge (PD/FAST) and load bar
- **Sound popover** in the header — click the speaker icon to pick Mute / Low / Med / High, and set the quiet hours (on/off, from/to, days)
- **Port schedules** — click a USB-C tile to set its scheduled output: on/off, on and off time, days, and *Turn on now* / *Back to schedule* while the schedule has the port off
- **Schedule state on the tiles**: clock icon while a schedule runs, dashed yellow border with the next on time while the port waits, purple border while it is forced on
- **Rename-aware**: port labels follow `name_by_user` when you rename a sub-device in the HA UI ("USB-A1" → "Toothbrush")
- **Pulse-charging safe**: the tile state follows the integration's phantom-load filter, so actively charging devices (e.g. a NiMH charger on USB-C) don't flip between active/off

### BattAir card
- **One line per pack**: name, cells, capacity, average cell voltage, charge bar and level
- **Problems in red** instead of the sub line: error log, low cell voltage, temperature below 5 °C or above 45 °C; these packs sort to the top
- **Icons** for every active warning, including storage discharge and transport mode
- **Out-of-range packs** stay in the list with the time they were last seen
- **Options**: `title`, `sort` (`name`, `charge`, `last_seen`), `hide_unavailable`, `show_cycles`

### Both
- **Device-based setup** — select your ISDT device, no entity prefix needed
- **Auto-discovery** of all entities via device identifiers and translation keys
- **HA theme-aware** — automatically adapts to any light or dark theme
- **Click any tile** to open the HA more-info dialog

## Installation

Install the [ISDT Air BLE integration](https://github.com/mtheli/isdt_air_ble), the card comes with it. The integration registers the card as a dashboard resource itself.

### Development

`npm install`, then `npm run watch` for a local build in `dist/`. Release builds are made by `scripts/sync_card.sh` in the integration repository, which stamps the integration version into the card.

## Configuration

```yaml
type: custom:isdt-charger-card
device_id: <your-device-id>
```

The card uses HA's native device picker — just select your ISDT charger from the dropdown. All entities are discovered automatically.

### Options

| Option | Default | Description |
|--------|---------|-------------|
| `device_id` | *(required)* | ISDT Air BLE device ID |
| `title` | device name | Override the card title |
| `show_header` | `true` | Show header with input stats |
| `show_schedules` | `true` | MASS2: show the quiet hours and port schedule controls and states |

## Status Colors

| Status | Color | Effect |
|--------|-------|--------|
| Empty | Dimmed | Battery-off icon |
| Idle | Neutral | Subtle fill |
| Charging | Green | Glow + wave + bubbles |
| Done | Blue | Glow |
| Error | Red | Pulsing border |

## Related

- [ISDT Air BLE Integration](https://github.com/mtheli/isdt_air_ble) — the Home Assistant integration this card is built for

## Disclaimer

This is an independent community project and is not affiliated with, endorsed by, or sponsored by ISDT. All product names, trademarks, and registered trademarks are property of their respective owners.

## License

MIT
