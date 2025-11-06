import { os } from '@orpc/server';

export const procedure = os.$context<{ req: Request }>();
