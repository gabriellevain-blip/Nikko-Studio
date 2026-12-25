# Nikko Studio

Nikko Studio is a custom web interface for creating an original expressive voice for Nikko in French and Japanese.

## GitHub Pages

The website is static and can be published directly with GitHub Pages:

- Repository Settings → Pages
- Deploy from a branch
- Branch: `main`
- Folder: `/(root)`

Website: https://gabriellevain-blip.github.io/Nikko-Studio/

## Voice generation

The custom interface connects to the public Hugging Face Space `inmean/voxcpm2-demo` through the official Gradio JavaScript client. The Space provides VoxCPM2 neural voice design.

**Access requirement:** this Space uses Hugging Face ZeroGPU. Its owner documents that anonymous requests can hit the shared ZeroGPU limit; a Hugging Face access token is required and uses the user's own quota. The token is entered in the page and kept in memory only for that browser session; it is sent to Hugging Face to authorize the request and is not saved by this static site. Never paste a token into a public issue or commit it to this repository.

- [Create a Hugging Face access token](https://huggingface.co/settings/tokens)
- [VoxCPM2 Space](https://huggingface.co/spaces/inmean/voxcpm2-demo)
- [VoxCPM2 model card](https://huggingface.co/openbmb/VoxCPM2)

The page discovers the Space's Gradio API at runtime. The custom Nikko interface is separate from the Space's own UI.

## Limitations

- Speech generation only; singing is not implemented yet.
- The remote Space can sleep, queue requests, change its API, or reach its ZeroGPU quota.
- The voice description is a prompt for voice design, not a separately fine-tuned permanent voice identity.
- Do not upload or clone another person's voice without their permission.
