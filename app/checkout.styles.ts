import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  secureText: {
    fontSize: 13,
    color: "#666",
    marginBottom: 16,
  },
  optionsContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  optionSelected: {
    backgroundColor: "#f0f8ff",
    borderWidth: 2,
    borderColor: "#0066cc",
    borderBottomWidth: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#666",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  radioFilled: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0066cc",
  },
  optionText: {
    fontSize: 14,
    flex: 1,
    color: "#000",
  },
  totalSection: {
    backgroundColor: "#f9f9f9",
    padding: 20,
    borderRadius: 8,
    marginBottom: 24,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  itemCount: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
  totalPriceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  currency: {
    fontSize: 13,
    color: "#666",
    marginRight: 4,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: "600",
  },
  taxText: {
    fontSize: 12,
    color: "#666",
  },
  checkoutButton: {
    backgroundColor: "#0070ba",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 40,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
