# Nikko Studio

Nikko Studio is an open project for building an original French- and Japanese-speaking vocal character: **Nikko**.

## Project principles

- Create an original synthetic voice; do not use Windows voices or browser `speechSynthesis`.
- Do not imitate or clone an identifiable real person.
- Keep speech and singing as separate capabilities built on a shared voice identity.
- Be transparent: the current repository is a UI and engineering scaffold, not a finished voice model.

## Planned components

- **Nikko Talk** — expressive speech from text.
- **Nikko Sing** — singing driven by lyrics, phonemes, notes and timing.
- **Nikko Voice Engine** — phoneme, prosody, acoustic-model and vocoder pipeline.
- **Nikko Local / Cloud** — choose local inference when hardware permits, with an optional cloud path.

## Status

The first version establishes the project structure and interface. It does not yet contain a trained acoustic model, a vocoder, or an authorized voice dataset, so it does not generate natural speech or singing yet.

See [the voice-engine plan](docs/VOICE_ENGINE.md).
