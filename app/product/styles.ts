import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#f5f5f5",
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  pagination: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  paginationText: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
  },
  infoContainer: {
    padding: 20,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  price: {
    fontSize: 16,
    fontWeight: "300",
    marginBottom: 24,
  },
  sizeSection: {
    marginBottom: 24,
  },
  sizeLabel: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 12,
  },
  sizeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sizeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 4,
    minWidth: 100,
    alignItems: "center",
  },
  sizeButtonSelected: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: "400",
    color: "#000",
  },
  sizeButtonTextSelected: {
    color: "#fff",
  },
  quantitySection: {
    marginBottom: 24,
  },
  quantityLabel: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 12,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 4,
    width: 150,
  },
  quantityButton: {
    width: 40,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: "#ddd",
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: "300",
  },
  quantityInput: {
    flex: 1,
    textAlign: "center",
    fontSize: 16,
    height: 44,
  },
  addToCartButton: {
    backgroundColor: "#000",
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 4,
    marginTop: 10,
  },
  addToCartText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
