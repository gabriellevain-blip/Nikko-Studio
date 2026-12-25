# Nikko Studio

Nikko Studio builds an original expressive synthetic voice for **Nikko**, in French and Japanese.

## What is included now

- Dark web interface for Nikko Talk.
- Local FastAPI service connected to **VoxCPM2** for neural speech generation.
- Original voice design by description (no reference recording required).
- Five expressive delivery presets.
- No Windows voices, browser `speechSynthesis`, or fallback TTS.
- Japanese and French language selection.
- Common Voice manifest-preparation utility (dataset is downloaded separately).

## Run on Windows

1. Install **Python 3.11 (64-bit)**. Python 3.10–3.12 is supported by the upstream VoxCPM2 project.
2. Download this repository from GitHub (Code → Download ZIP) and extract it.
3. Double-click `launch_windows.bat`.
4. The script creates a virtual environment, installs dependencies and starts Nikko Studio at http://127.0.0.1:8000.
5. On first speech generation, VoxCPM2 downloads its model weights automatically. This is a large download; keep the internet connection active.

A CUDA-capable NVIDIA GPU is strongly recommended. The upstream model table lists about 8 GB VRAM for VoxCPM2 on its reference setup. CPU execution may be extremely slow or impractical. The first launch and first generation take longer because dependencies and model weights must be downloaded.

## Architecture and data

- **Speech engine:** VoxCPM2 (Apache-2.0 code/model according to its upstream repository), 2B parameters, 30 languages including French and Japanese, voice design from a text description.
- **Speech data:** Mozilla Common Voice language datasets are CC0. They are primarily curated for ASR (speech recognition), not a ready-made single-speaker TTS corpus. The included script prepares a local manifest only; it does not train a model or copy audio into this repository.
- **Nikko identity:** the initial voice is created from a text description. For a stable custom voice and later fine-tuning, collect a clean, consented corpus recorded specifically for Nikko. Never identify Common Voice contributors or try to reconstruct their identities.
- **Singing:** not implemented in this release. Singing needs note/pitch conditioning, phoneme-to-note alignment, duration control and a suitable singing voice model.

## Run manually

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

Open http://127.0.0.1:8000.

## Repository does not contain model weights

Model weights and Common Voice archives are several gigabytes and are downloaded/managed separately. Do not commit them to GitHub. See [docs/VOICE_ENGINE.md](docs/VOICE_ENGINE.md) and [docs/DATASETS.md](docs/DATASETS.md).

## Upstream references

- [VoxCPM2 source and official usage](https://github.com/OpenBMB/VoxCPM)
- [VoxCPM2 model weights](https://huggingface.co/openbmb/VoxCPM2)
- [Mozilla Common Voice datasets](https://commonvoice.mozilla.org/fr/datasets)
- [Mozilla Common Voice dataset documentation](https://common-voice.github.io/common-voice-docs/en/datasets/)
