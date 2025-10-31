# tts-translate-app

A small web app that demonstrates translating text and producing speech (TTS). The repository contains a tiny API (server-side translation/TTS logic) and a simple static front-end in `public/` which lets you enter text, translate it, and listen to the result.

## Key features

- Translate input text to another language (single-step flow)
- Produce speech from the translated text (Text-to-Speech)
- Minimal, easy-to-read code — suitable as a demo or starting point

## Repository layout

```
package.json
pnpm-lock.yaml
api/
    translate.js       # server-side translation + TTS logic
public/
    index.html         # front-end UI
    script.js          # front-end JS wiring
    styles.css         # styles for the demo
```

## Prerequisites

- Node.js (v14+ recommended)
- pnpm (preferred) or npm

If you don't have pnpm installed you can use npm, however this project contains a `pnpm-lock.yaml` suggesting pnpm was used to manage deps.

Install pnpm (if you want):

```bash
npm install -g pnpm
```

## Install

From the project root:

```bash
# with pnpm (recommended when a pnpm-lock is present)
pnpm install

# or with npm
npm install
```

## Run / Development

There are a few simple ways to run this demo depending on how the app is wired in `package.json`.

1) If the project contains a start/dev script (check `package.json`), run:

```bash
# pnpm
pnpm start

# or npm
npm start
```

2) If there is no script, you can run the API directly and serve the `public/` folder with a static server.

```bash
# start the API directly (if api/translate.js is a Node server)
node api/translate.js

# serve the front-end folder (example: using 'serve' package)
npx serve public
```

3) Alternatively open `public/index.html` in your browser for a quick local preview (some features that call the API may require a local server to avoid CORS/file restrictions).

## Usage

- Open the front-end (e.g., http://localhost:5000 or whichever port your static server uses)
- Enter text you want translated
- Choose a target language (if UI exposes language options)
- Click Translate / Speak (UI text may vary)

The front-end calls the server-side code in `api/translate.js` to perform translation and/or generate audio output. See `api/translate.js` for implementation details and expected request/response shapes.

## API (developer notes)

- The API code lives in `api/translate.js`. It typically exposes an endpoint that accepts text and a target language and returns either translated text and/or audio data.
- If you plan to change provider keys (e.g., cloud TTS or translation providers), look for environment-driven configuration in `api/translate.js` and keep secrets out of the repo, use environment variables or a `.env` file.

Example (conceptual) request shape that the front-end might send:

```json
{
  "text": "Hello, how are you?",
  "targetLang": "es"
}
```

And a conceptual response could include translated text, and either a URL to audio or base64-encoded audio.

## Environment variables (.env)

This project may read configuration from environment variables. The exact variable names used by the server are defined in `api/translate.js` — check that file if you need the definitive names. Below are commonly expected examples you can place in a `.env` file at the project root for local development:

```env
# Google Translation API key
GOOGLE_TRANSLATE_API_KEY=your-translation-api-key
```

## Troubleshooting

- If the front-end fails to call the API, check the browser console and server logs for CORS or port mismatch issues.
- If dependencies fail to install, try removing lockfiles and retrying with the package manager you prefer.
- If translation or TTS requires API keys, ensure environment variables are set before starting the server.
