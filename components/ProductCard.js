import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { useCart } from "../store/cartStore";

const nf = new Intl.NumberFormat();

export default function ProductCard({ product, onPress }) {
  const addItem = useCart((s) => s.addItem);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={
          product?.thumbnail
            ? { uri: product.thumbnail }
            : require("../assets/placeholder.jpg")
        }
        style={styles.image}
        resizeMode="cover"
      />
      <Text numberOfLines={2} style={styles.title}>
        {product?.title}
      </Text>
      <View style={styles.row}>
        <Text style={styles.price}>${nf.format(product?.price ?? 0)}</Text>
        <TouchableOpacity
          onPress={() =>
            addItem({
              id: product.id,
              title: product.title,
              price: product.price,
              thumbnail: product.thumbnail,
            })
          }
          style={styles.addBtn}
        >
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "white",
    margin: 6,
    padding: 10,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    minHeight: 230,
  },
  image: { width: "100%", height: 120, borderRadius: 8, backgroundColor: "#eee" },
  title: { marginTop: 8, fontWeight: "600" },
  row: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontWeight: "700" },
  addBtn: {
    backgroundColor: "#111827",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addBtnText: { color: "white", fontWeight: "700" },
});
