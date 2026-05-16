import { createContext, useContext, useState, useEffect } from 'react';
import { getCart, getWishlist } from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart([]);
      setWishlist([]);
      return;
    }
    getCart().then((res) => setCart(res.data)).catch(() => {});
    getWishlist().then((res) => setWishlist(res.data)).catch(() => {});
  }, [user]);

  return (
    <CartContext.Provider value={{ cart, setCart, wishlist, setWishlist }}>
      {children}
    </CartContext.Provider>
  );
};
