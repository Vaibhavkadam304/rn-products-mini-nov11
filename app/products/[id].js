import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../../lib/api/products";
import { useCart } from "../../store/cartStore";

const nf = new Intl.NumberFormat();

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();

  // id might be string or array of strings
  const idValue = Array.isArray(id) ? id[0] : id;
  const numericId = parseInt(idValue, 10);

  const addItem = useCart((s) => s.addItem);
  const removeItem = useCart((s) => s.removeItem);
  const items = useCart((s) => s.items);
  const inCart = items.find((p) => p.id === numericId);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", numericId],
    queryFn: () => fetchProductById(numericId),
    enabled: Number.isFinite(numericId),
    staleTime: 60_000,
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.muted}>Loading product…</Text>
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Failed to load product.</Text>
      </View>
    );
  }

  const product = data;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Image
        source={
          product?.thumbnail
            ? { uri: product.thumbnail }
            : require("../../assets/placeholder.jpg")
        }
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${nf.format(product.price ?? 0)}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btn, styles.primary]}
          onPress={() =>
            addItem({
              id: product.id,
              title: product.title,
              price: product.price,
              thumbnail: product.thumbnail,
            })
          }
        >
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.secondary, !inCart && { opacity: 0.5 }]}
          onPress={() => inCart && removeItem(product.id)}
          disabled={!inCart}
        >
          <Text style={[styles.btnText, { color: "#111827" }]}>Remove</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fafafa" },
  image: { width: "100%", height: 240, borderRadius: 12, backgroundColor: "#eee" },
  title: { marginTop: 12, fontSize: 20, fontWeight: "700" },
  price: { marginTop: 6, fontSize: 18, fontWeight: "700", color: "#16a34a" },
  desc: { marginTop: 10, color: "#374151", lineHeight: 20 },
  row: { flexDirection: "row", gap: 12, marginTop: 16 },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  primary: { backgroundColor: "#111827" },
  secondary: { backgroundColor: "#e5e7eb" },
  btnText: { color: "white", fontWeight: "700" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 24 },
  muted: { marginTop: 8, color: "#6b7280" },
  error: { color: "#ef4444" },
});
