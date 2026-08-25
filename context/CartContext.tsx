'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { JewelleryProduct, CartItem, MetalType } from '@/types';

interface CartContextType {
  cartItems: CartItem[];
  wishlistIds: string[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  currency: 'INR' | 'USD';
  subtotal: number;
  totalItems: number;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addToCart: (product: JewelleryProduct, metal?: MetalType, size?: string, quantity?: number) => void;
  updateQuantity: (productId: string, metal: MetalType, quantity: number) => void;
  removeFromCart: (productId: string, metal: MetalType) => void;
  clearCart: () => void;
  toggleWishlist: (product: JewelleryProduct) => void;
  isWishlisted: (productId: string) => boolean;
  toggleCurrency: () => void;
  formatPrice: (priceINR: number) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Load from LocalStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('parijat_cart_v2');
      if (savedCart) setCartItems(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem('parijat_wishlist_v2');
      if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));
    } catch (e) {
      console.warn('LocalStorage unavailable');
    }
  }, []);

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('parijat_cart_v2', JSON.stringify(cartItems));
    } catch (e) {}
  }, [cartItems]);

  // Save Wishlist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('parijat_wishlist_v2', JSON.stringify(wishlistIds));
    } catch (e) {}
  }, [wishlistIds]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const formatPrice = (priceINR: number) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(priceINR / 83.5);
      return `$${usdPrice.toLocaleString('en-US')}`;
    }
    return `₹${priceINR.toLocaleString('en-IN')}`;
  };

  const addToCart = (
    product: JewelleryProduct,
    metal?: MetalType,
    size?: string,
    quantity: number = 1
  ) => {
    const selectedMetal = metal || product.metalsAvailable[0];
    const selectedSize = size || (product.sizes ? product.sizes[0] : undefined);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedMetal === selectedMetal
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedMetal,
            selectedSize,
            quantity,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, metal: MetalType, quantity: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedMetal === metal) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, metal: MetalType) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedMetal === metal))
    );
  };

  const clearCart = () => setCartItems([]);

  const toggleWishlist = (product: JewelleryProduct) => {
    setWishlistIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlistIds,
        isCartOpen,
        isCheckoutOpen,
        currency,
        subtotal,
        totalItems,
        openCart,
        closeCart,
        openCheckout,
        closeCheckout,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        toggleCurrency,
        formatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
