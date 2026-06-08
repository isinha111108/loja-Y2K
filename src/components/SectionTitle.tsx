import { Text, View } from "react-native";

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text
        style={{
          color: "#fff",
          fontSize: 22,
          fontWeight: "900",
          letterSpacing: 1.2,
        }}
      >
        {title}
      </Text>
      {!!subtitle && (
        <Text style={{ color: "#b8b8b8", marginTop: 4 }}>{subtitle}</Text>
      )}
    </View>
  );
}
