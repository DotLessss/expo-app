import 'dotenv/config';
import { Pool } from 'pg';
import * as schema from '@/lib/drizzle/tables';
import { drizzle } from 'drizzle-orm/node-postgres';
import { plantTable, sensorTable, systemTable } from '@/lib/drizzle/tables';

const MODULE = {
  name: 'Stapfoods Zoetermeer',
  plants: [{ plant: 'cherry' }, { plant: 'lettuce' }],
  sensors: [{ type: 'ph' }, { type: 'tds' }, { type: 'ultra_sonic' }, { type: 'temperature' }],
} as const;

async function seed() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL environment variable is not set');

  const pool = new Pool({ connectionString });
  const db = drizzle({
    client: pool,
    schema,
  });

  try {
    await db.transaction(async (tx) => {
      const [system] = await tx
        .insert(systemTable)
        .values({
          name: MODULE.name,
        })
        .returning();

      await Promise.all(
        MODULE.plants.map(async (plant) => {
          await tx.insert(plantTable).values({
            plant: plant.plant,
            systemId: system.id,
          });
        }),
      );

      await Promise.all(
        MODULE.sensors.map(async (sensor) => {
          await tx.insert(sensorTable).values({
            type: sensor.type,
            systemId: system.id,
          });
        }),
      );
    });

    console.log('✅ Seed completed successfully');
  } finally {
    await pool.end();
  }
}

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  });
