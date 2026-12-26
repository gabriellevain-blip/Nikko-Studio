const MAX_CHARS = 700;
const VOICES = {
  fr: "French_MovieLeadFemale",
  ja: "Japanese_DecisivePrincess"
};

function json(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

function decodeBase64Audio(value) {
  const comma = value.indexOf(",");
  const clean = value.startsWith("data:audio/") && comma >= 0 ? value.slice(comma + 1) : value;
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function onRequestPost({ request, env }) {
  if (!env.AI || typeof env.AI.run !== "function") {
    return json({ error: "Le moteur Cloudflare AI n'est pas activé." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Requête invalide." }, 400);
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const language = body.language;
  if (!text || text.length > MAX_CHARS || !Object.hasOwn(VOICES, language)) {
    return json({ error: "Texte vide/trop long ou langue non prise en charge." }, 400);
  }

  try {
    const generated = await env.AI.run("minimax/speech-2.8-hd", {
      text,
      voice_id: VOICES[language],
      speed: 1.03,
      volume: 1,
      pitch: 2,
      emotion: "happy",
      format: "mp3"
    });

    const audio = generated?.result?.audio ?? generated?.audio;

    if (typeof audio === "string" && (audio.startsWith("https://") || audio.startsWith("http://"))) {
      const audioResponse = await fetch(audio);
      if (!audioResponse.ok) {
        console.error("Nikko TTS audio download failed:", audioResponse.status);
        return json({ error: "Le moteur a créé la voix, mais le téléchargement audio a échoué (" + audioResponse.status + ")." }, 502);
      }
      return new Response(audioResponse.body, {
        headers: {
          "Content-Type": "audio/mpeg",
          "Content-Disposition": 'inline; filename="nikko.mp3"',
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    if (typeof audio === "string" && audio.length > 100 && !audio.startsWith("http")) {
      const bytes = decodeBase64Audio(audio);
      return new Response(bytes, {
        headers: {
          "Content-Type": "audio/mpeg",
          "Content-Disposition": 'inline; filename="nikko.mp3"',
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }

    const providerError = generated?.error?.message || generated?.error || generated?.message;
    console.error("Nikko TTS returned no usable audio:", {
      state: generated?.state,
      success: generated?.success,
      error: String(providerError || "no audio field").slice(0, 500),
      topLevelKeys: generated && typeof generated === "object" ? Object.keys(generated) : []
    });
    return json({
      error: "Le moteur vocal n'a pas fourni d'audio.",
      detail: String(providerError || ("Réponse reçue : " + (generated?.state || "format inattendu"))).slice(0, 300)
    }, 502);
  } catch (error) {
    console.error("Nikko TTS exception:", String(error?.stack || error).slice(0, 1000));
    return json({
      error: "Erreur pendant la génération vocale.",
      detail: String(error?.message || error).slice(0, 300)
    }, 502);
  }
}
