# Architecture

Pumpet is a TypeScript monorepo with four layers:

1. **UI Layer (`apps/web`)**
   - Renders Goblin pet state.
   - Calls API endpoints.

2. **API Layer (`apps/api`)**
   - Exposes REST endpoints.
   - Validates and normalizes payloads.

3. **Domain Layer (`packages/agent-core`)**
   - Contains pet behavior and state transitions.

4. **Contract Layer (`packages/shared`)**
   - Shared schemas/types across apps.

## Data flow

Web app → API → Agent Core → Response → Web app
