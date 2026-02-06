import AddToCartModal from "@/components/AddToCartModal";
import { useCart } from "@/contexts/cart-context";
import { useTheme } from "@/contexts/theme-context";
import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { styles } from "./styles";

const dummyData = [
  {
    id: 1,
    picture: require("../../assets/images/w1.webp"),
    name: "MANDARIN QUARTER L/S SHIRT IN CELADON",
    price: 1470.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 2,
    picture: require("../../assets/images/w2.webp"),
    name: "DOJO PANTS IN SAGE",
    price: 2470.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 3,
    name: "MANDARIN S/S SHIRT IN CAVIAR",
    picture: require("../../assets/images/w3.webp"),
    price: 1270.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 4,
    name: "PAINTER'S DOJO PANTS IN ANTHRACITE",
    picture: require("../../assets/images/w4.webp"),
    price: 3088.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 5,
    name: '"FLOW" BOMBER JACKET IN STEALTH',
    picture: require("../../assets/images/w5.webp"),
    price: 2970.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 6,
    name: "SHIFU JACKET IN OLIVE PAISLEY",
    picture: require("../../assets/images/w6.webp"),
    price: 3570.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 7,
    name: "RIDGE JACKET IN STEEL",
    picture: require("../../assets/images/w7.jpg"),
    price: 3970.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
  {
    id: 8,
    name: "SHINOBI 8 POCKET PANTS IN NAVY",
    picture: require("../../assets/images/w8.webp"),
    price: 3088.0,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  },
];

export default function ProductDetail() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams();
  const product = dummyData.find((item) => item.id === Number(id));
  const { addToCart, cartItems } = useCart();

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Product not found</Text>
      </View>
    );
  }

  function incrementQuantity() {
    setQuantity(quantity + 1);
  }

  function decrementQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  function handleAddToCart() {
    addToCart({
      id: product.id,
      picture: product.picture,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: quantity,
      description: [],
    });
    setModalVisible(true);
  }

  return (
    <>
      <Stack.Screen options={{ title: product.name }} />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={styles.imageContainer}>
          <Image source={product.picture} style={styles.productImage} />
          <View style={styles.pagination}></View>
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={[styles.productName, { color: colors.text }]}>
            {product.name}
          </Text>
          <Text style={[styles.price, { color: colors.text }]}>
            PHP {product.price.toFixed(2)}
          </Text>

          {/* Size Selector */}
          <View style={styles.sizeSection}>
            <Text style={[styles.sizeLabel, { color: colors.text }]}>Size</Text>
            <View style={styles.sizeGrid}>
              {product.sizes.map((size) => (
                <Pressable
                  key={size}
                  style={[
                    styles.sizeButton,
                    {
                      borderColor: colors.border,
                      backgroundColor: colors.cardBackground,
                    },
                    selectedSize === size && {
                      backgroundColor: colors.buttonBackground,
                      borderColor: colors.buttonBackground,
                    },
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeButtonText,
                      { color: colors.text },
                      selectedSize === size && { color: colors.buttonText },
                    ]}
                  >
                    {size}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.quantitySection}>
            <Text style={[styles.quantityLabel, { color: colors.text }]}>
              Quantity
            </Text>
            <View style={styles.quantityControls}>
              <Pressable
                style={[styles.quantityButton, { borderColor: colors.border }]}
                onPress={decrementQuantity}
              >
                <Text
                  style={[styles.quantityButtonText, { color: colors.text }]}
                >
                  −
                </Text>
              </Pressable>
              <TextInput
                style={[
                  styles.quantityInput,
                  {
                    borderColor: colors.border,
                    color: colors.text,
                    backgroundColor: colors.cardBackground,
                  },
                ]}
                value={String(quantity)}
                keyboardType="numeric"
                editable={false}
              />
              <Pressable
                style={[styles.quantityButton, { borderColor: colors.border }]}
                onPress={incrementQuantity}
              >
                <Text
                  style={[styles.quantityButtonText, { color: colors.text }]}
                >
                  +
                </Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            style={[
              styles.addToCartButton,
              { backgroundColor: colors.buttonBackground },
            ]}
            onPress={handleAddToCart}
          >
            <Text style={[styles.addToCartText, { color: colors.buttonText }]}>
              Add to cart
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <AddToCartModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        product={product}
        selectedSize={selectedSize}
        cartItemCount={cartItems.length}
      />
    </>
  );
}
