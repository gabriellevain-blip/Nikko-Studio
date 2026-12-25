# Nikko Voice Engine

The first speech backend uses the upstream VoxCPM2 neural TTS model through its official Python API.

- `app.py` — local FastAPI server and neural inference endpoint.
- `launch_windows.bat` — creates a Python environment, installs dependencies and starts the app.
- `tools/prepare_common_voice.py` — prepares a manifest from a separately downloaded Common Voice archive.

The model is downloaded from Hugging Face on first generation. Its weights are not stored here.

No Windows speech API, browser `speechSynthesis`, oscillator, formant-bip or fallback voice is used.

Speech generation is implemented; singing is not yet implemented.
