# Nikko Voice Engine — implementation notes

## Implemented speech path

1. The browser sends text, language and an expression preset to the local FastAPI endpoint `POST /api/tts`.
2. The backend loads `openbmb/VoxCPM2` once through the upstream `VoxCPM.from_pretrained` API.
3. A voice-design description is prepended to the text. French and Japanese use separate pronunciation descriptions.
4. VoxCPM2 generates neural audio; SoundFile writes a temporary WAV; the browser receives and plays it.
5. Temporary audio is deleted after the response.

No browser TTS, Windows voice, oscillator, or synthetic beep fallback exists.

## Model choice

VoxCPM2 was selected because its upstream repository documents:
- 2B parameter multilingual TTS;
- French and Japanese among 30 supported languages;
- voice design from a natural-language description without a reference clip;
- controllable expressive delivery;
- Apache-2.0 code and weights;
- approximately 8 GB VRAM in the upstream performance table (hardware-dependent).

The model is large. The first run downloads weights and needs an internet connection. A capable NVIDIA GPU is strongly recommended; CPU generation can be very slow.

## Nikko voice profile

The current initial profile describes an original young feminine voice: high-pitched, clear, lively, energetic and expressive. It is not intended to imitate any real singer, actor or voice actor. Mood prompts adjust delivery, not identity.

For a more consistent identity, the next phase should record an original corpus specifically for Nikko with the speaker's informed permission, clean microphone technique, varied phonemes, French and Japanese phrases, and consistent recording conditions. Fine-tuning should only begin after verifying the exact upstream training procedure and data licences.

## Dataset: Mozilla Common Voice

Common Voice language datasets are released under CC0, but the official documentation describes their contents and tools primarily in the context of speech recognition. They are multi-speaker, crowdsourced recordings, not a clean single-speaker vocaloid voice pack.

Use the included manifest utility only to inventory a downloaded dataset locally. It does not merge speakers into a fake identity, identify contributors, or train the TTS model. Respect the dataset's no-speaker-identification condition.

## Singing is a separate milestone

Speech synthesis is now wired to a neural model. Singing is not implemented. A proper singing engine will need:
- lyrics and language-aware phonemization;
- phoneme-to-note alignment;
- note pitch and syllable duration control;
- vibrato, dynamics, breath and expression controls;
- a singing-capable acoustic model and vocoder.

Do not claim singing works until those components are actually integrated and tested.

## API

- `GET /` — Nikko Studio interface.
- `GET /api/health` — local engine status.
- `POST /api/tts` — JSON body: `{"text":"Bonjour !","language":"fr","mood":"bright"}`; returns WAV audio.

Allowed languages: `fr`, `ja`. Allowed moods: `bright`, `natural`, `soft`, `surprised`, `determined`.
