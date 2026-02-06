import { useCart } from "@/contexts/cart-context";
import { useTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "./cart.styles";

const topPicks = [
  {
    id: 3,
    name: "MANDARIN S/S SHIRT IN CAVIAR",
    picture: require("../assets/images/w3.webp"),
    price: 1270.0,
    size: ["S", "M", "L"],
    description: [
      "Made with silk",
      "Chest pocket",
      "Button closure",
      "Boxy fit",
      "Cut & sew",
    ],
  },
  {
    id: 4,
    name: "PAINTER'S DOJO PANTS IN ANTHRACITE",
    picture: require("../assets/images/w4.webp"),
    price: 3088.0,
    size: ["S", "M", "L"],
    description: [
      "Made with silk",
      "Chest pocket",
      "Button closure",
      "Boxy fit",
      "Cut & sew",
    ],
  },
];

export default function Cart() {
  const { colors } = useTheme();
  const {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCart();

  const [selectedSizes, setSelectedSizes] = useState<{ [key: number]: string }>(
    {
      3: "S",
      4: "S",
    },
  );

  const handleAddTopPick = (product: any) => {
    const selectedSize = selectedSizes[product.id];
    addToCart({
      id: product.id,
      picture: product.picture,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      description: product.description,
    });
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Your cart</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.continueLink, { color: colors.text }]}>
            Continue shopping
          </Text>
        </Pressable>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyCart}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Your cart is empty
          </Text>
          <Pressable
            style={[
              styles.continueButton,
              { backgroundColor: colors.buttonBackground },
            ]}
            onPress={() => router.push("/")}
          >
            <Text
              style={[styles.continueButtonText, { color: colors.buttonText }]}
            >
              Continue shopping
            </Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View
            style={[styles.tableHeader, { borderBottomColor: colors.border }]}
          >
            <Text
              style={[styles.tableHeaderText, { color: colors.textSecondary }]}
            >
              PRODUCT
            </Text>
            <Text
              style={[styles.tableHeaderText, { color: colors.textSecondary }]}
            >
              TOTAL
            </Text>
          </View>

          {cartItems.map((item) => (
            <View
              key={`${item.id}-${item.size}`}
              style={[styles.cartItem, { borderBottomColor: colors.border }]}
            >
              <Image source={item.picture} style={styles.productImage} />
              <View style={styles.productDetails}>
                <Text style={[styles.productName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text
                  style={[styles.productPrice, { color: colors.textSecondary }]}
                >
                  PHP {item.price.toFixed(2)}
                </Text>
                <Text
                  style={[styles.productSize, { color: colors.textSecondary }]}
                >
                  Size: {item.size}
                </Text>

                <View style={styles.quantityControls}>
                  <Pressable
                    style={[
                      styles.quantityButton,
                      { borderColor: colors.border },
                    ]}
                    onPress={() => decreaseQuantity(item.id, item.size)}
                  >
                    <Text
                      style={[
                        styles.quantityButtonText,
                        { color: colors.text },
                      ]}
                    >
                      −
                    </Text>
                  </Pressable>
                  <Text style={[styles.quantityText, { color: colors.text }]}>
                    {item.quantity}
                  </Text>
                  <Pressable
                    style={[
                      styles.quantityButton,
                      { borderColor: colors.border },
                    ]}
                    onPress={() => increaseQuantity(item.id, item.size)}
                  >
                    <Text
                      style={[
                        styles.quantityButtonText,
                        { color: colors.text },
                      ]}
                    >
                      +
                    </Text>
                  </Pressable>
                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => removeFromCart(item.id, item.size)}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={18}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                </View>
              </View>
              <Text style={[styles.itemTotal, { color: colors.text }]}>
                PHP {(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}

          <View style={styles.topPicks}>
            <Text style={[styles.topPicksTitle, { color: colors.text }]}>
              Other MN+LA™ TOP PICKS
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.topPicksScroll}
            >
              {topPicks.map((product) => (
                <View
                  key={product.id}
                  style={[
                    styles.topPickCard,
                    {
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Image source={product.picture} style={styles.topPickImage} />
                  <Text style={[styles.topPickName, { color: colors.text }]}>
                    {product.name}
                  </Text>
                  <Text
                    style={[
                      styles.topPickPrice,
                      { color: colors.textSecondary },
                    ]}
                  >
                    PHP {product.price.toFixed(2)}
                  </Text>
                  <View style={styles.topPickActions}>
                    <Pressable
                      style={[
                        styles.sizeDropdown,
                        { borderColor: colors.border },
                      ]}
                      onPress={() => {
                        const currentSize = selectedSizes[product.id];
                        const currentIndex = product.size.indexOf(currentSize);
                        const nextIndex =
                          (currentIndex + 1) % product.size.length;
                        setSelectedSizes({
                          ...selectedSizes,
                          [product.id]: product.size[nextIndex],
                        });
                      }}
                    >
                      <Text
                        style={[
                          styles.sizeDropdownText,
                          { color: colors.text },
                        ]}
                      >
                        {selectedSizes[product.id]}
                      </Text>
                    </Pressable>
                    <Pressable
                      style={[
                        styles.addButton,
                        { backgroundColor: colors.buttonBackground },
                      ]}
                      onPress={() => handleAddTopPick(product)}
                    >
                      <Text
                        style={[
                          styles.addButtonText,
                          { color: colors.buttonText },
                        ]}
                      >
                        Add
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.totalSection}>
            <Text
              style={[styles.estimatedLabel, { color: colors.textSecondary }]}
            >
              ESTIMATED TOTAL
            </Text>
            <Text style={[styles.estimatedPrice, { color: colors.text }]}>
              PHP {getTotalPrice().toFixed(2)}
            </Text>
          </View>

          <Text style={[styles.disclaimer, { color: colors.textSecondary }]}>
            Taxes included. Discounts and shipping calculated at checkout.
          </Text>

          <Pressable
            style={[
              styles.checkoutButton,
              { backgroundColor: colors.buttonBackground },
            ]}
            onPress={() => router.push("/checkout")}
          >
            <Text
              style={[styles.checkoutButtonText, { color: colors.buttonText }]}
            >
              Check out
            </Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}
