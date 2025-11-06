import { SYSTEM_ID } from '@/lib/constants';
import { orpcQuery } from '@/lib/orpc/query';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Text, View, ScrollView } from 'react-native';
import { SensorCard } from '@/components/sensors/card';

export default function Layout() {
  const { data, dataUpdatedAt } = useSuspenseQuery(
    orpcQuery.sensors.getSensorData.queryOptions({
      input: {
        params: {
          systemId: SYSTEM_ID,
        },
      },
      refetchInterval: 800,
    }),
  );

  const lastUpdateTime = new Date(dataUpdatedAt).toLocaleTimeString('nl-NL', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'space-between' }}>
      <ScrollView className="flex-1 px-4 pt-4">
        {data.map((sensor) => (
          <SensorCard key={sensor.id} sensor={sensor} />
        ))}
      </ScrollView>
      <View style={{ alignItems: 'center', paddingBottom: 16 }}>
        <Text className="text-gray-500">Laatste update: {lastUpdateTime}</Text>
      </View>
    </View>
  );
}
