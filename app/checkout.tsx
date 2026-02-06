import { useCart } from "@/contexts/cart-context";
import { useTheme } from "@/contexts/theme-context";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "./checkout.styles";

export default function Checkout() {
  const { colors } = useTheme();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("gcash");
  const [billingAddress, setBillingAddress] = useState("same");

  const handleCheckout = () => {
    Alert.alert("Checkout successful", "Your order has been placed!", [
      {
        text: "OK",
        onPress: () => {
          clearCart();
          router.dismissAll();
          router.replace("/");
        },
      },
    ]);
  };

  const totalPrice = getTotalPrice();
  const taxes = 0;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Payment
        </Text>
        <Text style={[styles.secureText, { color: colors.textSecondary }]}>
          All transactions are secure and encrypted.
        </Text>

        <View style={styles.optionsContainer}>
          <Pressable
            style={[
              styles.option,
              {
                borderColor: colors.border,
                backgroundColor: colors.cardBackground,
              },
              paymentMethod === "gcash" && styles.optionSelected,
            ]}
            onPress={() => setPaymentMethod("gcash")}
          >
            <View style={[styles.radioButton, { borderColor: colors.border }]}>
              {paymentMethod === "gcash" && (
                <View
                  style={[styles.radioFilled, { backgroundColor: colors.text }]}
                />
              )}
            </View>
            <Text
              style={[
                styles.optionText,
                { color: paymentMethod === "gcash" ? "#000" : colors.text },
              ]}
            >
              G-CASH/BANK DEPOSIT/ONLINE TRANSFER/MONEY REMITTANCE
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.option,
              {
                borderColor: colors.border,
                backgroundColor: colors.cardBackground,
              },
              paymentMethod === "cod" && styles.optionSelected,
            ]}
            onPress={() => setPaymentMethod("cod")}
          >
            <View style={[styles.radioButton, { borderColor: colors.border }]}>
              {paymentMethod === "cod" && (
                <View
                  style={[styles.radioFilled, { backgroundColor: colors.text }]}
                />
              )}
            </View>
            <Text
              style={[
                styles.optionText,
                { color: paymentMethod === "cod" ? "#000" : colors.text },
              ]}
            >
              Cash on Delivery (COD)
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Billing address
        </Text>

        <View style={styles.optionsContainer}>
          <Pressable
            style={[
              styles.option,
              {
                borderColor: colors.border,
                backgroundColor: colors.cardBackground,
              },
              billingAddress === "same" && styles.optionSelected,
            ]}
            onPress={() => setBillingAddress("same")}
          >
            <View style={[styles.radioButton, { borderColor: colors.border }]}>
              {billingAddress === "same" && (
                <View
                  style={[styles.radioFilled, { backgroundColor: colors.text }]}
                />
              )}
            </View>
            <Text
              style={[
                styles.optionText,
                { color: billingAddress === "same" ? "#000" : colors.text },
              ]}
            >
              Same as shipping address
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.option,
              {
                borderColor: colors.border,
                backgroundColor: colors.cardBackground,
              },
              billingAddress === "different" && styles.optionSelected,
            ]}
            onPress={() => setBillingAddress("different")}
          >
            <View style={[styles.radioButton, { borderColor: colors.border }]}>
              {billingAddress === "different" && (
                <View
                  style={[styles.radioFilled, { backgroundColor: colors.text }]}
                />
              )}
            </View>
            <Text
              style={[
                styles.optionText,
                {
                  color: billingAddress === "different" ? "#000" : colors.text,
                },
              ]}
            >
              Use a different billing address
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Total Section */}
      <View
        style={[
          styles.totalSection,
          {
            backgroundColor: colors.inputBackground,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.totalRow}>
          <View>
            <Text style={[styles.totalLabel, { color: colors.text }]}>
              Total
            </Text>
            <Text style={[styles.itemCount, { color: colors.textSecondary }]}>
              {itemCount} items
            </Text>
          </View>
          <View style={styles.totalPriceContainer}>
            <Text style={[styles.currency, { color: colors.textSecondary }]}>
              PHP
            </Text>
            <Text style={[styles.totalPrice, { color: colors.text }]}>
              {totalPrice.toLocaleString("en-PH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </View>
        </View>
        <Text style={[styles.taxText, { color: colors.textSecondary }]}>
          Including ₱{taxes.toFixed(2)} in taxes
        </Text>
      </View>

      {/* Checkout Button */}
      <Pressable
        style={[
          styles.checkoutButton,
          { backgroundColor: colors.buttonBackground },
        ]}
        onPress={handleCheckout}
      >
        <Text style={[styles.checkoutButtonText, { color: colors.buttonText }]}>
          Complete Order
        </Text>
      </Pressable>
    </ScrollView>
  );
}
