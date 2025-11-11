import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TextInput,
  SafeAreaView,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../lib/api/products";
import ProductCard from "../components/ProductCard";
import { useRouter } from "expo-router";

export default function ProductListScreen() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const { data, isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ["products", q],
    queryFn: () => fetchProducts({ limit: 30, skip: 0, q: q.trim() || undefined }),
    staleTime: 60_000,
  });

  const products = data ?? [];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TextInput
          placeholder="Search products…"
          value={q}
          onChangeText={setQ}
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={refetch}
        />

        {isLoading || isRefetching ? (
          <View style={styles.center}>
            <ActivityIndicator />
            <Text style={styles.muted}>Loading products…</Text>
          </View>
        ) : isError ? (
          <View style={styles.center}>
            <Text style={styles.error}>Failed to load. Pull to retry.</Text>
          </View>
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            contentContainerStyle={{ paddingHorizontal: 6, paddingBottom: 12 }}
            refreshing={isRefetching}
            onRefresh={refetch}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => router.push(`/products/${item.id}`)}
              />
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fafafa" },
  container: { flex: 1, paddingTop: 8 },
  input: {
    marginHorizontal: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  center: { alignItems: "center", justifyContent: "center", paddingTop: 24 },
  muted: { marginTop: 8, color: "#6b7280" },
  error: { color: "#ef4444" },
});
