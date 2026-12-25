# Voice data and licences

## Mozilla Common Voice

Official dataset catalogue: https://commonvoice.mozilla.org/fr/datasets

Official documentation: https://common-voice.github.io/common-voice-docs/en/datasets/

- Language datasets are CC0 according to Mozilla's documentation; check the exact licence shown for the selected release.
- Since Common Voice 23.0, downloads are handled through Mozilla Data Collective.
- A release contains audio clips and TSV metadata linking each clip to its text.
- The corpus is crowdsourced and multi-speaker. It is mainly designed for speech recognition, not as a ready-to-use single-speaker TTS voice.
- The dataset rules prohibit attempts to determine contributors' identities. Nikko Studio must not do that.

The local utility `tools/prepare_common_voice.py` creates a manifest for exploration. It does not download the archive, redistribute it, or train a model.

## Creating a distinct Nikko voice

VoxCPM2 already supports voice design from a natural-language prompt. That is the initial route used by Nikko Talk. To create a more stable, personalized vocal identity later, record an original set of phrases specifically for Nikko, with clear permission from the speaker and permission to use the recordings for machine-learning training. Keep the consent record and dataset licence with the corpus.

Do not take random sound clips from the internet and combine them into a synthetic person. Sound fragments are not a complete speech model: pronunciation, coarticulation, timing, pitch and prosody must be learned together.

## Not included in GitHub

Do not commit downloaded audio archives, model checkpoints, cache folders or generated WAV files. They are large and may have separate access/usage conditions.
