# Nikko Voice Engine

## Current speech path

1. The GitHub Pages interface sends text and a language code to the local FastAPI endpoint at `127.0.0.1:8000/api/tts`.
2. The local process loads `openbmb/VoxCPM2` once through the official Python API.
3. A fixed voice-design description for Nikko is prepended to the text. French and Japanese are supported.
4. VoxCPM2 generates neural audio; SoundFile writes a temporary WAV; the browser receives and plays it.
5. The temporary WAV is deleted after the response.

No Windows speech, browser speech synthesis, oscillator, or third-party TTS website is used.

## Model requirements and limits

The upstream project documents VoxCPM2 as a 2B-parameter multilingual TTS model supporting French and Japanese, with voice design from a text description. The code and weights are Apache-2.0. Its reference hardware figure is around 8 GB of VRAM on an NVIDIA GPU. It requires Python 3.10–3.12, PyTorch 2.5+, and CUDA 12+ according to the upstream README. CPU-only use may be extremely slow or may not fit in memory.

The first generation downloads several GB of public model weights. This does not require a Hugging Face account or token.

## Nikko identity

The backend uses one fixed original voice description and a fixed seed. The user interface does not offer sliders to change Nikko's identity. This is voice design, not a trained single-speaker model: some variation between utterances is possible. A consistent unique voice will require an authorized reference recording and a validated speaker-specific training/fine-tuning stage.

## Singing

Singing is not implemented. It will require a singing-capable model and phoneme-to-note timing, pitch, vibrato and dynamics control.

## API

- `GET /` — local copy of the interface.
- `GET /api/health` — local engine status.
- `POST /api/tts` — JSON body `{"text":"Bonjour !","language":"fr"}`; returns WAV audio.
- Allowed languages: `fr`, `ja`.
