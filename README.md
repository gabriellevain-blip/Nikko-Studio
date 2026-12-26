# Nikko Studio

Nikko Studio is a browser-based voice studio. The interface is hosted on Cloudflare Pages and speech is generated server-side through the Cloudflare AI binding.

## Cloudflare deployment

1. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
2. Select gabriellevain-blip/Nikko-Studio.
3. Leave the build command empty and set the output directory to the repository root (/).
4. In the new Pages project, open Settings → Bindings → Add → Workers AI.
5. Set the variable name to exactly AI, save, and redeploy.

The repository includes Pages Functions under functions/api/. They keep provider calls on the server; no API key is exposed in the browser. The AI binding must be enabled on the Cloudflare account, and the account must have the necessary AI billing/credits for the selected third-party model. Cloudflare documents that third-party model usage is billed through Unified Billing.

## Temporary voice engine

The first online engine is MiniMax Speech 2.8 HD through Cloudflare AI. It supports French and Japanese, expressive speech, and voice cloning. Nikko currently uses separate temporary system voices for French and Japanese:
- French: French_MovieLeadFemale
- Japanese: Japanese_DecisivePrincess

These are temporary voices, not Nikko's final unique voice. The next stage is to create a dedicated voice design or clone from an audio reference for which the project has permission. Do not present the temporary voices as the definitive Nikko voice.

## Costs

MiniMax Speech 2.8 HD is listed by Cloudflare at $0.0001 per character. This is not a guaranteed free service. Check the Cloudflare AI billing page before enabling public use. Add rate limiting and usage controls before opening the endpoint to the public.

## Privacy and safety

The text entered by a visitor is sent to Cloudflare and the selected model provider to generate speech. Do not send sensitive personal information. The API limits input length and only accepts French or Japanese requests.
