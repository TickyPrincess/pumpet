import Fastify from 'fastify';
import cors from '@fastify/cors';
import { GoblinPetAgent } from '@pumpet/agent-core';

const app = Fastify({ logger: true });
const port = Number(process.env.API_PORT ?? 3000);
const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:5173';

const petAgent = new GoblinPetAgent({ name: 'Pumpet', energy: 8 });

await app.register(cors, { origin: corsOrigin });

app.get('/health', async () => ({ ok: true, service: 'pumpet-api' }));

app.get('/pet/state', async () => petAgent.getState());

app.post<{ Body: { action: 'feed' | 'sleep' | 'play' | 'chaos' } }>('/pet/action', async (req) => {
  const state = petAgent.applyAction(req.body.action);
  return { ok: true, state };
});

app
  .listen({ port, host: '0.0.0.0' })
  .then(() => {
    app.log.info(`Pumpet API started on :${port}`);
  })
  .catch((error) => {
    app.log.error(error);
    process.exit(1);
  });
