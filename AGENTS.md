# Pumpet Agent Guide

This repository is organized for collaborative agent work.

## Ownership map

- `apps/web` — UI and client interactions
- `apps/api` — HTTP endpoints and integration layer
- `packages/shared` — shared contracts and schemas
- `packages/agent-core` — Goblin pet logic and behavior state
- `infra` — deployment and runtime configuration

## Rules

1. Keep all text and docs in English.
2. Avoid cross-package breaking changes without updating shared contracts.
3. Add tests for behavior changes in `packages/agent-core`.
4. Prefer small commits with clear scope.
