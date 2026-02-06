import { createContext, useContext, useState } from "react";

interface cartType {
  id: number;
  picture: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  description: string[];
}
type CartContextType = {
  cartItems: cartType[];
  addToCart: (item: cartType) => void;
  removeFromCart: (itemId: number, size: string) => void;
  increaseQuantity: (itemId: number, size: string) => void;
  decreaseQuantity: (itemId: number, size: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<cartType[]>([]);

  function addToCart(item: cartType) {
    const existingItem = cartItems.find(
      (cartItem) => cartItem.id === item.id && cartItem.size === item.size,
    );

    if (existingItem) {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.id === item.id && cartItem.size === item.size
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  }

  function removeFromCart(itemId: number, size: string) {
    setCartItems(
      cartItems.filter((item) => !(item.id === itemId && item.size === size)),
    );
  }

  function increaseQuantity(itemId: number, size: string) {
    setCartItems(
      cartItems.map((item) =>
        item.id === itemId && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQuantity(itemId: number, size: string) {
    const item = cartItems.find(
      (cartItem) => cartItem.id === itemId && cartItem.size === size,
    );

    if (item && item.quantity === 1) {
      removeFromCart(itemId, size);
    } else {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.id === itemId && cartItem.size === size
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem,
        ),
      );
    }
  }
  function clearCart() {
    setCartItems([]);
  }
  function getTotalPrice() {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
