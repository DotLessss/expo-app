import { index, numeric, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { uuid } from '../helpers';

export const plantEnum = pgEnum('plant_enum', ['lettuce', 'cherry']);

export const sensorEnum = pgEnum('sensor_enum', ['ph', 'tds', 'ultra_sonic', 'temperature']);

export const systemTable = pgTable('system', {
  id: uuid('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at')
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp('updated_at')
    .$onUpdateFn(() => new Date())
    .notNull(),
});

export const plantTable = pgTable('plant', {
  id: uuid('id').primaryKey(),
  plant: plantEnum('plant').notNull(),
  createdAt: timestamp('created_at')
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp('updated_at')
    .$onUpdateFn(() => new Date())
    .notNull(),
  systemId: text('system_id')
    .notNull()
    .references(() => systemTable.id, { onDelete: 'cascade' }),
});

export const sensorTable = pgTable('sensor', {
  id: uuid('id').primaryKey(),
  type: sensorEnum().notNull(),
  createdAt: timestamp('created_at')
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp('updated_at')
    .$defaultFn(() => new Date())
    .notNull(),
  systemId: text('system_id').references(() => systemTable.id, { onDelete: 'set null' }),
});

export const sensorReadingTable = pgTable(
  'sensor_reading',
  {
    id: uuid('id').primaryKey(),
    value: numeric('value', { precision: 10, scale: 3 }).notNull(),
    createdAt: timestamp('created_at')
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: timestamp('updated_at')
      .$onUpdateFn(() => new Date())
      .notNull(),
    sensorId: text('sensor_id').references(() => sensorTable.id, { onDelete: 'set null' }),
  },
  (table) => [
    {
      sensorTimeIdx: index('sensor_reading_sensor_time_idx').on(table.sensorId, table.createdAt.desc()),
    },
  ],
);
