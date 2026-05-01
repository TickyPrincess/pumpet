# Pumpet

**The first Codex Pet with direct PumpFun integration.**

Pumpet is a Goblin-style agent pet you can hatch, talk to, train, and develop inside Codex.

---

## What this project is

OpenAI's Codex update introduced custom agent pets via the `/hatch` command.  
This repository provides a ready-to-run PumpFun integration and a full monorepo setup around it.

With Pumpet, you can:

- hatch your pet with `/hatch`
- chat with it
- train behaviors
- extend it with your own code

---

## Quick start in Codex

1. Clone this repository.
2. Open it in Codex.
3. Run the setup commands below.
4. Follow the project install flow and start developing your pet.

---

## Local setup

### 1) Install dependencies

```bash
pnpm install
```

### 2) Start development

```bash
pnpm dev
```

### 3) Run tests

```bash
pnpm test
```

### 4) Build all packages

```bash
pnpm build
```

---

## Repository structure

- **Web app** (`apps/web`) — React + Vite + TypeScript
- **API service** (`apps/api`) — Fastify + TypeScript
- **Shared package** (`packages/shared`) — common schemas/types
- **Agent core** (`packages/agent-core`) — Goblin pet behavior engine
- **CI/CD** (`.github/workflows/ci.yml`)
- **Deploy workflow** (`.github/workflows/deploy-pages.yml`)
- **Infra** (`infra/*`, `docker-compose.yml`)

---

## Docker

```bash
docker compose up --build
```

Then open:

- Web: `http://localhost:5173`
- API health: `http://localhost:3000/health`

---

## Deployment

- **GitHub Pages demo**: auto-deploy from `main`
- **Web**: Vercel / Netlify
- **API**: Railway / Render / Fly.io / any Docker host
- **Full stack**: one VM via Docker Compose

Details: [`docs/deployment.md`](docs/deployment.md)

---

## License

MIT
