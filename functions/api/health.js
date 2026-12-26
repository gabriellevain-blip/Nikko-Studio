export async function onRequestGet({ env }) {
  const ready = Boolean(env.AI && typeof env.AI.run === "function");
  return Response.json({
    ok: true,
    ready,
    provider: "Cloudflare AI",
    model: "minimax/speech-2.8-hd",
    message: ready ? "Voice service configured" : "Workers AI binding named AI is missing"
  }, {
    headers: { "Cache-Control": "no-store" }
  });
}
