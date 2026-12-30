# Lumen MIDI table

What the M-VAVE Tank Pro and Pocket Amp respond to, and what they send, with Lumen v0.2.3.

## Connections

| Connection | Tank Pro | Pocket Amp |
|---|---|---|
| USB | In and out | In and out |
| Bluetooth MIDI | In and out | In and out |
| TRS MIDI jack | In only | None |

The pedal listens on **all channels** until you choose one (1 to 16) on the MIDI page under **Channel**. The same setting is used for sending.

The **MIDI page** is in **Settings**. On Tank Pro it's in the **Switches / MIDI** group.

## Works right away

| Message | Value | What it does |
|---|---|---|
| Program Change | 0–63 | Loads a preset. On Tank Pro, 0 = 01A, 1 = 01B … 63 = 16D |
| CC 7 | 0–127 | Preset volume, 0 to 100% |
| CC 11 | 0–127 | Master volume, 0 to 100% (see the expression note) |
| CC 20–31 | 0–63 off, 64–127 on | Turns the block in slot 1–12 off or on. Pocket Amp has 10 slots: CC 20–29 |
| CC 80 | 0–63 stop, 64–127 start | Drums |
| CC 81 | 0, 1, 2, 3 | Scene A, B, C, D |

**Program numbers:** some controllers count from 1 instead of 0. If you always land one preset too far, lower the number by one.

**Expression (Tank Pro):** when the expression pedal is turned on in Companion, **CC 1** and **CC 11** move it instead, and CC 11 no longer changes the master volume.

**Loop running:** if changing the preset or scene would end your loop, the pedal asks first. Send the same message again after 0.4 to 10 seconds to confirm.

### Slot numbers

| Slot | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11* | 12* |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CC | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 |

\* Tank Pro only.

## MIDI Learn: any CC to almost anything

Open the MIDI page, choose one of **Learn 1 to 12**, press PARA and move a control on your MIDI device. Then choose what it does (on Tank Pro, with K1). A learned CC replaces the fixed one above.

| Type | Choices | How it reacts |
|---|---|---|
| Levels | Master, Preset volume | 0–127 = 0 to 100% |
| Tempo | Tempo | 0–127 = 40 to 240 BPM |
| Effect | On/off | 64–127 on, 0–63 off |
| Effect | Any of its knobs | 0–127 = 0 to 100% |
| Volume and presets | Volume −/+, Preset −/+, Bank −/+ | Each value of 64 or more |
| Preset in the bank | Preset A, B, C, D (Tank Pro) | Each value of 64 or more |
| Scenes | Scene A, B, C, D, Next scene | Each value of 64 or more |
| Bypass and tempo | Bypass, Tap tempo, Tempo page | Each value of 64 or more |
| Stomps | Effect 1–4 on/off, Choose 1–4 | Each value of 64 or more |
| Held effects | Mom FX 1–4, Exp FX 1–4 | Active from 64 or more until a value below 64 |
| Drums | Drums page, Drum play, Drum fill | Each value of 64 or more |
| Looper | Looper page, Loop rec, play, stop, undo, clear; Loop places (Tank Pro), Loop save (Pocket Amp) | Each value of 64 or more |
| Pages and modes | Tuner, Edit chain, Save, Scenes, Stomps, Next mode | Each value of 64 or more |
| MIDI out | MIDI 1–4 | Sends that message (see below) |

For these actions, use a **momentary** switch that sends 127 when pressed and 0 when released.

**One preset only:** hold PARA on Learn 1 to 4, once learned, to give it a different action in the current preset. Save the preset to keep it.

## Companion assignments (Tank Pro)

In Companion, **Controls** can also link a CC to an action: 8 for all presets, plus 8 for each preset.

- Block on/off, or any block knob
- Go to a scene or preset, step through presets or banks
- Tap tempo and tempo
- Looper and tuner
- Drums: start/stop, pattern, fill and level
- Loop level, preset volume and A/B mix
- Send a MIDI message

## MIDI clock

On the MIDI page, under **Clock**:

| Setting | What happens |
|---|---|
| Own (default) | Incoming clock is ignored and none is sent |
| Follow | Tempo follows the incoming clock, 40 to 240 BPM. Start and Continue start the drums, Stop stops them |
| Send | Sends clock at the pedal's tempo, plus Start and Stop with the drums |

## What the pedal sends

| When | Message |
|---|---|
| Preset changes on the pedal | Program Change 0–63, if **Send presets** is on |
| Scene changes on the pedal | CC 81, value 0–3, if **Send presets** is on |
| MIDI 1, 2, 3, 4 on a footswitch or key | CC 102, 103, 104, 105 until you change them |
| Clock set to Send | Clock, Start, Stop |

**Send presets** is off until you turn it on. Each of MIDI 1 to 4 can be set to:

| Type | Sends |
|---|---|
| Toggle (default) | CC with 127, then 0 on the next press |
| Tap | CC with 127 on every press |
| Momentary | CC with 127 when pressed, 0 when released |
| Preset | Program Change with the number you choose |

Assign MIDI 1 to 4 to your footswitches or keys in **Settings**, under **Buttons**.

## Advanced: choose an amp or cab

| Send in this order | Result |
|---|---|
| CC 99 = 1, CC 98 = 64, CC 6 = 32 + number | Changes the first amp block to that amp |
| CC 99 = 5, CC 98 = 64, CC 6 = 32 + number | Changes the first cab block to that cab |

The number is the position in the amp or cab list, starting at 0, up to 95. If it doesn't fit in the preset, nothing changes.

## Not used

Notes, pitch bend, aftertouch and Bank Select do nothing. SysEx is used by Lumen Companion.
