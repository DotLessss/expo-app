import { orpcQuery } from '@/lib/orpc/query';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen() {
  const { data, error } = useQuery(orpcQuery.health.queryOptions());

  useEffect(() => {
    if (error instanceof Error) {
      console.log(error);
    }
  }, [error]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{!data ? 'loading' : data.ok ? '🟢 Connected to backend' : '🔴 Failed to connect to backend'}</Text>
    </View>
  );
}
