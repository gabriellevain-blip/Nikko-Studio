from __future__ import annotations

import threading
import uuid
from pathlib import Path

import soundfile as sf
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from starlette.background import BackgroundTask

from voxcpm import VoxCPM

ROOT = Path(__file__).resolve().parent
OUTPUTS = ROOT / ".generated"
OUTPUTS.mkdir(exist_ok=True)
app = FastAPI(title="Nikko Voice Engine", version="0.1.0")
_model = None
_model_lock = threading.Lock()
_generation_lock = threading.Lock()

VOICE_DESCRIPTIONS = {
    "fr": "An original young feminine voice, bright, high-pitched, clear, lively and expressive, with natural French pronunciation, a light youthful timbre and warm energy.",
    "ja": "An original young feminine voice, bright, high-pitched, clear, lively and expressive, with natural Japanese pronunciation, a light youthful timbre and warm energy.",
}
MOODS = {
    "bright": "cheerful, energetic, smiling, lively delivery",
    "natural": "natural conversational delivery, expressive but balanced",
    "soft": "soft, gentle, calm and warm delivery",
    "surprised": "playful, surprised, sparkling and animated delivery",
    "determined": "confident, determined and clear delivery",
}


class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=1000)
    language: str = Field(default="fr", pattern="^(fr|ja)$")
    mood: str = Field(default="bright", pattern="^(bright|natural|soft|surprised|determined)$")


def get_model():
    global _model
    if _model is None:
        with _model_lock:
            if _model is None:
                # Official VoxCPM2 model card API; weights download on first run.
                _model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
    return _model


@app.get("/")
def home():
    return FileResponse(ROOT / "index.html")


@app.get("/api/health")
def health():
    return {"ok": True, "model_loaded": _model is not None, "model": "openbmb/VoxCPM2"}


@app.post("/api/tts")
def text_to_speech(request: SpeechRequest):
    text = request.text.strip()
    if not text:
        raise HTTPException(status_code=422, detail="Le texte est vide.")
    if request.mood not in MOODS:
        raise HTTPException(status_code=422, detail="Expression vocale inconnue.")

    style = f"{VOICE_DESCRIPTIONS[request.language]} Style: {MOODS[request.mood]}."
    output = OUTPUTS / f"nikko-{uuid.uuid4().hex}.wav"
    try:
        # Keep one generation at a time to avoid exhausting local GPU memory.
        with _generation_lock:
            model = get_model()
            audio = model.generate(
                text=f"({style}){text}",
                cfg_value=2.0,
                inference_timesteps=10,
            )
            sf.write(str(output), audio, model.tts_model.sample_rate, subtype="PCM_16")
    except Exception as exc:
        output.unlink(missing_ok=True)
        raise HTTPException(status_code=500, detail=f"Échec de génération : {type(exc).__name__}: {exc}") from exc

    return FileResponse(
        output,
        media_type="audio/wav",
        filename="nikko.wav",
        background=BackgroundTask(lambda: output.unlink(missing_ok=True)),
    )


app.mount("/assets", StaticFiles(directory=ROOT / "assets", check_dir=False), name="assets")
