import { ScrollView, Text, View } from "react-native";
import { EmptyState } from "../components/EmptyState";
import { Navbar } from "../components/Navbar";
import { useStore } from "../context/StoreContext";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));

export default function OrdersScreen() {
  const { orders } = useStore();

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
          Pedidos
        </Text>
        <Text style={{ color: "#b8b8b8", marginBottom: 18 }}>
          Aqui ficam os pedidos criados a partir do carrinho.
        </Text>

        {!orders.length ? (
          <EmptyState
            title="Nenhum pedido ainda"
            subtitle="Quando você finalizar uma compra, ela aparece aqui com os itens e o total."
          />
        ) : (
          <View style={{ gap: 12 }}>
            {orders.map((order) => (
              <View
                key={order.id}
                style={{
                  backgroundColor: "#111",
                  borderRadius: 22,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: "#222",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{ color: "#fff", fontWeight: "900", fontSize: 16 }}
                    >
                      Pedido #{order.id.slice(-6)}
                    </Text>
                    <Text style={{ color: "#b8b8b8", marginTop: 4 }}>
                      {formatDate(order.createdAt)}
                    </Text>
                  </View>
                  <Text style={{ color: "#ff4db8", fontWeight: "900" }}>
                    R$ {order.total.toFixed(2)}
                  </Text>
                </View>

                <View style={{ marginTop: 12, gap: 8 }}>
                  {order.items.map((item) => (
                    <View
                      key={item.id}
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text style={{ color: "#fff", flex: 1 }}>
                        {item.quantity}x {item.title}
                      </Text>
                      <Text style={{ color: "#c7c7c7" }}>
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
