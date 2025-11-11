import React from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { useCart } from "../store/cartStore";

export default function CartBadge() {
  const count = useCart((s) => s.cartCount());
  const total = useCart((s) => s.totalPrice());

  const onPress = () => {
    Alert.alert(
      "Cart",
      `Items: ${count}\nTotal: $${total.toFixed(2)}\n\n(Add a Cart screen later if needed.)`
    );
  };

  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <View style={styles.badge}>
        <Text style={styles.icon}>🛒</Text>
        <Text style={styles.count}>{count}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#f2f2f2",
  },
  icon: { fontSize: 16 },
  count: { fontWeight: "700" },
});
