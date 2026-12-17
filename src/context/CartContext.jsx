import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js';
import { calculateCartTotal } from '../utils/calculations.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  const addToCart = useCallback((car, days = 1) => {
    const safeDays = Math.max(1, Math.floor(Number(days) || 1));
    setCartItems((prev) => {
      const existing = prev.find((item) => item.car.id === car.id);
      if (existing) {
        return prev.map((item) =>
          item.car.id === car.id
            ? { ...item, car, days: item.days + safeDays }
            : item
        );
      }
      return [...prev, { car, days: safeDays }];
    });
  }, []);

  const updateItemDays = useCallback((carId, days) => {
    const safeDays = Math.max(1, Math.floor(Number(days) || 1));
    setCartItems((prev) =>
      prev.map((item) =>
        item.car.id === carId ? { ...item, days: safeDays } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((carId) => {
    setCartItems((prev) => prev.filter((item) => item.car.id !== carId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.days, 0),
    [cartItems]
  );

  const uniqueCarsCount = cartItems.length;

  const cartTotal = useMemo(
    () =>
      calculateCartTotal(
        cartItems.map((item) => ({
          dailyPrice: item.car.dailyPrice,
          days: item.days,
        }))
      ),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateItemDays,
        removeFromCart,
        clearCart,
        cartCount,
        uniqueCarsCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}

export default CartContext;
