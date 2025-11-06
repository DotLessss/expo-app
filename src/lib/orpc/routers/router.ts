import { captureSensorEventsSchema, sensorSchema } from '@/lib/zod/schemas/system';
import { procedure } from '../procedure';
import { z } from '@/lib/zod';
import { db } from '@/lib/drizzle/db';
import { sensorReadingTable, sensorTable } from '@/lib/drizzle/tables';
import { eq, inArray, desc } from 'drizzle-orm';
import { transformSensor } from '../transformers/sensor';

export const router = procedure.router({
  health: procedure
    .route({
      method: 'GET',
      path: '/',
    })
    .handler(() => ({ ok: true })),
  sensors: procedure.prefix('/systems/{systemId}').router({
    getSensorData: procedure
      .route({
        method: 'GET',
        path: '/sensors',
        inputStructure: 'detailed',
      })
      .input(
        z.object({
          params: z.object({
            systemId: z.string(),
          }),
        }),
      )
      .output(z.array(sensorSchema))
      .handler(async ({ input }) => {
        const { systemId } = input.params;

        const sensors = await db.select().from(sensorTable).where(eq(sensorTable.systemId, systemId));

        if (sensors.length === 0) {
          return [];
        }

        const sensorIds = sensors.map((s) => s.id);

        // Get all readings for these sensors, ordered by createdAt DESC
        const allReadings = await db
          .select()
          .from(sensorReadingTable)
          .where(inArray(sensorReadingTable.sensorId, sensorIds))
          .orderBy(desc(sensorReadingTable.createdAt));

        // Map to get only the latest reading per sensor
        const latestReadingsMap = new Map<string, (typeof allReadings)[0]>();
        for (const reading of allReadings) {
          if (reading.sensorId && !latestReadingsMap.has(reading.sensorId)) {
            latestReadingsMap.set(reading.sensorId, reading);
          }
        }

        return sensors.map((sensor) => {
          const sr = latestReadingsMap.get(sensor.id);
          return transformSensor(sensor, sr);
        });
      }),
    captureEvents: procedure
      .route({
        method: 'POST',
        path: '/capture-sensor-events',
        inputStructure: 'detailed',
      })
      .input(
        z.object({
          params: z.object({
            systemId: z.string(),
          }),
          body: captureSensorEventsSchema,
        }),
      )
      .output(
        z.object({
          ok: z.literal(true),
        }),
      )
      .handler(async ({ input }) => {
        const sensors = new Map(
          (await db.select().from(sensorTable).where(eq(sensorTable.systemId, input.params.systemId))).map((s) => [
            s.type,
            s.id,
          ]),
        );

        await db.insert(sensorReadingTable).values(
          input.body.events.map((event) => {
            const sensorId = sensors.get(event.type);
            if (!sensorId) {
              throw new Error(`No sensor of type '${event.type}' found for module '${input.params.systemId}'`);
            }

            return {
              value: event.payload.toString(),
              sensorId,
            };
          }),
        );

        return { ok: true };
      }),
  }),
});
