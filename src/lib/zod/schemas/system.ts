import { SENSORS } from '@/lib/constants';
import { z, zInfer } from '..';

export const captureSensorEventsSchema = z.object({
  events: z.array(
    z.discriminatedUnion('type', [
      z.object({
        type: z.literal('ph'),
        payload: z.number(),
      }),
      z.object({
        type: z.literal('tds'),
        payload: z.number(),
      }),
      z.object({
        type: z.literal('ultra_sonic'),
        payload: z.number(),
      }),
      z.object({
        type: z.literal('temperature'),
        payload: z.number(),
      }),
    ]),
  ),
});

export const sensorSchema = z.object({
  id: z.string(),
  type: z.enum(SENSORS),
  value: z.number().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type SensorProps = zInfer<typeof sensorSchema>;
