import { sensorReadingTable, sensorTable } from '@/lib/drizzle/tables';
import { SensorProps } from '@/lib/zod/schemas/system';
import { InferSelectModel } from 'drizzle-orm';

export const transformSensor = (
  s: InferSelectModel<typeof sensorTable>,
  sr?: InferSelectModel<typeof sensorReadingTable>,
): SensorProps => ({
  id: s.id,
  type: s.type,
  value: sr ? Number(sr.value) : null,
  createdAt: s.createdAt,
  updatedAt: s.updatedAt,
});
