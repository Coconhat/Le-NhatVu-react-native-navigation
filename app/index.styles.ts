import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 15,
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  logo: {
    width: 120,
    height: 120,
  },
  iconButtons: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    padding: 8,
  },
  newArrival: {
    marginTop: 15,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",
    marginBottom: 20,
    alignItems: "center",
  },
  productImage: {
    width: 160,
    height: 160,
    marginBottom: 8,
  },
  productName: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  price: {
    fontSize: 13,
    fontWeight: "300",
    textAlign: "center",
    color: "#333",
  },
});
