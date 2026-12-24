# Rustium Website

Official frontend and Vercel serverless download API for **Rustium** — Minecraft Java Edition for Android.

## Vercel Deployment
1. Import `ayumadeit/Rustium` on [Vercel](https://vercel.com/new).
2. Set **Root Directory** to `website`.
3. Keep the detected **Vite** preset (`npm run build`, output `dist`) and click **Deploy**.

`.npmrc` sets `legacy-peer-deps=true` so dependencies install cleanly on Vercel without peer-dependency conflicts.

## Serverless API Endpoints
- `GET /api/releases` — Fetches the latest release from `ayumadeit/Rustium` GitHub Releases, maps APK assets to `arm64`, `armv7`, `x86`, and `x86_64`, and caches at the edge for 5 minutes.
- `GET /api/download?arch=auto|arm64|armv7|x86|x86_64` — Detects the visitor's chip architecture (when `arch=auto`) and immediately `302`-redirects to the matching GitHub Release APK.

## Local Development
```bash
npm install
npm run dev
```

To test the `/api/*` serverless functions locally, install the Vercel CLI (`npm i -g vercel`) and run `vercel dev` inside `website/`.
