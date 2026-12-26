# Nikko Voice Engine

The speech backend uses the official VoxCPM2 neural TTS Python API.

- `app.py` — local FastAPI server and neural inference endpoint.
- `launch_windows.bat` — creates a Python environment, installs dependencies and starts the app.
- `requirements.txt` — Python packages.

The public model weights are downloaded on first use. No Hugging Face login or token is required. The model requires a compatible local environment; see the root README for hardware and setup details.

No Windows speech API, browser `speechSynthesis`, oscillator, formant beeps, or external voice website is used.

Speech generation is connected in the interface. Singing is not yet implemented.
