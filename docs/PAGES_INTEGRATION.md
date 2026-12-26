# GitHub Pages and local speech engine

GitHub Pages hosts the Nikko Studio interface only. It cannot run the neural model.

The published interface connects to the local Nikko engine at `http://127.0.0.1:8000`. The user starts that engine on their own PC with `launch_windows.bat`. The API allows requests only from the official GitHub Pages origin and localhost.

No Gradio Space, third-party voice website, Hugging Face token, iframe, or external speech account is embedded in the site. The public model weights are downloaded anonymously by the local Python library on first use; no account or access token is required.

See the repository README for installation and hardware requirements.
