import { useTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "./index.styles";

const dummyData = [
  {
    id: 1,
    picture: require("../assets/images/w1.webp"),
    name: "MANDARIN QUARTER L/S SHIRT IN CELADON",
    price: 1470.0,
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
    id: 2,
    picture: require("../assets/images/w2.webp"),
    name: "DOJO PANTS IN SAGE",
    price: 2470.0,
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
  {
    id: 5,
    name: '"FLOW" BOMBER JACKET IN STEALTH',
    picture: require("../assets/images/w5.webp"),
    price: 2970.0,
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
    id: 6,
    name: "SHIFU JACKET IN OLIVE PAISLEY",
    picture: require("../assets/images/w6.webp"),
    price: 3570.0,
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
    id: 7,
    name: "RIDGE JACKET IN STEEL",
    picture: require("../assets/images/w7.jpg"),
    price: 3970.0,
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
    id: 8,
    name: "SHINOBI 8 POCKET PANTS IN NAVY",
    picture: require("../assets/images/w8.webp"),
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

export default function Index() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Image
            source={require("../assets/images/logo-mnla.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.iconButtons}>
            <Pressable onPress={toggleTheme} style={styles.iconButton}>
              <Ionicons
                name={isDark ? "sunny" : "moon"}
                size={28}
                color={colors.text}
              />
            </Pressable>
            <Pressable
              onPress={() => router.push("/cart")}
              style={styles.iconButton}
            >
              <Ionicons name="cart-outline" size={28} color={colors.text} />
            </Pressable>
            <Pressable
              onPress={() => router.push("/checkout")}
              style={styles.iconButton}
            >
              <Ionicons name="card-outline" size={28} color={colors.text} />
            </Pressable>
          </View>
        </View>
        <Text style={[styles.newArrival, { color: colors.text }]}>
          NEW ARRIVALS
        </Text>
        <View style={[{ marginTop: 12 }, styles.gridContainer]}>
          {dummyData.map((item) => (
            <View key={item.id} style={styles.gridItem}>
              <Pressable
                onPress={() => {
                  router.push(`/product/${item.id}`);
                }}
              >
                <Image source={item.picture} style={styles.productImage} />
                <Text style={[styles.productName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.price, { color: colors.textSecondary }]}>
                  PHP {item.price.toFixed(2)}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
