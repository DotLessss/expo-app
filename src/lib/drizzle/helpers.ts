import { text } from 'drizzle-orm/pg-core';
import { randomUUID } from 'node:crypto';

export const uuid = (name: string) => text(name).$default(() => randomUUID());
