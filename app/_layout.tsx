import { CartProvider } from "@/contexts/cart-context";
import { ThemeProvider } from "@/contexts/theme-context";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Home" }} />
          <Stack.Screen
            name="product/[id]"
            options={{ title: "Product Details" }}
          />
          <Stack.Screen name="checkout" options={{ title: "Checkout" }} />
        </Stack>
      </CartProvider>
    </ThemeProvider>
  );
}
