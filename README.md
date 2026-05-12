# Implementation Readiness & Conversion Triage

This repository is packaged for GitHub + Vercel deployment while preserving the original React/Vite UI structure and styling.

## Deploy on Vercel

1. Push this folder to GitHub.
2. Import the GitHub repository in Vercel.
3. Use these settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Optional environment variables for AI briefing generation:
   - `AI_INTEGRATIONS_OPENAI_API_KEY`
   - `AI_INTEGRATIONS_OPENAI_BASE_URL`

## Local development

```bash
npm install
npm run dev
```

## Notes

- The frontend source is in `src/`.
- Vercel serverless API endpoint is in `api/briefing-note.ts`.
- The originally shared Express API source is preserved under `artifacts/api-server/src/` for reference.
