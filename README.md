# Cadence extensions

This repository is a starter library for [Cadence](https://github.com/Serendeep/cadence). It includes lessons, practice scrambles and a theme. Each extension is JSON data. Cadence never executes code from a pack.

## Use the library

In builds with **Extensions → Library → Add a library**, paste the repository URL, preview the collection and choose **Save library**. Review and install individual packs. Use **Refresh** to check for changes. Removing the library keeps installed packs.

## Make your own

1. [Fork this repository](https://github.com/Serendeep/cadence-extensions/fork). In [collection.json](collection.json), change the collection name, author and HTTPS profile link.
2. Pick the entries to include. Add text lessons under `packs/`, interactive lessons under `interactive/`, and themes or practice puzzles under `extras/`. Match each filename to its pack ID. Set a description and release such as `1.0.0`. For an optional screenshot, add a PNG, JPG or WebP beside `library.json` and set `screenshot` to its filename.
3. Run `node build.mjs` to generate [library.json](library.json). Run `node build.mjs --check` to check the file. The library limit is 32 entries and 64 KiB of JSON. Screenshot files are separate.
4. Commit the generated file with the sources and share your public GitHub repository link. Cadence reads `library.json` from main. You can also share a direct HTTPS file link with public CORS access. Use **Copy library link** inside Cadence to share a prefilled preview.

For a one-file collection, **Create a library** in Cadence exports selected installed packs. Host the file yourself. If you use this repository's build workflow, edit the source files and regenerate it before committing.

## Practice extensions

- [Cross ladder](extras/cross-ladder.json) includes eight short 3×3 scrambles.
- [Track an F2L pair](interactive/pair-tracking.json) works both front slots. [Screenshot](pair-tracking.png)
- [Ortega face recognition](interactive/ortega-faces.json) compares two 2×2 cases. [Screenshot](ortega-faces.png)
- [Pocket cube warmup](extras/pocket.json) provides three short scrambles.
- [Tide](extras/tide.json) applies a dark theme with a sea-green accent.

## Editor themes

[Mocha](extras/mocha.json) is a full theme exported from the Cadence theme editor. It includes the palette, timer font, weight, size and six sticker colours. Import it from **Extensions → Add or share**. It stays outside the starter collection so older clients can read the entire library. To include it in your fork, add an entry for `extras/mocha.json` in `collection.json` and rebuild.

## Text lessons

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
