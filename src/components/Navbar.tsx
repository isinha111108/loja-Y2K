import { router, usePathname } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const tabs = [
  { label: "Início", href: "/" },
  { label: "Carrinho", href: "/cart" },
  { label: "Pedidos", href: "/orders" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <View
      style={{
        backgroundColor: "#050505",
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#1f1f1f",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            color: "#ff4db8",
            fontSize: 26,
            fontWeight: "900",
            letterSpacing: 1.5,
          }}
        >
          LOJA
        </Text>
        <Text style={{ color: "#fff", fontSize: 12, letterSpacing: 2 }}>
          BLACK / PINK EDITION
        </Text>
      </View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <TouchableOpacity
              key={tab.href}
              onPress={() => router.push(tab.href as never)}
              style={{
                flex: 1,
                backgroundColor: active ? "#ff4db8" : "#121212",
                borderRadius: 999,
                paddingVertical: 10,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: active ? "#050505" : "#fff",
                  fontWeight: "800",
                  fontSize: 12,
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
