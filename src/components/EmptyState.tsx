import { Text, View } from 'react-native';

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ padding: 24, borderRadius: 24, backgroundColor: '#111', borderWidth: 1, borderColor: '#222', alignItems: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '900', fontSize: 18, marginBottom: 8, textAlign: 'center' }}>{title}</Text>
      <Text style={{ color: '#c7c7c7', textAlign: 'center', lineHeight: 20 }}>{subtitle}</Text>
    </View>
  );
}
