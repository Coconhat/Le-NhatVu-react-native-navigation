import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 32,
    width: "90%",
    maxWidth: 500,
    maxHeight: "80%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 1,
  },
  successHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingRight: 20,
  },
  successText: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  productInfo: {
    flexDirection: "row",
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  productImage: {
    width: 80,
    height: 80,
    resizeMode: "cover",
    marginRight: 16,
  },
  productDetails: {
    flex: 1,
    justifyContent: "center",
  },
  productName: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  productSize: {
    fontSize: 12,
    color: "#666",
  },
  viewCartButton: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 4,
    marginBottom: 12,
  },
  viewCartText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  checkoutButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 4,
    marginBottom: 16,
  },
  checkoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  continueText: {
    fontSize: 13,
    textAlign: "center",
    textDecorationLine: "underline",
    color: "#666",
  },
});
