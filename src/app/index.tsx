import { ImageBackground, ScrollView, Text, View } from "react-native";
import { Navbar } from "../components/Navbar";
import { ProductCard } from "../components/ProductCard";
import { SectionTitle } from "../components/SectionTitle";
import { useStore } from "../context/StoreContext";
import { products } from "../data/products";

const heroImage =
  "https://i.pinimg.com/736x/da/53/30/da5330d636179f82da1eda3e0075116f.jpg";

export default function HomeScreen() {
  const { addToCart, cartCount } = useStore();

  const feminine = products.filter((item) => item.category === "feminino");
  const masculine = products.filter((item) => item.category === "masculino");

  return (
    <View style={{ flex: 1, backgroundColor: "#050505" }}>
      <Navbar />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 34 }}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground
          source={{ uri: heroImage }}
          style={{ minHeight: 330 }}
          imageStyle={{ opacity: 0.72 }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(5,5,5,0.58)",
              padding: 20,
              justifyContent: "flex-end",
            }}
          >
            <Text
              style={{
                color: "#ff4db8",
                fontSize: 13,
                fontWeight: "900",
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              LOJA VIBES ANOS 2000'S
            </Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 34,
                lineHeight: 38,
                fontWeight: "900",
                maxWidth: 360,
              }}
            >
              Moda feminina e masculina.
            </Text>
            <Text
              style={{
                color: "#e6e6e6",
                marginTop: 10,
                maxWidth: 360,
                lineHeight: 20,
              }}
            >
              Uma loja de roupas streetwear.
            </Text>
            <Text
              style={{ color: "#ff4db8", marginTop: 18, fontWeight: "800" }}
            >
              Scroll para ver as linhas feminina e masculina.
            </Text>
          </View>
        </ImageBackground>

        <View style={{ padding: 20, gap: 14 }}>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: "#111",
                borderRadius: 18,
                padding: 14,
                borderWidth: 1,
                borderColor: "#222",
              }}
            >
              <Text
                style={{ color: "#ff4db8", fontWeight: "900", marginBottom: 6 }}
              >
                Carrinho
              </Text>
              <Text style={{ color: "#fff", fontSize: 20, fontWeight: "900" }}>
                {cartCount} itens
              </Text>
            </View>
          </View>

          <View>
            <SectionTitle
              title="Feminino"
              subtitle="Cortes leves, brilho e energia."
            />
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
                gap: 16,
              }}
            >
              {feminine.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => addToCart(product)}
                />
              ))}
            </View>
          </View>

          <View style={{ marginTop: 10 }}>
            <SectionTitle
              title="Masculino"
              subtitle="Street, oversized e presença forte."
            />
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
                gap: 16,
              }}
            >
              {masculine.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => addToCart(product)}
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
