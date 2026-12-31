# CM-4.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **CM-4 Guitar** | A TUNER AND THE CHORD SHAPE | [#scanalyzers](https://xtm.wbsps.ca/#scanalyzers) | new module | [web/pitch.ts](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca/blob/main/web/pitch.ts) |
<!-- /made:top -->

**CM-4 GUITAR**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 2 units wide: the nearest note and its cents: the six strings and a ±50 cent needle; the cents, green within ±5; the chord now as a chord box.

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules. `tuning()` gives the note, the cents and the string of any pitch in Hz, without the drawing.

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### CM-4 Guitar

#### What it is for

The CM-4 is a tuner for a guitar, with a box that shows how to play the present chord. Use it to tune before a show, or to play along with a song.

#### How it works

The page finds the nearest note in the metered sound and how far away it is, in cents. A cent is 1/100 of the step between two keys. The tuner shows which of the six strings, E A D G B E, is nearest. The chord box shows the easiest shape for the chord that the CM-1 finds.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Note screen** | Shows the nearest note and its distance in cents. |
| 2 | **Tuner** | Shows the six strings and a needle from −50 to +50 cents. The nearest string is green within ±5 cents, else red. |
| 3 | **Chord box** | Shows the strings, the frets and the fingers of the chord. A cross is a string that you do not play. A circle is an open string. |
| 4 | **Cents window** | Shows the distance from the note over time, green within ±5 cents. The newest sound is at the top. Turn the wheel, or move one finger, to go back up to five minutes. Hold Ctrl and turn the wheel to zoom. A double-click goes back to now. The zoom also changes the scale of the cents. |

#### How to tune a guitar

1. Hold the key of INPUT 1 and pick the guitar.
2. Play one string and let it sound.
3. Look at the Tuner to see which string it finds.
4. Turn the peg until the string is green.
5. Do the same for the other five strings.

**Result:** Each string is green, with the needle in the middle.

#### How to play along with a song

1. Hold the key of INPUT 1 and pick the song.
2. Look at the Chord box when the chord changes.
3. Put your fingers on the dots and do not play the crossed strings.

**Result:** You play the easiest shape of the chord that sounds.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The Tuner jumps between strings. | More than one string sounds. | Stop the other strings with your hand and play one string. |
| The Chord box shows no chord or no shape. | No clear chord sounds, or the box has no shape for it. | Play all strings of the chord and let them sound. |
| The screen does not react to a quiet sound. | The module takes a sound below about −50 dBFS as silence. | Turn the source up at its fader or its own output. |
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the CM-4 Guitar" height="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: SCANALYZERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number CM-4 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#scanalyzers](https://xtm.wbsps.ca/#scanalyzers).

1. HOLD input key 1 to open the list.
2. PICK the input of your guitar.
3. PUSH one string, and let it ring.
4. TURN its peg until the cents read 0.
5. WATCH the marks turn green: in tune.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| Screen | the nearest note and its cents |
| Tuner | the six strings, the one that sounds lit, and a needle of ±50 cents |
| The history | the cents, green within ±5; the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom the time and the cents. Double click: back to now |
| Chord box | the easiest guitar shape of the chord now |

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `tuning(hertz)` | [web/CM-4.ts](web/CM-4.ts) | Gives the nearest note and its cents, and the string when the note is an open string (E2 A2 D3 G3 B3 E4); null for no pitch. |
| `drawCents(surface, rows)` | [web/CM-4.ts](web/CM-4.ts) | Draws the cents of each step (±50 across) with the in-tune band down the middle. |
| `drawTuner(surface, reading)` | [web/CM-4.ts](web/CM-4.ts) | Draws the tuner: the six strings (the string that sounds is lit), a cents scale and its needle. |
| `drawShape(surface, chord)` | [web/CM-4.ts](web/CM-4.ts) | Draws the chord now as a guitar chord box: its easiest shape (AUDIO.GuitarChordTab's voicings). |
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// The tuner's reading of a pitch, without the drawing.
import { autoCorrelate } from '../../web/pitch';
import { tuning } from '../web/CM-4';

const rate = 48000; // 111 hertz: an A string a little sharp
const sound = Float32Array.from({ length: 4096 }, (_, sampleIndex) => 0.3 * Math.sin((2 * Math.PI * 111 * sampleIndex) / rate));
const reading = tuning(autoCorrelate(sound, rate)); // null when there is no pitch
console.log(reading?.note, reading?.cents, 'cents, string', reading?.string);
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Scanalyzers.WBSps.ca/CM-4.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder.
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md).
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the tuner's reading of a pitch |
| `web/CM-4.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) as `CM-4.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
