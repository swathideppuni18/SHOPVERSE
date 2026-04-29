import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);
const EMPTY_CART = { items: [], subtotal: 0 };

function normalizeCart(cartResponse) {
  return {
    items: cartResponse?.items || [],
    subtotal: cartResponse?.subtotal || 0,
  };
}

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requireAuth = () => {
    if (!isAuthenticated) {
      const authError = new Error("AUTH_REQUIRED");
      authError.code = "AUTH_REQUIRED";
      throw authError;
    }
  };

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return EMPTY_CART;
    }
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/cart");
      const nextCart = normalizeCart(data);
      setCart(nextCart);
      return nextCart;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load cart");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    requireAuth();
    const { data } = await api.post("/cart", { productId, quantity });
    const nextCart = normalizeCart(data);
    setCart(nextCart);
    return nextCart;
  }, [isAuthenticated]);

  const updateQuantity = useCallback(async (cartItemId, quantity) => {
    requireAuth();
    const { data } = await api.patch(`/cart/${cartItemId}`, { quantity });
    const nextCart = normalizeCart(data);
    setCart(nextCart);
    return nextCart;
  }, [isAuthenticated]);

  const removeItem = useCallback(async (cartItemId) => {
    requireAuth();
    const { data } = await api.delete(`/cart/${cartItemId}`);
    const nextCart = normalizeCart(data);
    setCart(nextCart);
    return nextCart;
  }, [isAuthenticated]);

  const clearCart = useCallback(() => setCart(EMPTY_CART), []);

  const value = useMemo(
    () => ({
      cart,
      cartItems: cart.items,
      cartCount: cart.items.reduce((sum, item) => sum + (item.quantity || 0), 0),
      loading,
      error,
      fetchCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [cart, loading, error]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
