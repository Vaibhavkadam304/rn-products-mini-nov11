import React from "react";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CartBadge from "../components/CartBadge";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerRight: () => <CartBadge />,
        }}
      >
        {/* Home list screen */}
        <Stack.Screen name="index" options={{ title: "Products" }} />
        {/* Details screen for app/products/[id].js */}
        <Stack.Screen name="products/[id]" options={{ title: "Details" }} />
      </Stack>
    </QueryClientProvider>
  );
}