# Voice Engine

The production speech path is Cloudflare Pages Functions → Cloudflare AI binding → MiniMax Speech 2.8 HD.

The first iteration uses temporary French and Japanese system voices. It is an online proof of concept, not yet Nikko's final unique voice. A later phase can use MiniMax voice design or an authorized reference recording to create a dedicated voice ID, subject to provider capabilities, terms and cost.

Singing is not implemented. It will require a singing-capable model and phoneme-to-note timing, pitch, vibrato and dynamics control.

API endpoints:
- GET /api/health — checks that the Cloudflare AI binding is available.
- POST /api/tts — accepts text and language (`fr` or `ja`) and returns MP3 audio.

No local executable, Python installation, Windows speech API, or browser speech synthesis is required for visitors.
