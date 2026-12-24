# Hem Window

Capture a garment from a shop tab and preview it on a photo with Pollinations image editing. Includes a Chromium extension.

[Open Hem Window](https://proplat28.github.io/hem-window/) · [Quest 23943](https://github.com/pollinations/pollinations/issues/23943)

[![Made with pollinations.ai](https://raw.githubusercontent.com/pollinations/pollinations/main/packages/ui/src/brand/badge-made-with.svg)](https://pollinations.ai/?ref=badge)

To install, download and unzip the repository, open chrome://extensions, enable Developer mode and Load unpacked → extension. Click the toolbar icon on a shopping page and crop just the clothing. The local crop downloads as a PNG. Choose that file in the fitting room. The extension never sends the full screen to a server.

## Use

Pair your photo with a garment. Compare the original with a virtual fitting. Connect with Pollinations before the first AI action. Requests use your own balance and send submitted content to Pollinations; use only material you have permission to share. Don't include sensitive information. AI output may be wrong. Reload to reset the workspace. No app database or embedded credentials.

## Local development

Run `python3 -m http.server 8080` here, then visit http://localhost:8080/. No build step. AI-assisted project.

![Workspace](screen.png)

## Model eligibility

The only generation request is `POST /v1/images/edits` with `microsoft/mai-image-2.7-flash` and two reference images. The [Pollinations catalog](https://gen.pollinations.ai/models) lists it as `paid_only: false` with up to five references. No chat model is needed.
