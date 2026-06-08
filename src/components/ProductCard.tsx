import { Image, Text, TouchableOpacity, View } from "react-native";
import { Product } from "../types";

export function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: () => void;
}) {
  return (
    <View
      style={{
        flexBasis: 260,
        flexGrow: 1,

        minHeight: 420,
        backgroundColor: "#111",
        borderRadius: 22,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#222",
      }}
    >
      <Image
        source={{ uri: product.image }}
        style={{ width: "100%", height: 190 }}
      />

      <View style={{ flex: 1, padding: 14 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <Text
            style={{ color: "#fff", fontWeight: "900", fontSize: 15, flex: 1 }}
          >
            {product.title}
          </Text>
          <Text style={{ color: "#ff4db8", fontWeight: "900" }}>
            R$ {product.price.toFixed(2)}
          </Text>
        </View>

        <Text
          style={{
            color: "#c9c9c9",
            fontSize: 12,
            lineHeight: 17,
            marginTop: 10,
          }}
        >
          {product.description}
        </Text>

        <TouchableOpacity
          onPress={onAdd}
          style={{
            backgroundColor: "#ff4db8",
            borderRadius: 16,
            paddingVertical: 11,
            alignItems: "center",
            marginTop: "auto",
          }}
        >
          <Text
            style={{
              color: "#050505",
              fontWeight: "900",
              fontSize: 12,
              letterSpacing: 1,
            }}
          >
            ADICIONAR
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
