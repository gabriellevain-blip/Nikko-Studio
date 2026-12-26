from __future__ import annotations

import threading
import uuid
from pathlib import Path

import soundfile as sf
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from starlette.background import BackgroundTask

ROOT = Path(__file__).resolve().parent
OUTPUTS = ROOT / '.generated'
OUTPUTS.mkdir(exist_ok=True)
app = FastAPI(title='Nikko Voice Engine', version='0.2.0')
app.add_middleware(CORSMiddleware, allow_origins=['https://gabriellevain-blip.github.io','http://127.0.0.1:8000','http://localhost:8000'], allow_methods=['GET','POST'], allow_headers=['Content-Type'])
_model = None
_model_lock = threading.Lock()
_generation_lock = threading.Lock()

NIKKO_IDENTITY = ('An original young feminine anime-inspired character voice; distinctly high-pitched, bright, clear and light, youthful but natural, lively and expressive, with a consistent sweet timbre, crisp articulation and warm energetic presence. Do not imitate any real person. Speak naturally, not like a robot or a GPS.')

class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=700)
    language: str = Field(default='fr', pattern='^(fr|ja)$')

def get_model():
    global _model
    if _model is None:
        with _model_lock:
            if _model is None:
                from voxcpm import VoxCPM
                _model = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False)
    return _model

@app.get('/')
def home():
    return FileResponse(ROOT / 'index.html')

@app.get('/api/health')
def health():
    return {'ok': True, 'model_loaded': _model is not None, 'model': 'openbmb/VoxCPM2', 'identity': 'Nikko fixed voice profile'}

@app.post('/api/tts')
def text_to_speech(request: SpeechRequest):
    text = request.text.strip()
    if not text:
        raise HTTPException(status_code=422, detail='Le texte est vide.')
    language_name = 'French' if request.language == 'fr' else 'Japanese'
    prompt = f'({NIKKO_IDENTITY} Speak fluent {language_name} with natural pronunciation.){text}'
    output = OUTPUTS / f'nikko-{uuid.uuid4().hex}.wav'
    try:
        with _generation_lock:
            model = get_model()
            audio = model.generate(text=prompt, cfg_value=2.0, inference_timesteps=10, seed=42)
            sf.write(str(output), audio, model.tts_model.sample_rate, subtype='PCM_16')
    except Exception as exc:
        output.unlink(missing_ok=True)
        message = str(exc)
        if 'out of memory' in message.lower() or 'cuda' in message.lower():
            message = 'Mémoire GPU insuffisante ou problème CUDA. Vérifie la compatibilité de ton PC.'
        raise HTTPException(status_code=500, detail=f'{type(exc).__name__}: {message}') from exc
    return FileResponse(output, media_type='audio/wav', filename='nikko.wav', background=BackgroundTask(lambda: output.unlink(missing_ok=True)))

if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='127.0.0.1', port=8000)
