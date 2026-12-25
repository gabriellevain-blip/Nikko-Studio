# GitHub Pages speech integration

## Why this architecture

GitHub Pages hosts static files only; it cannot run the Python inference server or hold a large neural model process. The web page therefore embeds a remote Gradio Space using the supported `gradio-app` custom element.

## Current endpoint

Space: `inmean/voxcpm2-demo`

Embed:
```html
<script type="module" src="https://gradio.s3-us-west-2.amazonaws.com/5.20.1/gradio.js"></script>
<gradio-app space="inmean/voxcpm2-demo"></gradio-app>
```

The Space must remain publicly accessible and operational. The remote service handles model loading and inference. GitHub Pages cannot guarantee its availability or performance.

## Nikko voice design prompt

`Original young feminine voice for the character Nikko; bright, high-pitched, clear, lively and expressive, youthful but natural, cheerful energy, crisp French or Japanese pronunciation. Do not imitate any real person.`

Paste this into the Space's Control Instruction field. This creates a voice from a text description; it is not fine-tuning or a persistent dedicated voice identity.

## Limitations

- Speech only; singing is not implemented.
- The embedded service may sleep, queue jobs, impose quotas or change its UI.
- Text and audio requests are processed by Hugging Face's service.
- Do not expose private API tokens in GitHub Pages client-side code.
- A dedicated backend would be needed for private credentials, custom endpoints, stronger availability or a bespoke API.
