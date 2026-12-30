# Lumen OS · Tank Pro Edition/Pocket Amp - Early access

**Unlock your Tank Pro potential.** A new engine engineered to extract unparalleled performance and effect quality from the M-VAVE Tank Pro—with high-quality AM5 with full FIR, NAM A2-Lite, polyvoice synth, up to 4096-tap stereo cabs, dual parallel modes, and M-EFCS interoperability.

**Website:** [28spawn.github.io/lumen-tank-pro](https://28spawn.github.io/lumen-tank-pro/)  
**Discord:** [discord.gg/tKxYQUXwnv](https://discord.gg/tKxYQUXwnv)  

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/N4N31KG5RV)

International - Right now I only have the Tank Pro, contribute if you can to bring Lumen OS to Mvave MK300 and other devices https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/N4N31KG5RV)

BR - Contribua para trazer o Lumen OS para MK300 e outros dispositivos Chave Pix: c1ce767e-48f0-4091-b555-2d6659931c24

[GitHub releases](https://github.com/28spawn/lumen-tank-pro/releases) · [Watch the tour](https://28spawn.github.io/lumen-tank-pro/#video)

![Lumen starting up, footswitch modes, Global EQ, Level match, drums and Companion](assets/lumen-tank-pro-overview.gif)

## Supported devices

| Device | Status |
|---|---|
| **M-VAVE Tank Pro** | Supported |
| **M-VAVE Pocket Amp** | Supported |
| Rebrands of these pedals, such as LEKATO | **Untested, not supported** |

> [!WARNING]
> **Only M-VAVE devices are supported.** The same pedal sold under another brand can have a different memory layout inside, even if it looks identical. Flashing Lumen on it without contacting the developer first might brick the device or leave it unusable. If you have a rebrand, ask on [Discord](https://discord.gg/tKxYQUXwnv) before you flash anything.

> [!WARNING]
> **PT - Apenas dispositivos M-VAVE são suportados.** O mesmo pedal vendido por outra marca (como LEKATO) não foi testado e pode ter a memória organizada de outra forma, mesmo que pareça idêntico. Instalar o Lumen nele sem falar antes com o desenvolvedor pode danificar o aparelho ou deixá-lo inutilizável. Se o seu é de outra marca, pergunte no [Discord](https://discord.gg/tKxYQUXwnv) antes de instalar.

## Highlights

- **Studio-Grade Amp & Cab Engine** — High-quality **AM5 with full FIR**, **NAM A2-Lite**, **Dual GRU**, and **up to 4096-tap stereo cabinet IRs** at 48 kHz.
- **Dual Modes** — Run **NAM + Polyvoice Synth** or **Dual GRU + Dual CAB** in parallel across 12 rig positions and 8 routing layouts.
- **M-EFCS Interoperability** — Import **NAM** files, **NAM A2-Lite** models, and **CAB IRs** directly into your Tank Pro.
- **Performance & Rhythm** — 64 presets × 4 scenes, a **12-slot downbeat-synced stereo looper** (PCM & ADPCM), and a **16-step drum machine** with 11 grooves, 6 synthesized voices, swing, and 1-bar fill.
- **Dedicated Companion App** — Visual rig editor, interactive EQ graph, shared scenes, output profiles (Studio, Headphones, FRFR, Venue), live poly tuner, M-EFCS model & CAB import, full flash backup/recovery, and firmware upload.
- **48 kHz 24-bit USB Audio & MIDI** — Simultaneous dry DI + processed capture, USB playback monitoring, re-amp routing, and USB MIDI.

## Documentation

- **[Installation & Usage Guide (PT / EN)](USER_GUIDE.md)** — Step-by-step instructions for backing up, flashing Lumen firmware, restoring stock v40, and using every feature in Lumen Companion.
- **[New functions on the pedal (EN)](USER_GUIDE.md#new-functions-on-the-pedal)** — Step by step: EQ screen, Preset EQ, LUFS meter, Graphic EQ block, Level match, Saved blocks, footswitches and MIDI switches per preset.
- **[Novas funções no pedal (PT)](USER_GUIDE.md#novas-funções-no-pedal)** — Passo a passo das mesmas funções.
- **[MIDI table](MIDI.md)** — Every MIDI message Tank Pro and Pocket Amp understand and send: presets, scenes, effects, looper, drums, clock and MIDI Learn. Also on the [website](https://28spawn.github.io/lumen-tank-pro/midi.html).
- **[Tabela MIDI (PT)](https://28spawn.github.io/lumen-tank-pro/pt/midi.html)** — Todas as mensagens MIDI do Tank Pro e do Pocket Amp.

## Public Alpha

**Lumen OS Public Alpha** for the M-VAVE Tank Pro is now out! The 320 × 240 device captures are rendered from Lumen OS production LCD UI code in the host-side Virtual Tank Pro emulator; the Companion App screenshot is captured from the Companion 2.0 offline demo.

## Disclaimer & Regulatory Notice

### Non-Commercial Use & Warranty

Lumen OS is an **experimental, independent custom firmware** and a free, noncommercial community project for the M-VAVE Tank Pro, provided **"as-is"**, without warranty of any kind, express or implied (see [LICENSE.md](LICENSE.md)). The author(s) are not affiliated with or endorsed by M-VAVE and accept no liability for any damage, bricked devices, or data loss resulting from the installation or use of this software. Installing and using it is done **at your own risk**.

### Radio Certification (CE / FCC)

Installing third-party firmware modifies the device's original software configuration and may void the manufacturer's warranty as well as its original radio type approvals (such as CE and FCC certifications). While this firmware initializes the radio transceiver using the device's untouched factory RF calibration data and operates within original SDK limits, end users are solely responsible for ensuring their modified device complies with local wireless regulations.

### Factory Calibration & Rollback

This firmware only reads the factory RF calibration sector and does not overwrite or alter it. You can revert to the official M-VAVE stock firmware at any time (see the [Installation & Usage Guide](USER_GUIDE.md)). Always back up your original firmware, presets, and settings before flashing, and keep a copy of your backups on your computer.

## Reporting Bugs

If you run into a bug or unexpected behavior, please open an issue on [GitHub Issues](https://github.com/28spawn/lumen-tank-pro/issues). To help us reproduce and fix it quickly, please include:

- **What happened:** A clear description of the issue (what you expected vs. what actually happened).
- **Circumstances/steps to reproduce:** What you were doing when it occurred (on the pedal or in Lumen Companion) and whether it happens every time or intermittently.
- **Specific settings in use:** Any relevant settings such as routing layout, output profile, dual mode, scenes, footswitch/MIDI/expression assignments, or USB audio mode.
- **Signal chain:** Which blocks were active and in what order (including any custom `.nam`, `.am5`, `.ofx`, or cabinet IR files if applicable).
- **Diagnostics (if available):** Firmware/Companion version and any output from **Read diagnostics** or **Read crash log** in the **Pedal** tab.

## License

Lumen OS firmware and Lumen Companion are licensed under the **[PolyForm Strict License 1.0.0](LICENSE.md)** (`https://polyformproject.org/licenses/strict/1.0.0`). Noncommercial and personal use is permitted; redistribution, modification, and commercial use are not permitted without separate permission.
