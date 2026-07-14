# MetricMind

MetricMind is an AI-powered semantic BI workspace built around Cube Cloud. It is a new, deployable monorepo with a Next.js frontend and FastAPI backend.

## Deploy on Vercel (single deployment)

The `frontend` directory is now a complete Vercel application: its Next.js route handlers provide the API, so a separate Render/Fly deployment is not required.

1. Push this folder to a private GitHub repository.
2. In Vercel, choose **New Project**, import the repository, and set **Root Directory** to `frontend`.
3. Add these production environment variables in Vercel:
   - `CUBE_API_URL`
   - `CUBE_API_TOKEN` (preferred) or `CUBE_API_SECRET`
   - `OPENAI_API_KEY` (or `GROQ_API_KEY` / `OPENROUTER_API_KEY`)
   - `SECRET_KEY` (a random 32+ character value)
   - `NEXT_PUBLIC_DEFAULT_PROVIDER=openai`
4. Deploy. The completed app provides `https://your-project.vercel.app/api/health` and the UI calls its own `/api` endpoints.

Do not set `NEXT_PUBLIC_API_URL` in Vercel; it intentionally defaults to the same-origin `/api` path. Never prefix secret keys with `NEXT_PUBLIC_`.

## Run locally

1. Copy `backend/.env.example` to `backend/.env` and provide Cube and LLM credentials.
2. Copy `frontend/.env.example` to `frontend/.env.local`.
3. Start the all-in-one app: `cd frontend; npm.cmd install; npm.cmd run dev`

The standalone FastAPI service is retained under `backend` for a future dedicated-service deployment. The Vercel app exposes Cube metadata, load/SQL queries, CSV exports, LLM chat streaming, and health checks.
