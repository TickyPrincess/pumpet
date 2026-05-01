# Deployment

## Option A: Single host with Docker Compose

1. Install Docker and Docker Compose.
2. Run:

```bash
docker compose up --build -d
```

3. Verify health:

```bash
curl http://localhost:3000/health
```

## Option B: Split deployment

- Deploy `apps/web` to Vercel/Netlify.
- Deploy `apps/api` as a Docker service (Railway/Render/Fly).
- Set `VITE_API_URL` in web environment.

## GitHub setup

1. Create repository `pumpet` on GitHub.
2. Push the code.
3. CI starts from `.github/workflows/ci.yml`.
