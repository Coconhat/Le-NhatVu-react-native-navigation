import { useTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Modal, Pressable, Text, View } from "react-native";
import { styles } from "./AddToCartModal.styles";

interface AddToCartModalProps {
  visible: boolean;
  onClose: () => void;
  product: {
    id: number;
    picture: any;
    name: string;
    price: number;
  };
  selectedSize: string;
  cartItemCount: number;
}

export default function AddToCartModal({
  visible,
  onClose,
  product,
  selectedSize,
  cartItemCount,
}: AddToCartModalProps) {
  const { colors } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View
          style={[
            styles.modalContainer,
            { backgroundColor: colors.cardBackground },
          ]}
        >
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={28} color={colors.textSecondary} />
          </Pressable>

          <View style={styles.successHeader}>
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={colors.success}
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.successText, { color: colors.text }]}>
              ITEM ADDED TO YOUR CART
            </Text>
          </View>

          <View style={styles.productInfo}>
            <Image source={product.picture} style={styles.productImage} />
            <View style={styles.productDetails}>
              <Text style={[styles.productName, { color: colors.text }]}>
                {product.name}
              </Text>
              <Text
                style={[styles.productSize, { color: colors.textSecondary }]}
              >
                Size: {selectedSize}
              </Text>
            </View>
          </View>

          <Pressable
            style={[styles.viewCartButton, { borderColor: colors.border }]}
            onPress={() => {
              onClose();
              router.push("/cart");
            }}
          >
            <Text style={[styles.viewCartText, { color: colors.text }]}>
              View cart ({cartItemCount})
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.checkoutButton,
              { backgroundColor: colors.buttonBackground },
            ]}
            onPress={() => {
              onClose();
              router.push("/checkout");
            }}
          >
            <Text style={[styles.checkoutText, { color: colors.buttonText }]}>
              Check out
            </Text>
          </Pressable>

          <Pressable onPress={onClose}>
            <Text style={[styles.continueText, { color: colors.text }]}>
              Continue shopping
            </Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
