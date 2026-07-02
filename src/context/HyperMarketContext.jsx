import React, { createContext, useState, useContext } from 'react';

const HyperMarketContext = createContext();

export const HyperMarketProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    // Bomba bildirishnoma effekti
    setToast(product);
    setTimeout(() => setToast(null), 3000);
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
      )
    );
  };

  return (
    <HyperMarketContext.Provider value={{ cart, setCart, searchQuery, setSearchQuery, addToCart, updateQuantity, toast }}>
      {children}
    </HyperMarketContext.Provider>
  );
};

export const useHyperMarket = () => useContext(HyperMarketContext);