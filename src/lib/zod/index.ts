import { z as zod } from 'zod';

export const z = zod;

export type zInfer<T> = zod.infer<T>;
