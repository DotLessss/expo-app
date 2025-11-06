import { SensorProps } from '@/lib/zod/schemas/system';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import { Droplet, Activity, Radio, Thermometer } from 'lucide-react-native';

type SensorCardProps = {
  sensor: SensorProps;
};

function getSensorText(type: 'ph' | 'tds' | 'ultra_sonic' | 'temperature') {
  const map = {
    ph: 'pH',
    tds: 'TDS',
    ultra_sonic: 'Ultra Sonic',
    temperature: 'Temperatuur',
  } as const;

  return map[type];
}

function getSensorIcon(type: 'ph' | 'tds' | 'ultra_sonic' | 'temperature', color: string) {
  const iconSize = 20;
  const iconProps = { size: iconSize, color };

  switch (type) {
    case 'ph':
      return <Droplet {...iconProps} />;
    case 'tds':
      return <Activity {...iconProps} />;
    case 'ultra_sonic':
      return <Radio {...iconProps} />;
    case 'temperature':
      return <Thermometer {...iconProps} />;
  }
}

function getSensorColor(type: 'ph' | 'tds' | 'ultra_sonic' | 'temperature'): string {
  switch (type) {
    case 'ph':
      return '#3b82f6'; // blue-500
    case 'tds':
      return '#22c55e'; // green-500
    case 'ultra_sonic':
      return '#a855f7'; // purple-500
    case 'temperature':
      return '#ef4444'; // red-500
  }
}

export function SensorCard({ sensor }: SensorCardProps) {
  const iconColor = getSensorColor(sensor.type);
  const icon = getSensorIcon(sensor.type, iconColor);
  const sensorText = getSensorText(sensor.type);
  const value = sensor.value ?? 'Geen waarde';

  return (
    <View className="mb-3 rounded-xl border border-gray-200 bg-white p-4">
      <View className="flex-row items-start gap-3">
        {icon}
        <View className="flex-1">
          <Text className="text-muted-foreground mb-1 text-sm">{sensorText}</Text>
          <Text className="text-lg font-semibold">{value}</Text>
        </View>
      </View>
    </View>
  );
}
