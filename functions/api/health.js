export async function onRequestGet({ env }) {
  const ready = Boolean(env.MINIMAX_API_KEY);
  return Response.json({
    ok: true,
    ready,
    provider: "MiniMax API via Cloudflare Pages",
    model: "speech-2.8-hd",
    voiceDesign: "MiniMax Voice Design",
    message: ready ? "MiniMax API key configured" : "Secret MINIMAX_API_KEY is missing"
  }, {
    headers: { "Cache-Control": "no-store" }
  });
}