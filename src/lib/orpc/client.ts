import { createORPCClient } from '@orpc/client';
import { RPCLink } from '@orpc/client/fetch';
import type { RouterClient } from '@orpc/server';
import { router } from './routers/router';
import { env } from '@/env';

const link = new RPCLink({
  url: () => {
    return `${env.EXPO_PUBLIC_BACKEND_URL}/api/rpc`;
  },
});

export const orpc: RouterClient<typeof router> = createORPCClient(link);
