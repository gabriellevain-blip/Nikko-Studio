# Nikko Studio

Nikko Studio is an original voice-design workspace for the character Nikko.

## GitHub Pages

The interface is a static website and can be published from the repository root:

- Repository Settings → Pages
- Deploy from a branch
- Branch: `main`
- Folder: `/(root)`

Website: https://gabriellevain-blip.github.io/Nikko-Studio/

## Voice design workspace

The current web app lets you define and save a detailed voice profile:
- vocal identity and register
- perceived pitch, texture and character
- energy, speaking speed, expressiveness and emotions
- French and Japanese pronunciation preferences
- reference sentences in both languages
- profile variants, local browser saving and JSON export

No Hugging Face login, external voice-site embed, Windows speech engine, or browser speech synthesis is used by this interface.

## Important technical status

This release is the voice-design and specification workspace. It does **not yet generate audio**. GitHub Pages can host the interface but cannot run a large neural speech model or train a custom voice by itself. A separate inference/training engine must be implemented and connected before the Generate Audio feature can be real.

The saved JSON profile is intended to become the configuration input for that dedicated Nikko voice engine. A custom neural voice will also require suitable, licensed training/reference data; the profile alone cannot create a natural voice.
