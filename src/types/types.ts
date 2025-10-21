export type Product = {
  id: number;
  name: string;
  price: number;
  category: 'women' | 'men' | 'kids';
  sizes: string[];
  image: string;
  gallery?: string[];
  description?: string;
  brand?: string;
  inStock?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
  selectedSize: string;
};

export type AppState = {
  products: Product[];
  cart: CartItem[];
  currentCategory: 'women' | 'men' | 'kids';
  currency: 'USD' | 'EUR' | 'JPY';
  exchangeRates: {
    USD: number;
    EUR: number;
    JPY: number;
  };
  shippingCost?: number;
  selectedShippingMethod?: string;
};

export type AppContextType = {
  state: AppState;
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: number, selectedSize: string) => void;
  updateQuantity: (productId: number, selectedSize: string, quantity: number) => void;
  setCategory: (category: 'women' | 'men' | 'kids') => void;
  setCurrency: (currency: 'USD' | 'EUR' | 'JPY') => void;
  clearCart: () => void;
  setShippingMethod: (method: string, cost: number) => void;
};
