import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

// удобный хук
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  // загрузка корзины из localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // сохранение корзины
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // добавление товара / питомца
  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id);

      const isPet =
        item.category === "dog" ||
        item.category === "cat";

      // питомца можно добавить только один раз
      if (exists && isPet) {
        return prev;
      }

      // корм — увеличиваем количество
      if (exists) {
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });
  };

  // удалить из корзины
  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((p) => p.id !== id)
    );
  };

  // изменить количество (только для корма)
  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              qty: Math.max(1, p.qty + delta),
            }
          : p
      )
    );
  };

  // очистить корзину (после оформления заявки)
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  // общая сумма
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        changeQty,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
