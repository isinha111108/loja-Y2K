import { Pressable, ScrollView, Text, View } from "react-native";
import { EmptyState } from "../components/EmptyState";
import { Navbar } from "../components/Navbar";
import { useStore } from "../context/StoreContext";

export default function CartScreen() {
  const {
    cart,
    cartTotal,
    addToCart,
    decrementItem,
    removeFromCart,
    clearCart,
    checkout,
  } = useStore();

  return (
    <View style={{ flex: 1, backgroundColor: "#050505" }}>
      <Navbar />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: "900",
            marginBottom: 8,
          }}
        >
          Carrinho
        </Text>
        <Text style={{ color: "#b8b8b8", marginBottom: 18 }}>
          Finalize os itens escolhidos e envie para pedidos.
        </Text>

        {!cart.length ? (
          <EmptyState
            title="Seu carrinho está vazio"
            subtitle="Volte para a tela inicial e adicione alguns itens."
          />
        ) : (
          <View style={{ gap: 12 }}>
            {cart.map((item) => (
              <View
                key={item.id}
                style={{
                  backgroundColor: "#111",
                  borderRadius: 22,
                  padding: 14,
                  borderWidth: 1,
                  borderColor: "#222",
                }}
              >
                <Text
                  style={{ color: "#fff", fontWeight: "900", fontSize: 16 }}
                >
                  {item.title}
                </Text>
                <Text style={{ color: "#ff4db8", marginTop: 4 }}>
                  R$ {item.price.toFixed(2)}
                </Text>
                <Text
                  style={{ color: "#c7c7c7", marginTop: 6, lineHeight: 19 }}
                >
                  {item.description}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 14,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <Pressable
                      onPress={() => decrementItem(item.id)}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        backgroundColor: "#1a1a1a",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{ color: "#fff", fontSize: 22, marginTop: -2 }}
                      >
                        −
                      </Text>
                    </Pressable>
                    <Text style={{ color: "#fff", fontWeight: "900" }}>
                      {item.quantity}
                    </Text>
                    <Pressable
                      onPress={() => addToCart(item)}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        backgroundColor: "#ff4db8",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Text
                        style={{
                          color: "#050505",
                          fontSize: 20,
                          fontWeight: "900",
                        }}
                      >
                        +
                      </Text>
                    </Pressable>
                  </View>
                  <Pressable onPress={() => removeFromCart(item.id)}>
                    <Text style={{ color: "#ffb3dc", fontWeight: "800" }}>
                      Remover
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))}

            <View
              style={{
                backgroundColor: "#111",
                borderRadius: 22,
                padding: 16,
                borderWidth: 1,
                borderColor: "#222",
                marginTop: 8,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "900" }}>Total</Text>
                <Text style={{ color: "#ff4db8", fontWeight: "900" }}>
                  R$ {cartTotal.toFixed(2)}
                </Text>
              </View>
              <View style={{ flexDirection: "row", gap: 12 }}>
                <Pressable
                  onPress={clearCart}
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    borderRadius: 16,
                    backgroundColor: "#1a1a1a",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "900" }}>
                    Limpar
                  </Text>
                </Pressable>
                <Pressable
                  onPress={checkout}
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    borderRadius: 16,
                    backgroundColor: "#ff4db8",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#050505", fontWeight: "900" }}>
                    Fechar pedido
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
