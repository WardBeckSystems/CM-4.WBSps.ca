# CM-4.WBSps.ca

**CM-4 GUITAR**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 2 units wide: the nearest note and its cents: the six strings and a ±50 cent needle; the cents, green within ±5; the chord now as a chord box.

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules. `tuning()` gives the note, the cents and the string of any pitch in Hz, without the drawing.

## Controls

| Control | What it does |
|---|---|
| Screen | the nearest note and its cents |
| Tuner | the six strings, the one that sounds lit, and a needle of ±50 cents |
| The history | the cents, green within ±5; the newest at the top, 0.1 s a step, 5 minutes at most. Wheel, or one finger: back in time. Ctrl+wheel, or two fingers: zoom the time and the cents. Double click: back to now |
| Chord box | the easiest guitar shape of the chord now |

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the tuner's reading of a pitch |
| `web/CM-4.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) as `CM-4.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
