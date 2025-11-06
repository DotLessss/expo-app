import { createEnv } from '@t3-oss/env-core';
import { z } from './lib/zod';

export const env = createEnv({
  clientPrefix: 'EXPO_PUBLIC_',
  server: {},
  client: {
    EXPO_PUBLIC_BACKEND_URL: z.url(),
  },
  runtimeEnv: {
    EXPO_PUBLIC_BACKEND_URL: process.env.EXPO_PUBLIC_BACKEND_URL,
  },
});
