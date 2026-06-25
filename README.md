# PricingCopilot

A focused AI assistant for pricing analysts. Helps with Excel formulas, data analysis, pricing strategy, and spreadsheet review. Runs entirely in the browser — no backend required.

## Run locally

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file: `cp .env.example .env`
4. Add your API keys to `.env`
5. Run `npm run dev`

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to https://vercel.com → New Project → Import your GitHub repo
3. Framework preset: Vite (auto-detected)
4. Add Environment Variables before deploying:
   - `VITE_GROQ_API_KEY` — get free key at https://console.groq.com
   - `VITE_NVIDIA_API_KEY` — get free key at https://build.nvidia.com
5. Click Deploy

## Free API keys

- Groq (primary): https://console.groq.com
- NVIDIA NIM (fallback): https://build.nvidia.com
