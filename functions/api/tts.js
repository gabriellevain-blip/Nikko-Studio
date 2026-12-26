const MAX_CHARS = 700;
const API_URL = "https://api.minimax.io/v1/t2a_v2";
function json(data, status = 200) { return Response.json(data, { status, headers: { "Cache-Control": "no-store" } }); }
function hexToBytes(hex) {
  if (typeof hex !== "string" || !hex.length || hex.length % 2 || !/^[0-9a-f]+$/i.test(hex)) throw new Error("Format audio MiniMax invalide.");
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}
export async function onRequestPost({ request, env }) {
  if (!env.MINIMAX_API_KEY) return json({ error: "La clé MiniMax manque dans Cloudflare (MINIMAX_API_KEY)." }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const voiceId = typeof body.voiceId === "string" ? body.voiceId.trim() : "";
  const language = body.language;
  if (!text || text.length > MAX_CHARS || !voiceId || !["fr", "ja"].includes(language)) return json({ error: "Texte vide/trop long, voix Nikko absente ou langue non prise en charge." }, 400);
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.MINIMAX_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "speech-2.8-hd", text, stream: false,
        language_boost: language === "ja" ? "Japanese" : "French",
        voice_setting: { voice_id: voiceId, speed: 1.03, vol: 1, pitch: 2, emotion: "happy" },
        audio_setting: { sample_rate: 32000, bitrate: 128000, format: "mp3", channel: 1 }
      })
    });
    const result = await response.json();
    if (!response.ok || result?.base_resp?.status_code !== 0 || !result?.data?.audio) {
      const detail = result?.base_resp?.status_msg || result?.error?.message || ("HTTP " + response.status);
      console.error("MiniMax TTS error:", response.status, result?.base_resp?.status_code, detail);
      return json({ error: "MiniMax n'a pas pu générer la voix.", detail: String(detail).slice(0, 300) }, 502);
    }
    return new Response(hexToBytes(result.data.audio), { headers: {
      "Content-Type": "audio/mpeg", "Content-Disposition": 'inline; filename="nikko.mp3"',
      "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"
    }});
  } catch (error) {
    console.error("Nikko TTS exception:", String(error?.stack || error).slice(0, 1000));
    return json({ error: "Erreur pendant la génération vocale.", detail: String(error?.message || error).slice(0, 300) }, 502);
  }
}