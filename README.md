# Cadence extensions

Install local lesson packs in [Cadence](https://github.com/Serendeep/cadence) v0.2.0 or later. Each pack contains plain text. Cadence runs no code from a pack.

| Puzzle | Lesson pack | What you practise |
| --- | --- | --- |
| 3×3 | [Quiet hands](packs/quiet-hands.json) | Finding pauses and tracking the next pair |
| 2×2 | [Plan a layer](packs/first-layer.json) | Matching corners on two faces |
| Clock | [Dial tracking](packs/dial-tracking.json) | Predicting linked turns |
| Pyraminx | [Tip check](packs/tip-check.json) | Remembering the hidden tip |

## Interactive packs

These require the [version 2 importer](https://github.com/Serendeep/cadence/pull/35). Cadence v0.2.0 supports the four text packs above.

| Puzzle | Example | Feature |
| --- | --- | --- |
| 3×3 | [Corner return](interactive/corner-return.json) | Two lessons share one starting position |
| Clock | [Clock alignment](interactive/clock-alignment.json) | Play setup and solution on a dial diagram |
| Square-1 | [Find the cut](interactive/square-one-slice.json) | Check alignment before a slice |

Use `setup` for starting moves and `alg` for playback. A named `state` references the pack’s `states` map instead of a separate setup. Omit the algorithm for a position-only exercise. With only an algorithm, the player sets up its inverse. Use an empty setup string for a solved start.

## Install

1. Open a pack above and select **Download raw file** on GitHub.
2. In Cadence, open **Settings → Extensions → Add pack** and select the JSON file.
3. If prompted, review the steps and select **Install pack**. Choose **Open Learn** or select the matching puzzle in Learn. On a phone, tap **Browse lessons**.

Packs stay on the device. To update a pack, remove the old version in Extensions and import the new file. Export a copy first if you have local edits.

## Contribute

Copy a pack and give it a unique ID and filename. Use lowercase letters, digits and hyphens, beginning with a letter or digit. Keep pack and lesson IDs stable across revisions so saved notes still match. Choose an [event ID](https://github.com/Serendeep/cadence/blob/v0.2.0/src/lib/events.ts) and write one to ten short steps per lesson. The limit is 32 lessons and 64 KiB per file.

Add the pack to the table and open a pull request. CI validates every pack with the Cadence importer and puzzle models. To run it locally with Node 24 and a Cadence checkout that includes the interactive importer and installed dependencies, use `node validate.mjs /path/to/cadence`.

Licensed under [GPL-3.0-or-later](LICENSE).
