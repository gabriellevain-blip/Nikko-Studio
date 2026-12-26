const PROMPT = "A distinctive original youthful feminine character voice for a fictional anime-inspired virtual singer named Nikko. Bright, clear, naturally high-pitched but not squeaky, light and agile, warm and friendly, lively and expressive with a playful smile in the tone. Natural conversational rhythm, crisp consonants, smooth connected vowels, believable breaths and subtle pitch movement. Must pronounce both French and Japanese naturally with the same recognizable vocal identity. Avoid robotic flatness, childish caricature, excessive sweetness, exaggerated anime squealing, whispering, or synthetic metallic timbre.";
const PREVIEW = "Salut ! Moi, c'est Nikko. Je suis tellement contente de te rencontrer !";
function json(data, status = 200) { return Response.json(data, { status, headers: { "Cache-Control": "no-store" } }); }
function hexToBase64(hex) {
  if (typeof hex !== "string" || !hex.length || hex.length % 2 || !/^[0-9a-f]+$/i.test(hex)) throw new Error("Audio d'essai MiniMax invalide.");
  let binary = "";
  for (let i = 0; i < hex.length; i += 2) binary += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16));
  return btoa(binary);
}
export async function onRequestPost({ request, env }) {
  if (!env.MINIMAX_API_KEY) return json({ error: "La clé MiniMax manque dans Cloudflare (MINIMAX_API_KEY)." }, 503);
  try {
    const response = await fetch("https://api.minimax.io/v1/voice_design", {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.MINIMAX_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: PROMPT, preview_text: PREVIEW, aigc_watermark: false })
    });
    const result = await response.json();
    if (!response.ok || result?.base_resp?.status_code !== 0 || !result?.voice_id || !result?.trial_audio) {
      const detail = result?.base_resp?.status_msg || result?.error?.message || ("HTTP " + response.status);
      console.error("MiniMax voice design error:", response.status, result?.base_resp?.status_code, detail);
      return json({ error: "MiniMax n'a pas pu créer la voix de Nikko.", detail: String(detail).slice(0, 300) }, 502);
    }
    return json({ voiceId: result.voice_id, previewAudio: hexToBase64(result.trial_audio), previewText: PREVIEW });
  } catch (error) {
    console.error("Nikko voice design exception:", String(error?.stack || error).slice(0, 1000));
    return json({ error: "Erreur pendant la création de la voix.", detail: String(error?.message || error).slice(0, 300) }, 502);
  }
}