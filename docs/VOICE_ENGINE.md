# Nikko Voice Engine — architecture

## Objective

Build an original, expressive voice for Nikko in French and Japanese. The engine must not call Windows voices, browser `speechSynthesis`, or a generic system TTS fallback.

## Speech pipeline

1. **Text normalization** — language-aware normalization and sentence segmentation.
2. **Phonemization** — convert text into phonemes using French or Japanese pronunciation rules.
3. **Prosody planning** — predict or control phoneme duration, stress/accent, intonation, rhythm, pauses and emotion.
4. **Neural acoustic model** — generate an acoustic representation such as a mel spectrogram from phonemes and prosody.
5. **Vocoder** — synthesize the waveform from the acoustic representation.
6. **Post-processing** — loudness, trimming and audio format conversion without changing the voice identity.

Phonemes are a linguistic representation, not a voice by themselves. A natural voice requires a trained acoustic model and a suitable vocoder.

## Singing pipeline

Singing shares the voice identity and pronunciation front end, but adds explicit musical control:

- lyric-to-phoneme alignment;
- note pitch and syllable duration;
- tempo and rhythm;
- vibrato, intensity and phrasing;
- expressive transitions between notes.

## Model and data requirements

- Select a multilingual architecture that supports French and Japanese or can be adapted for both.
- Verify model, code, dataset and voice-data licenses before use.
- Use only voice recordings for which the project has permission and documented rights.
- Do not clone or imitate an identifiable person without authorization.
- Record dataset provenance, consent, permitted uses and attribution requirements.

## Runtime modes

- **Local:** run inference on-device when the hardware and model size allow it.
- **Cloud:** optional remote inference for less capable devices. It must be explicit, secure and clearly described to the user.

## Current implementation status

This repository currently contains a user-interface scaffold and this architecture note only. It does not include trained weights, a vocoder, a voice corpus, or working speech/singing inference. The interface intentionally does not fake audio output.
