# Pumpet

A production-ready **GitHub repository starter** for building a Goblin Pet experience with a Codex-style agent core.

## What is inside

- **Web app** (`apps/web`) — React + Vite + TypeScript
- **API service** (`apps/api`) — Fastify + TypeScript
- **Shared package** (`packages/shared`) — common schemas/types
- **Agent core package** (`packages/agent-core`) — Goblin pet behavior engine
- **CI/CD baseline** (`.github/workflows/ci.yml`)
- **Docker deployment setup** (`docker-compose.yml`, `infra/docker/*`)
- **Project docs** (`docs/*`)

---

## Quick start

### 1) Install dependencies

```bash
pnpm install
```

### 2) Start development (all apps/packages)

```bash
pnpm dev
```

### 3) Run tests

```bash
pnpm test
```

### 4) Build everything

```bash
pnpm build
```

---

## Docker run

```bash
docker compose up --build
```

Then open:

- Web: `http://localhost:5173`
- API health: `http://localhost:3000/health`

---

## Deployment options

- **Web**: Vercel / Netlify

- **Web demo (GitHub Pages)**: auto-deploy from `main` via `.github/workflows/deploy-pages.yml`
- **API**: Railway / Render / Fly.io / any Docker host
- **Full stack**: one VM via Docker Compose

See: [`docs/deployment.md`](docs/deployment.md)

---

## Monorepo layout

```text
pumpet/
├─ apps/
│  ├─ web/
│  └─ api/
├─ packages/
│  ├─ shared/
│  └─ agent-core/
├─ infra/
│  ├─ docker/
│  └─ nginx/
├─ docs/
├─ scripts/
└─ .github/
```

---

## License

MIT
