const MAX_CHARS = 700;
const VOICES = {
  fr: "French_MovieLeadFemale",
  ja: "Japanese_DecisivePrincess"
};

export async function onRequestPost({ request, env }) {
  if (!env.AI || typeof env.AI.run !== "function") {
    return Response.json({ error: "Le moteur Cloudflare AI n'est pas encore activé." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const language = body.language;
  if (!text || text.length > MAX_CHARS || !Object.hasOwn(VOICES, language)) {
    return Response.json({ error: "Texte vide/trop long ou langue non prise en charge." }, { status: 400 });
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

    const audioUrl = generated?.result?.audio || generated?.audio;
    if (!audioUrl || typeof audioUrl !== "string") {
      return Response.json({ error: "Le fournisseur n'a pas retourné de fichier audio exploitable." }, { status: 502 });
    }

    const audioResponse = await fetch(audioUrl);
    if (!audioResponse.ok) {
      return Response.json({ error: "Impossible de récupérer le fichier audio généré." }, { status: 502 });
    }

    return new Response(audioResponse.body, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": 'inline; filename="nikko.mp3"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    return Response.json({
      error: "Erreur pendant la génération vocale.",
      detail: String(error?.message || error).slice(0, 300)
    }, { status: 502 });
  }
}
