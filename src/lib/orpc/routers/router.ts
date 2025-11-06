import { procedure } from '../procedure';

export const router = procedure.router({
  health: procedure
    .route({
      method: 'GET',
      path: '/',
    })
    .handler(() => ({ ok: true })),
});
