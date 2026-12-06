# What is Cooking

A local recipe-app foundation. The recipe is deterministic mock content; no Ollama or Kubernetes installation is needed.

## Run locally

Install Node.js 20 or later, then run:

```sh
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Enter ingredients and select **Generate recipe**. The server uses port 3000 by default; set `PORT` to use another port.

## Checks

The browser-flow test uses Playwright's Chromium. Install it once, then run the checks:

```sh
npx playwright install chromium
npm test
```

The rewrite and substitute endpoints are placeholders and return HTTP 501. Real Ollama inference is not implemented.
