import { createContext, useEffect, useState } from "react"
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null)

const StoreProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  const [cartItems, setCartItems] = useState({});

  const addToCart = (id, quantity) => {
    setCartItems((prev) => ({ ...prev, [id]: (prev[id] || 0) + quantity }));
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
  };

  useEffect(() => {
    console.log("Cart Items Updated:", cartItems);
  }, [cartItems]);

  const contextValue = { count, setCount, food_list, cartItems, addToCart, removeFromCart };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreProvider