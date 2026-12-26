# Cloudflare Pages integration

Nikko Studio's production target is Cloudflare Pages, not GitHub Pages. The `functions/api/` directory contains the server-side health and speech endpoints. The Pages project must have a Workers AI binding named `AI` and be redeployed after the binding is added.

The browser calls same-origin `/api/health` and `/api/tts`; no local process or browser-side provider key is used. See the root README for setup and billing notes.
