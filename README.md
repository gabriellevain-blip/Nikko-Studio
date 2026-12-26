# Nikko Studio

Nikko Studio contains a static interface and an optional local neural voice engine.

## Make Nikko speak

1. Install **Python 3.11 64-bit** on Windows. During installation, enable "Add Python to PATH".
2. Download this repository from GitHub using **Code → Download ZIP**, then extract it.
3. Double-click `launch_windows.bat`.
4. Wait for the engine window to say that Uvicorn is running.
5. Open https://gabriellevain-blip.github.io/Nikko-Studio/ and go to **Les essais**.
6. Enter a French or Japanese sentence and click **Faire parler Nikko**.

The first setup installs Python packages. The first speech request downloads the public VoxCPM2 model weights (several GB), so it needs an internet connection and disk space. No Hugging Face account or token is required. Keep the engine window open while using the website.

## Hardware and limitations

VoxCPM2 is a 2-billion-parameter neural TTS model. The upstream project specifies Python 3.10–3.12, PyTorch 2.5+, and CUDA 12+; its published reference is about 8 GB of VRAM on an NVIDIA GPU. CPU-only operation may be extremely slow or may not fit in memory. The install script does not guarantee compatibility with every PC.

The browser interface connects only to the local engine at 127.0.0.1. Text is sent to that local process and is not sent to a third-party voice website. GitHub Pages itself cannot execute the model.

## Voice identity

Nikko uses a fixed original voice description. The interface does not expose sliders that change her identity. The same seed is used to improve consistency, but voice-design generation is not as consistent as a trained speaker-specific model. A dedicated, authorized reference recording and later fine-tuning would be the next step toward a more stable unique voice.

## Technology

- Interface: HTML/CSS/JavaScript, GitHub Pages.
- Local API: FastAPI.
- Speech model: [OpenBMB VoxCPM2](https://github.com/OpenBMB/VoxCPM), Apache-2.0.
- Languages: French and Japanese.
- No Windows speech, browser speech synthesis, Hugging Face token, or external TTS service.
