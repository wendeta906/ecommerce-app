import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, AppState, AppContextType } from '../types/types';

const AppContext = createContext<AppContextType | undefined>(undefined);

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    products: [
      {
        id: 2,
        name: 'Men Hoodie',
        price: 90,
        category: 'men',
        sizes: ['S', 'M', 'L', 'XL'],
        image: '/images/men-hoodie.jpg',
        gallery: ['/images/men-hoodie.jpg'],
        description: 'A comfortable and stylish hoodie for men, perfect for casual wear.',
        brand: 'UrbanStyle',
        inStock: true,
      },
      {
        id: 3,
        name: 'Men Classic T-Shirt',
        price: 85,
        category: 'men',
        sizes: ['S', 'M', 'L', 'XL'],
        image: '/images/men-classic-tshirt.jpg',
        gallery: ['/images/men-classic-tshirt.jpg'],
        description: 'A classic t-shirt made from 100% cotton. Perfect for everyday wear.',
        brand: 'Classic',
        inStock: true,
      },
      {
        id: 5,
        name: 'Women Long Sweater',
        price: 120,
        category: 'women',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/women-long-sweater.jpg',
        gallery: ['/images/women-long-sweater.jpg'],
        description: 'A cozy long sweater for women, perfect for chilly days.',
        brand: 'Fashionista',
        inStock: true,
      },
      {
        id: 6,
        name: 'Women Dress',
        price: 150,
        category: 'women',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/women-dress.jpg',
        gallery: ['/images/women-dress.jpg'],
        description: "Elegant women's dress for any occasion.",
        brand: 'Fashionista',
        inStock: false,
      },
      {
        id: 7,
        name: 'Women Bag',
        price: 80,
        category: 'women',
        sizes: ['OS'],
        image: '/images/women-bag.jpg',
        gallery: ['/images/women-bag.jpg'],
        description: 'Stylish and practical bag for everyday use.',
        brand: 'Fashionista',
        inStock: true,
      },
      {
        id: 8,
        name: 'Women Sweater',
        price: 110,
        category: 'women',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/women-sweater.jpg',
        gallery: ['/images/women-sweater.jpg'],
        description: "Classic women's sweater, soft and comfortable.",
        brand: 'Fashionista',
        inStock: true,
      },
      {
        id: 9,
        name: 'Men Classic Shirt',
        price: 70,
        category: 'men',
        sizes: ['S', 'M', 'L', 'XL'],
        image: '/images/men-classic-shirt.jpg',
        gallery: ['/images/men-classic-shirt.jpg'],
        description: 'A timeless classic shirt for men, perfect for both formal and casual occasions.',
        brand: 'UrbanStyle',
        inStock: true,
      },
      {
        id: 10,
        name: 'Men Jeans',
        price: 95,
        category: 'men',
        sizes: ['30', '32', '34', '36'],
        image: '/images/men-jeans.jpg',
        gallery: ['/images/men-jeans.jpg'],
        description: 'Comfortable and durable jeans for everyday wear.',
        brand: 'UrbanStyle',
        inStock: true,
      },
      {
        id: 11,
        name: 'Men Jacket',
        price: 130,
        category: 'men',
        sizes: ['S', 'M', 'L', 'XL'],
        image: '/images/men-jacket.jpg',
        gallery: ['/images/men-jacket.jpg'],
        description: 'Stylish mens jacket to keep you warm and fashionable.',
        brand: 'UrbanStyle',
        inStock: true,
      },
      {
        id: 20,
        name: 'Kids Shirt',
        price: 40,
        category: 'kids',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/kids-shirt.jpg',
        gallery: ['/images/kids-shirt.jpg'],
        description: 'A comfortable and stylish shirt for kids.',
        brand: 'MiniStyle',
        inStock: true,
      },
      {
        id: 21,
        name: 'Kids T-Shirt',
        price: 30,
        category: 'kids',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/kids-tshirt.jpg',
        gallery: ['/images/kids-tshirt.jpg'],
        description: 'A classic t-shirt for kids, perfect for playtime.',
        brand: 'MiniStyle',
        inStock: true,
      },
      {
        id: 22,
        name: 'Kids Shorts',
        price: 25,
        category: 'kids',
        sizes: ['XS', 'S', 'M', 'L'],
        image: '/images/kids-shorts.jpg',
        gallery: ['/images/kids-shorts.jpg'],
        description: 'Lightweight and comfy shorts for kids.',
        brand: 'MiniStyle',
        inStock: false,
      },
    ],
    cart: [],
    currentCategory: 'women',
    currency: 'USD',
    exchangeRates: {
      USD: 1,
      EUR: 0.85,
      JPY: 110,
    },
    shippingCost: 0,
    selectedShippingMethod: '',
  });

  const addToCart = (product: Product, size: string) => {
    const existingItem = state.cart.find(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    if (existingItem) {
      updateQuantity(product.id, size, existingItem.quantity + 1);
    } else {
      setState((prev) => ({
        ...prev,
        cart: [...prev.cart, { product, quantity: 1, selectedSize: size }],
      }));
    }
  };

  const removeFromCart = (productId: number, selectedSize: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => !(item.product.id === productId && item.selectedSize === selectedSize)),
    }));
  };

  const updateQuantity = (productId: number, selectedSize: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize);
      return;
    }

    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item) =>
        item.product.id === productId && item.selectedSize === selectedSize ? { ...item, quantity } : item
      ),
    }));
  };

  const setCategory = (category: 'women' | 'men' | 'kids') => {
    setState((prev) => ({ ...prev, currentCategory: category }));
  };

  const fetchExchangeRates = async (base: 'USD' | 'EUR' | 'JPY') => {
    try {
      const res = await fetch(`https://api.exchangerate.host/latest?base=${base}&symbols=USD,EUR,JPY`);
      const data = await res.json();
      if (data && data.rates) {
        setState(prev => ({
          ...prev,
          exchangeRates: {
            USD: data.rates.USD,
            EUR: data.rates.EUR,
            JPY: data.rates.JPY,
          }
        }));
      }
    } catch (e) {
      // fallback to static rates if API fails
      setState(prev => ({
        ...prev,
        exchangeRates: {
          USD: 1,
          EUR: 0.85,
          JPY: 110,
        }
      }));
    }
  };

  const setCurrency = (currency: 'USD' | 'EUR' | 'JPY') => {
    setState((prev) => ({ ...prev, currency }));
    fetchExchangeRates(currency);
  };

  const setShippingMethod = (method: string, cost: number) => {
    setState(prev => ({ ...prev, selectedShippingMethod: method, shippingCost: cost }));
  };

  const clearCart = () => {
    setState(prev => ({ 
      ...prev, 
      cart: [],
      shippingCost: 0,
      selectedShippingMethod: ''
    }));
  };

  return (
    <AppContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateQuantity,
        setCategory,
        setCurrency,
        clearCart,
        setShippingMethod,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export { AppProvider, useAppContext };