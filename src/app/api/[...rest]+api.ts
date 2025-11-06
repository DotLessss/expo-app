import { router } from '@/lib/orpc/routers/router';
import { ORPCError } from '@orpc/client';
import { OpenAPIHandler } from '@orpc/openapi/fetch';
import { CORSPlugin } from '@orpc/server/plugins';

const handler = new OpenAPIHandler(router, {
  plugins: [new CORSPlugin()],
});

async function handle(req: Request) {
  const { response } = await handler.handle(req, {
    prefix: '/api',
    context: { req },
  });

  if (response) return response;

  const error = new ORPCError('NOT_FOUND', {
    message: 'The resource could not be found.',
  });

  return new Response(JSON.stringify(error.toJSON()), {
    status: 404,
    headers: { 'Content-Type': 'application/json' },
  });
}

export { handle as GET, handle as POST, handle as PUT, handle as DELETE };
